# 插件工作原理

激活分为两个容易被混为一谈的环节：插件必须完成注册，设备必须在读取 `PLATFORM=flagos` 时可以被解析。本页先讲这两条，再讲随后的两个选择机制——torch 设备识别与集合通信后端选择——最后是可选的全 aten 补丁。

## 唯一入口：`register()`

插件贡献的一切都由一个幂等函数 `lightx2v_fl.register()` 串联起来：

```{code-block} python
def register() -> None:
    global _REGISTERED
    if _REGISTERED:
        return

    # 1. 设备 -> PLATFORM_DEVICE_REGISTER（暂存表，在 merge 之前被读取）
    from . import device

    # 2. 算子 -> lightx2v 的最终注册表
    from .ops import register_ops
    register_ops()

    # 3. 可选：全局 aten 补丁（LIGHTX2V_FL_GLOBAL_GEMS=1）
    if os.getenv("LIGHTX2V_FL_GLOBAL_GEMS", "0").lower() in ("1", "true"):
        from .enable import enable_global_flaggems
        enable_global_flaggems()

    _REGISTERED = True
```

`register_ops()` 只是导入四个算子模块，其注册副作用来自模块内的 `@*_REGISTER` 装饰器：

```{code-block} python
def register_ops() -> None:
    from . import attn   # @ATTN_WEIGHT_REGISTER("flagos_flash_attn")
    from . import mm     # @MM_WEIGHT_REGISTER("flagos" / "flagos-fp8" / "flagos-int8")
    from . import norm   # @RMS_WEIGHT_REGISTER("flagos_rms_norm") / @LN_WEIGHT_REGISTER("flagos_layer_norm")
    from . import rope   # @ROPE_REGISTER("flagos_rope")
```

除非设置 `LIGHTX2V_FL_AUTO_REGISTER=0`，包在被导入时会自行调用 `register()`：

```{code-block} python
if os.getenv("LIGHTX2V_FL_AUTO_REGISTER", "1").lower() in ("1", "true"):
    try:
        register()
    except Exception as exc:
        logger.warning(f"[lightx2v-fl] auto-register skipped: {exc}")
```

这里的 `try/except` 是刻意保留的：环境不完整时，`import lightx2v_fl` 仍应成功，而不能连带把 LightX2V 拖垮。

## 激活路径一：entry point（首选）

`pyproject.toml` 在 `lightx2v.platform_plugins` 组中声明了一个 entry point：

```{code-block} toml
[project.entry-points."lightx2v.platform_plugins"]
flagos = "lightx2v_fl:register"
```

一旦 LightX2V 在 `set_ai_device()` 中扫描该组——即[上游设计说明](../development/upstream-entrypoint-hook.md)所提议、目前尚未进入 `ModelTC/LightX2V` 的改动——`pip install lightx2v-plugin-fl` 就是全部激活步骤：无需改动源码，无需手动导入，也不存在导入顺序约束。

```{warning}
插件 0.1.0 阶段该上游钩子尚未合入，因此仅安装本包并不足以完成激活；在上游接受之前请使用下面的导入顺序方式。
```

## 激活路径二：导入顺序（当前可用）

在 LightX2V 之前导入插件：

```{code-block} python
import lightx2v_fl   # noqa: F401  —— 注册设备与全部算子
import lightx2v      # 此时 PLATFORM=flagos 已可解析
```

从命令行启动时，等价做法是保证 `lightx2v_fl` 在进程启动阶段、`lightx2v.infer` 运行之前完成导入——例如写在启动脚本里，或使用 `sitecustomize` 之类的垫片（shim）。

## 注册表快照这个坑

`lightx2v/utils/registry_factory.py` 在导入时通过**拷贝**平台暂存表来构造框架侧注册表：

```{code-block} python
ATTN_WEIGHT_REGISTER.merge(PLATFORM_ATTN_WEIGHT_REGISTER)
MM_WEIGHT_REGISTER.merge(PLATFORM_MM_WEIGHT_REGISTER)
RMS_WEIGHT_REGISTER.merge(PLATFORM_RMS_WEIGHT_REGISTER)
LN_WEIGHT_REGISTER.merge(PLATFORM_LAYERNORM_WEIGHT_REGISTER)
ROPE_REGISTER.merge(PLATFORM_ROPE_REGISTER)
```

`merge()` 是一次性快照，而不是实时视图。在该行之后写入 `PLATFORM_*` 表的内容虽然存在于暂存表中，框架却永远看不到。当前加载顺序如下：

```{code-block} text
import lightx2v
 └─ lightx2v_platform.set_ai_device
      ├─ from lightx2v_platform import *        # 设备注册进 PLATFORM_DEVICE_REGISTER
      ├─ set_ai_device()                        # 查找 "flagos"
      └─ from lightx2v_platform.ops import *    # 树内算子分支注册进 PLATFORM_* 表
 └─ lightx2v.utils.registry_factory           # merge() 对 PLATFORM_* 表拍快照
```

也就是说，写在用户脚本顶部的插件导入对暂存表而言已经太晚——`registry_factory` 早已拍过快照。

插件通过按**消费方**拆分注册来绕开这一限制：

- **算子**直接注册进最终注册表（`lightx2v.utils.registry_factory.ATTN_WEIGHT_REGISTER`、`MM_WEIGHT_REGISTER`、`RMS_WEIGHT_REGISTER`、`LN_WEIGHT_REGISTER`、`ROPE_REGISTER`）。这些表就是普通字典，在整个进程生命周期内保持有效，所以算子注册不受 merge 顺序影响。
- **设备**无法走这条捷径：`set_ai_device()` 通过 `PLATFORM_DEVICE_REGISTER` 解析平台，而那是 merge 之前使用的暂存表。因此设备会在尽可能早的阶段被主动注册，同时 `PLATFORM=flagos` 必须在解析时已经设置好。

