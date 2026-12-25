# ggml-fl 概览

ggml-fl 是 ggml 的树外（out-of-tree）后端，构建在 [FlagOS](https://flagos.io) 这一统一的开源 AI 系统软件栈之上。

借助 ggml-fl，用户可以在 FlagOS 生态支持的硬件上沿用 llama.cpp 的推理工具，加载 GGUF 模型，用 `llama-completion` 在本地生成文本，或通过 `llama-server` 提供推理服务。

llama.cpp 的底层张量计算库 ggml 提供了统一的后端接口，让同一个应用能够利用不同硬件的计算能力。ggml-fl 实现这一接口，在运行时动态加载。硬件开发者可以独立适配和优化算子内核，无需修改 llama.cpp 上游源码。

## 工作原理

ggml 即 [llama.cpp](https://github.com/ggml-org/llama.cpp) 底层的张量计算库。ggml-fl 实现 ggml 的后端接口（设备注册、缓冲类型、计算图规划与逐子图执行），并把 FlagOS 设备注册为 `FlagOS:<Vendor>:<Index>`（例如 `FlagOS:SpacemiT:0`），因此未修改的 llama.cpp 调度器可以把张量放到这些设备上，并把每个子图分发给支持该子图的设备；厂商未实现的算子经 `ggml_backend_sched` 自动回退到 `ggml-cpu`。算子内核来自各目标自身的软件栈：SpacemiT K3 通过 `spine-runtime` 执行 RVV 1.0 + IME2 内核，Iluvatar BI-V150 使用 FlagTree 离线编译的 FlagGems 算子。厂商运行时只通过 `dlopen` 加载的厂商插件访问，共享核心不链接任何厂商 SDK。在 SpacemiT K3 上，ggml-fl 可与 [FlagMega](https://github.com/flagos-ai/FlagMega)——面向 FlagTree 的分阶段（staged）模型编译器与运行时——一起使用。

计算图的逐子图执行路径与各厂商适配细节，见[架构](architecture.md)与[支持的硬件、模型与算子](supported-hardware.md)。

```{toctree}
:maxdepth: 2

architecture.md
features.md
supported-hardware.md
directory-layout.md
```
