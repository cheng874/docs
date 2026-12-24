# Reference

## Repository layout

| Directory | Contents |
| --- | --- |
| [`CMakeLists.txt`](https://github.com/flagos-ai/ggml-fl/blob/main/CMakeLists.txt) | Out-of-tree superbuild integrating the `llama.cpp/` submodule and `ggml-flagos/` |
| [`ggml-flagos/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-flagos) | Public FlagOS registry, provider/target descriptors, and shared unit tests |
| [`ggml-flagos/core/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-flagos/core) | Provider-neutral L0 runtime layer (backend vtables, plan cache, diagnostics, `dlopen` loader) — see the [core README](https://github.com/flagos-ai/ggml-fl/blob/main/ggml-flagos/core/README.md) |
| [`ggml-flagos/providers/spacemit/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-flagos/providers/spacemit) | SpacemiT K3 thin adapter, `spine-runtime` + RVV/IME2 plugin (ABI v4), unit checks, and K3 acceptance/TTFT/op-bench tools |
| [`ggml-flagos/providers/iluvatar/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-flagos/providers/iluvatar) | Iluvatar BI-V150 thin adapter, CoreX Driver (`libcuda`) plugin, FlagGems AOT kernel compiler (`triton.compile` + autotune), `PROT_NONE` mock driver, and acceptance harness |
| [`ggml-flagos/tests/`](https://github.com/flagos-ai/ggml-fl/tree/main/ggml-flagos/tests) | Provider-neutral tests (`flagos-check-{provider,target,registry,core}`) |
| `llama.cpp/` | Unmodified upstream `llama.cpp` git submodule pinned to release tag `b13186` |

## Community

- **Issues:** <https://github.com/flagos-ai/ggml-fl/issues> — bug reports, new provider proposals, and build/test questions. Include the CMake configure command, target hardware, and the full `GGML_FLAGOS_TRACE_LAUNCH=1` or test log when reporting a failure.
- **Contributing:** [`CONTRIBUTING.md`](https://github.com/flagos-ai/ggml-fl/blob/main/CONTRIBUTING.md) — build/test workflow, ABI and link-hygiene invariants, bumping `llama.cpp`, and adding a new provider.
- **FlagOS ecosystem:** [FlagOS on GitHub](https://github.com/flagos-ai) · [FlagTree](https://github.com/flagos-ai/FlagTree) · [FlagMega](https://github.com/flagos-ai/FlagMega) · [FlagGems](https://github.com/flagos-ai/FlagGems)
- **Originating proposal:** [FEP-0084 — llama.cpp Integration PoC](https://github.com/flagos-ai/community/blob/main/fep/sig-edge/0084-llama_cpp_integration_poc.md), the SIG Edge proposal to expose FlagOS AOT operators as a dynamic ggml backend for unmodified `llama.cpp`. It was deferred from FlagOS 2.2 and carried as a FlagOS 2.3 candidate.

## License

Apache License 2.0. See [`LICENSE`](https://github.com/flagos-ai/ggml-fl/blob/main/LICENSE).

Ported SpacemiT / ggml kernel routines under `ggml-flagos/providers/spacemit/plugin/` from upstream `llama.cpp` / `spacemit-com/llama.cpp` follow upstream [`llama.cpp`](https://github.com/ggml-org/llama.cpp)'s MIT License (see [`licenses/LICENSE-llama.cpp`](https://github.com/flagos-ai/ggml-fl/blob/main/licenses/LICENSE-llama.cpp)).