实践中仍然建议先导入插件。算子注册能承受晚导入，`set_ai_device()` 里的设备查找则不能——等 `import lightx2v` 返回时，那次查找已经执行完毕。

## 设备识别

`_detect_torch_device()` 只回答一个问题：插件应当驱动哪个 torch 设备模块。它按顺序尝试三个来源：

1. `flag_gems.device`——FlagGems 在导入时已运行过自己的 `DeviceDetector`，在 FlagOS 栈内它的结论最具权威性。
2. 直接探测 torch 的设备模块，使得 `flag_gems` 无法导入时能力检查仍然可用。
3. 兜底返回 `"cuda"`。

| 探测顺序 | torch 属性 | 返回的设备名 |
|---|---|---|
| 1 | `torch.cuda` | `cuda`（NVIDIA / AMD ROCm / Iluvatar / MetaX，经由 cuda-compat） |
| 2 | `torch.mlu` | `mlu`（Cambricon） |
| 3 | `torch.npu` | `npu`（Ascend） |
| 4 | `torch.musa` | `musa`（Moore Threads） |
| 5 | `torch.xpu` | `xpu`（Intel / Kunlun） |

`FlagOSDevice.is_available()` 比识别本身更严格：只有在 `flag_gems` 可导入**且**识别到的 torch 设备报告 `is_available()` 时才返回 `True`。没有 FlagGems 时，`PLATFORM=flagos` 会被判定为不可用——这是诚实的结论，因为此时后端实际完全跑在 torch 参考实现上。

设备类注册了两次，因此 `PLATFORM=fl` 也可作为简写：

```{code-block} python
@PLATFORM_DEVICE_REGISTER("flagos")
class FlagOSDevice:
    ...

PLATFORM_DEVICE_REGISTER._dict.setdefault("fl", FlagOSDevice)
```

## 集合通信后端选择

`init_parallel_env()` 先选定 `torch.distributed` 后端，再把当前 rank 绑定到设备（`rank % device_count()`）。选择过程是三级回落：

```{code-block} text
LIGHTX2V_FL_DISABLE_FLAGCX=1 ?
  是   -> 使用识别到的设备对应的厂商原生 CCL
  否   -> import flagcx
           成功 -> "cpu:gloo,<dev>:flagcx"   （CPU 侧集合通信仍走 gloo）
           失败 -> 告警，然后退回厂商原生 CCL
```

| 识别到的设备 | 厂商原生后端 |
|---|---|
| `cuda` | `nccl` |
| `npu` | `hccl` |
| `mlu` | `cncl` |
| `musa` | `mccl` |
| `xpu` | `ccl` |
| 其他 | `nccl` |

正是 `import flagcx` 这一动作向 torch 注册了 `flagcx` 的 `ProcessGroup` 后端，因此异构写法 `cpu:gloo,<dev>:flagcx` 只在导入成功之后才会使用。禁用开关适用于厂商 CCL 验证程度优于 FlagCX 的环境：此时通信层面等同于普通厂商后端，计算仍走 FlagGems。

## 全局 aten 补丁（可选）

LightX2V 把重量级的线性层、注意力和归一化都走权重模板，这部分由插件接管。但模型仍会直接发出大量**通用** torch 算子——softmax、逐元素运算、归约——它们根本不经过模板。`enable_global_flaggems()` 通过在 aten 分发层调用 `flag_gems.enable()`，把这些也降级到 FlagGems：

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 PLATFORM=flagos python lightx2v/infer.py ...
```

该功能默认关闭，因为它会改变整个进程的 torch 行为；同时它支持排除列表，用于屏蔽在特定模型或芯片上出现回退的算子：

```{code-block} shell
LIGHTX2V_FL_GLOBAL_GEMS=1 LIGHTX2V_FL_GEMS_UNUSED=softmax,mean PLATFORM=flagos python lightx2v/infer.py ...
```

该列表会原样传给 `flag_gems.enable(unused=[...])`。若 `flag_gems` 无法导入，函数打印 `[lightx2v-fl] cannot enable global FlagGems` 后直接返回，不抛异常。

这个开关同时决定了非量化线性层如何到达 FlagGems：`lightx2v_fl/ops/mm.py` 中的 `_linear()` 就是普通的 `F.linear`，前提是开关打开时全局补丁已经把 `linear`/`addmm`/`mm` 降到 FlagGems kernel。开关关闭时 `flagos`、`flagos-fp8`、`flagos-int8` 依然可用，只是其 GEMM 跑在 torch 上。

## 失败隔离

三层保护让不完整的环境依然可用：

| 保护点 | 位置 | 行为 |
|---|---|---|
| 自动注册 | `lightx2v_fl/__init__.py` | 失败时打印 `auto-register skipped: …`，`import lightx2v_fl` 仍然成功 |
| FlagGems 符号解析 | `ops/attn.py`、`ops/norm.py`、`ops/rope.py` | 导入被 `try/except` 包裹，符号保持 `None`，算子走 torch |
| 单次调用回退 | 各 `apply()` | 捕获 FlagGems 异常，发出告警，执行 torch 参考实现 |

最后一行正是[算子实现](../user_guide/operators.md)中所述运行时打印所反映的信息：可以按算子族看出实际跑的是 kernel 还是回退路径。
