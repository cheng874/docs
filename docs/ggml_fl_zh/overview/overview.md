# ggml-fl 概览

*面向 FlagOS 生态的 llama.cpp 硬件加速后端*

ggml-fl 是面向 [llama.cpp](https://github.com/ggml-org/llama.cpp) 的 ggml 后端，构建在 [FlagOS](https://flagos.io) 之上——FlagOS 是统一的开源 AI 系统软件栈。ggml-fl 为 llama.cpp 提供 FlagOS 所支持硬件的加速能力：无需改动 llama.cpp 原有接口与使用方式，同一条 llama.cpp 命令即可在不同芯片上完成模型推理。ggml-fl 与 FlagOS 其他组件协同工作，包括 [FlagMega](https://github.com/flagos-ai/FlagMega)——面向 FlagTree 的分阶段（staged）模型编译器与运行时；在 SpacemiT K3 上，ggml-fl 可与 FlagMega 一起使用。可加载 GGUF 模型，用 `llama-completion` 在本地生成文本，或通过 `llama-server` 提供推理服务。

ggml-fl 以树外（out-of-tree）方式针对未修改的上游 `llama.cpp`（固定在发布标签 `v1.2.0`，即 `b13368`）构建，通过 `GGML_BACKEND_PATH` 在运行时加载，因此原版 `llama.cpp` 可执行程序（`llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops`）无需任何补丁。这里没有 fork 运行时，也没有自定义模型加载器：该后端就是普通的 ggml 后端，接入未修改 `llama.cpp` 构建的调度器。硬件开发者可以独立适配和优化算子内核，无需修改 llama.cpp 上游源码。

构建流程见[环境要求](../getting_started/requirements.md)与[安装](../getting_started/install.md)，后端提供的能力见[功能特性](features.md)。

FlagOS 2.3 的验收覆盖云端 SpacemiT K3；面向 BI-V150 的 Iluvatar CoreX 插件仍在开发中（WIP）；本轮仅用主机模拟驱动验证 CoreX 集成，BI-V150 真机数据来自此前测试。[支持的硬件与算子](supported-hardware.md)列出各 provider、算子覆盖范围与加载期权重转换行为。

## 计算图如何执行

发送一条对话消息时，模型先处理输入的提示词（Prefill），再逐个生成词元（Decode），两个阶段走同一条路径。

1. **llama.cpp 构建计算图。** 它用 ggml 描述矩阵乘、注意力等算子，以及每个算子所需的张量。
2. **ggml 分配计算任务。** 调度器根据设备配置、张量所在位置和算子支持情况，将计算图划分为若干子图，交给 ggml-fl、CPU 等可用后端执行。
3. **ggml-fl 执行分配到的子图。** 硬件适配层选择算子内核并生成执行计划，由对应的插件向设备提交任务。llama.cpp 利用计算结果生成下一个词元。

## 架构

核心架构契约是**插件边界**：`libggml-fl.so` 不链接任何厂商 SDK。所有硬件运行时、驱动与 AOT 算子包均严格隔离在纯 C11 `dlopen` 插件 ABI 之后，新增 FlagOS 硬件支持时无需改动 `llama.cpp`，也不会将共享核心耦合到厂商工具链。

![ggml-fl 架构](../assets/architecture-cn-light.svg)

| 层次 | 内容 |
| --- | --- |
| 原版 `llama.cpp` 二进制 | `llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops` —— 零补丁，通过 `GGML_BACKEND_PATH` 在运行时加载后端。 |
| `libggml-fl.so` | FlagOS 注册表、共享 L0 后端/计划缓存/诊断/加载层及轻量级厂商适配层。 |
| `libflagos-provider-<vendor>.{so,dylib}` | 纯 C11 `dlopen` 插件 ABI 之后的厂商运行时、驱动与 AOT 算子包（`libspert`、CoreX `libcuda`、FlagGems `.cubin` 算子包）。 |

关于 L0 核心的工程不变量（设备内存零主机解引用、内存能力标志、张量视图寻址、同步语义与析构顺序），请参阅上游 [`ggml-fl/core/README.md`](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md)。

```{toctree}
:maxdepth: 2

features.md

```
