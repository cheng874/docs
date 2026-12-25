# Architecture

The architectural contract is the **plugin boundary**: `libggml-fl.so` links zero vendor SDKs. Hardware runtimes, drivers and AOT kernel bundles live strictly behind C11 `dlopen` plugin ABIs, so new FlagOS hardware targets can be added without modifying `llama.cpp` or coupling the shared core to vendor toolchains.

![ggml-fl architecture](../assets/architecture-light.svg)

| Layer | Contents |
| --- | --- |
| Stock `llama.cpp` binaries | `llama-bench`, `llama-completion`, `llama-perplexity`, `llama-server` and `test-backend-ops` — zero patches, loading the backend at runtime through `GGML_BACKEND_PATH`. |
| `libggml-fl.so` | The FlagOS registry, the shared L0 backend/plan cache/diagnostics/loader layer and thin vendor adapters. |
| `libflagos-provider-<vendor>.{so,dylib}` | Vendor runtimes, drivers and AOT kernel bundles behind the pure-C11 `dlopen` plugin ABI (`libspert`, CoreX `libcuda`, FlagGems `.cubin` bundles). |

For L0 core invariants — zero host dereferences on device memory, memory capability flags, tensor-view addressing, synchronization and teardown ordering — see the upstream [core README](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-fl/core/README.md).
