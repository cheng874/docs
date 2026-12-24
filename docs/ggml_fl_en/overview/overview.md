# ggml-fl Overview

*Hardware acceleration for llama.cpp in the FlagOS ecosystem*

ggml-fl is a ggml backend for [llama.cpp](https://github.com/ggml-org/llama.cpp), built on top of [FlagOS](https://flagos.io), a unified open-source AI system software stack. ggml-fl extends llama.cpp with hardware acceleration across devices supported by FlagOS. Without changing llama.cpp's original interfaces or usage patterns, the same llama.cpp command can run model inference on different chips. ggml-fl works with other FlagOS components, including [FlagMega](https://github.com/flagos-ai/FlagMega), the staged model compiler and runtime for FlagTree; on SpacemiT K3, ggml-fl can be used together with FlagMega. You can load a GGUF model, generate text locally with `llama-completion`, or serve requests through `llama-server`.

ggml-fl is built out-of-tree against unmodified `llama.cpp` (pinned to release tag `v1.2.0`, `b13368`) and loads at runtime through `GGML_BACKEND_PATH`, so the stock `llama.cpp` binaries — `llama-bench`, `llama-completion`, `llama-perplexity`, `llama-server` and `test-backend-ops` — need no patches. There is no forked runtime and no custom model loader: the backend is an ordinary ggml backend that plugs into the scheduler of an unmodified `llama.cpp` build. Hardware developers can add and optimize kernels independently of upstream `llama.cpp`.

See [Requirements](../getting_started/requirements.md) and [Installation](../getting_started/install.md) for the build flow, and [Features](features.md) for what the backend provides.

FlagOS 2.3 acceptance covered cloud SpacemiT K3; the Iluvatar CoreX provider for BI-V150 is a work in progress (WIP); this round used a mock CoreX driver on the host, and the BI-V150 measurements come from earlier hardware tests. [Supported hardware](supported-hardware.md) lists the providers, operator coverage and load-time weight conversion.

## How a graph runs

When you send a chat message, the model processes the prompt (prefill) and then generates one token at a time (decode). Both stages follow the same path.

1. **llama.cpp builds a computation graph.** It uses ggml to describe operations such as matrix multiplication and attention, along with the tensors each operation needs.
2. **ggml schedules the work.** The scheduler assigns parts of the graph to available backends, including ggml-fl and the CPU, based on device configuration, tensor placement and operator support.
3. **ggml-fl executes its part of the graph.** A hardware adapter selects kernels and prepares an execution plan. Its provider plugin submits the work to the device. llama.cpp uses the results to generate the next token.

## Architecture

The architectural contract is the **plugin boundary**: `libggml-fl.so` links zero vendor SDKs. Hardware runtimes, drivers and AOT kernel bundles live strictly behind C11 `dlopen` plugin ABIs, so new FlagOS hardware targets can be added without modifying `llama.cpp` or coupling the shared core to vendor toolchains.

![ggml-fl architecture](../assets/architecture-light.svg)

| Layer | Contents |
| --- | --- |
| Stock `llama.cpp` binaries | `llama-bench`, `llama-completion`, `llama-perplexity`, `llama-server` and `test-backend-ops` — zero patches, loading the backend at runtime through `GGML_BACKEND_PATH`. |
| `libggml-fl.so` | The FlagOS registry, the shared L0 backend/plan cache/diagnostics/loader layer and thin vendor adapters. |
| `libflagos-provider-<vendor>.{so,dylib}` | Vendor runtimes, drivers and AOT kernel bundles behind the pure-C11 `dlopen` plugin ABI (`libspert`, CoreX `libcuda`, FlagGems `.cubin` bundles). |

For L0 core invariants — zero host dereferences on device memory, memory capability flags, tensor-view addressing, synchronization and teardown ordering — see the upstream [core README](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md).

```{toctree}
:maxdepth: 2

features.md

```
