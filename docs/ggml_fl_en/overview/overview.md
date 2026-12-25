# ggml-fl Overview

ggml-fl is an out-of-tree backend for ggml, built on top of [FlagOS](https://flagos.io), a unified open-source AI system software stack.

With ggml-fl, you keep `llama.cpp`'s own inference tools on hardware the FlagOS ecosystem supports: load a GGUF model, generate text locally with `llama-completion`, or serve requests through `llama-server`.

ggml, the tensor library underneath `llama.cpp`, defines a unified backend interface so one application can use the compute of different hardware. ggml-fl implements that interface and is loaded at runtime. Hardware developers can adapt and optimize kernels independently, without modifying upstream `llama.cpp` source.

## How it works

ggml is the tensor library behind [llama.cpp](https://github.com/ggml-org/llama.cpp). ggml-fl implements ggml's backend interface — device registration, buffer types, graph planning and per-split execution — and registers FlagOS devices as `FlagOS:<Vendor>:<Index>` (for example `FlagOS:SpacemiT:0`), so the unmodified llama.cpp scheduler can place tensors on them and dispatch each graph split to the device that supports it; operators a provider does not implement fall back to `ggml-cpu` through `ggml_backend_sched`. Kernels come from each target's own stack: RVV 1.0 + IME2 on SpacemiT K3 through `spine-runtime`, FlagGems kernels compiled offline by FlagTree on Iluvatar BI-V150. Vendor runtimes are reached only through `dlopen` provider plugins, so the shared core links no vendor SDK. On SpacemiT K3, ggml-fl can be used together with [FlagMega](https://github.com/flagos-ai/FlagMega), the staged model compiler and runtime for FlagTree.

See [Architecture](architecture.md) and [Supported hardware, models and operators](supported-hardware.md) for the per-split execution path and per-provider details.

```{toctree}
:maxdepth: 2

architecture.md
features.md
supported-hardware.md
directory-layout.md
```
