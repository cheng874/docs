# ggml-fl Overview

ggml-fl is an out-of-tree backend for ggml, built on top of [FlagOS](https://flagos.io), a unified open-source AI system software stack.

With ggml-fl, you keep `llama.cpp`'s own inference tools on hardware the FlagOS ecosystem supports: load a GGUF model, generate text locally with `llama-completion`, or serve requests through `llama-server`.

ggml, the tensor library underneath `llama.cpp`, defines a unified backend interface so one application can use the compute of different hardware. ggml-fl implements that interface and is loaded at runtime. Hardware developers can adapt and optimize kernels independently, without modifying upstream `llama.cpp` source.

## How it works

How ggml-fl implements ggml's backend interface, registers devices and dispatches graphs is described on the [Architecture](architecture.md) page.

```{toctree}
:maxdepth: 2

architecture.md
features.md
supported-hardware.md
directory-layout.md
```
