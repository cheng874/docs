# ggml-fl 概览

ggml-fl 是 ggml 的树外（out-of-tree）后端，构建在 [FlagOS](https://flagos.io) 这一统一的开源 AI 系统软件栈之上。

借助 ggml-fl，用户可以在 FlagOS 生态支持的硬件上沿用 llama.cpp 的推理工具，加载 GGUF 模型，用 `llama-completion` 在本地生成文本，或通过 `llama-server` 提供推理服务。

llama.cpp 的底层张量计算库 ggml 提供了统一的后端接口，让同一个应用能够利用不同硬件的计算能力。ggml-fl 实现这一接口，在运行时动态加载。硬件开发者可以独立适配和优化算子内核，无需修改 llama.cpp 上游源码。

## 工作原理

ggml-fl 如何实现 ggml 的后端接口、如何注册设备与分派计算图，详见[架构](architecture.md)页。

```{toctree}
:maxdepth: 2

architecture.md
features.md
supported-hardware.md
directory-layout.md
```
