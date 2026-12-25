# 架构

核心架构契约是**插件边界**：`libggml-fl.so` 不链接任何厂商 SDK。所有硬件运行时、驱动与 AOT 算子包均严格隔离在纯 C11 `dlopen` 插件 ABI 之后，新增 FlagOS 硬件支持时无需改动 `llama.cpp`，也不会将共享核心耦合到厂商工具链。

![ggml-fl 架构](../assets/architecture-cn-light.svg)

| 层次 | 内容 |
| --- | --- |
| 原版 `llama.cpp` 二进制 | `llama-bench`、`llama-completion`、`llama-perplexity`、`llama-server`、`test-backend-ops` —— 零补丁，通过 `GGML_BACKEND_PATH` 在运行时加载后端。 |
| `libggml-fl.so` | FlagOS 注册表、共享 L0 后端/计划缓存/诊断/加载层及轻量级厂商适配层。 |
| `libflagos-provider-<vendor>.{so,dylib}` | 纯 C11 `dlopen` 插件 ABI 之后的厂商运行时、驱动与 AOT 算子包（`libspert`、CoreX `libcuda`、FlagGems `.cubin` 算子包）。 |

关于 L0 核心的工程不变量（设备内存零主机解引用、内存能力标志、张量视图寻址、同步语义与析构顺序），请参阅上游 [`ggml-fl/core/README.md`](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md)。
