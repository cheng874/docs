# 编译器优化与 FlagTune

FlagOS 2.3 面向 Qwen 与 DeepSeek 的关键算子扩展 FlagTree 的编译器优化与 FlagTune，目标是降低配置搜索成本，并优化 Layout 转换、调度、寄存器使用与同步。本页所述能力累计覆盖二十个算子/设备组合，涉及 NVIDIA、平头哥 PPU、海光、沐曦与摩尔线程。二十个组合是累计口径，不是本次发布新增二十个；每个算子/设备对只计一次，与 shape、调优变体或优化项的数量无关；五家厂商的范围也不要求每家都具备全部优化。

## FlagTune：模型引导的自动调优

FlagTune 用该平台上该 kernel 的模型对合法配置排序，只测量模型保留的候选。对已适配的 kernel，它替代 `triton.autotune`：

```{code-block} python
from triton.flagtune import flagtune

@flagtune(
    configs=[...],
    key=["M", "N", "K"],
    op_id="flaggems/mm",
    variant="general_tma",
    prune_configs_by={"perf_model": estimate_time, "top_k": 10},
)
@triton.jit
def kernel(...):
    ...
```

- `configs` 与 `key` 的含义与 `triton.autotune` 相同，仍是基线配置集与回退配置集。
- `op_id` 是全局命名空间下的算子标识，`variant` 是单段的实现变体；两者必须同时给出。
- 模型包由 `(platform_key, op_id, variant, dtype_key)` 标识。模型包提供参数空间、输入规则、安全特征表达式、版本元数据与 XGBoost 模型，因此无需预先注册算子，且模型按需加载。
- `prune_configs_by` 沿用 Triton 的裁剪键；启用模型时，裁剪后的候选列表由预测出的 Top-K 候选替换。
- `benchmark_mode` 选择 `replay`（默认）或 `event` 计时，`benchmark_retries` 把 `rep` 预算分摊到多次计时采样；其余参数保持 Triton autotuner 的含义。

FlagTune 按进程启用：`FLAGTUNE_ENABLE=1`，去掉空白后必须严格为 `1`，且该开关只在首次读取时生效。开关未设置时，装饰器的行为与 Triton autotuner 完全一致，走普通自动调优。启用模型后若契约出错，错误会向上抛给调用方，便于集成层套用自己的回退策略；XGBoost 只在真正请求模型时才导入。

也可以直接驱动模型：

```{code-block} python
from triton.flagtune import is_enabled, load_model_bundle, make_config_proposer

proposer = make_config_proposer(
    "flaggems/mm",
    "general_tma",
    platform_key="nvidia-h800-80gb-hbm3",
    dtype_key="bf16-bf16-bf16",
)
```

`make_config_proposer` 解析、编译并校验模型包，返回 XGBoost/GA 提案器；`load_model_bundle` 返回模型包本身；`is_enabled()` 报告进程开关状态。预测器包与 FlagTree wheel 分开分发，因此发布产物需保留配套的包版本与子模型版本。调优成本与选中 kernel 的延迟是两项独立测量，需分别报告，不能用其一替代另一项。

## Layout 转换

去除不必要的 Layout 转换，并改善所选算子的 Layout 编码与数据搬运。在 NVIDIA 上，增强的去除 pass 会把相关值一起求解，并尊重显式 TLE Layout；它由 `FLAGTREE_RLC_ENHANCE` 环境变量控制，默认开启，设为 `0` 可回退到原有行为。国产加速器上的覆盖仍在扩展。

## 调度

调度工作分两部分：一是 warp 特化任务的显式 barrier 控制，使任务在跨任务与辅助调用边界上保持正确的参与者数量与 barrier 标识；二是所选国产加速器上的指令重排与融合，二者均保持算术依赖与访存依赖。

## 混合精度

支持所选的低精度浮点与整数格式，并在操作数精度不同的算子间复用累加器以降低寄存器用量。支持范围取决于具体算子、格式、shape 与架构：后端能力检查区分原生、非原生与不支持路径，某设备上支持一种格式并不意味着支持全部组合。在摩尔线程上，累加器复用会在操作数精度与指令 K 值不同的 SQMMA 操作之间保持兼容的物理 FP32 C Layout，并要求共享 A、B 操作数。

## 同步

去除 warp 特化路径与 TMA-store 路径中冗余的 barrier 与等待，只消除经证明冗余的同步。TMA-store 调度会保留源缓冲被复用前或生命周期结束前所必需的等待，包括分支与循环内部的等待。

## 衡量效果

让每个所选算子走其正常调用路径，并在同一入口与同一输入配置上做正确性检查，然后在预热之后测稳态延迟。仅比较编译器时，算子源码与 SDK/框架依赖需保持不变；若这些依赖也随之变化，应把结果作为全栈对比报告。
