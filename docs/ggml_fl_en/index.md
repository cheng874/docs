# ggml-fl

`ggml-fl` is an out-of-tree [FlagOS](https://github.com/flagos-ai) ggml backend for unmodified [llama.cpp](https://github.com/ggml-org/llama.cpp) (pinned to release tag `v1.2.0`, `b13368`). It builds a single dynamically loaded ggml backend (`libggml-fl.so`) plus per-vendor hardware provider plugins (`libflagos-provider-<vendor>.{so,dylib}`), so a shared L0 runtime core is combined with isolated `dlopen` vendor plugins.

![ggml-fl architecture](assets/architecture-light.svg)

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` Overview
:link: overview/overview
:link-type: doc

What ggml-fl is, why it exists, and how the plugin boundary is drawn.

+++
[Learn more »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`cpu;1.5em;sd-mr-1` Supported hardware, models and operators
:link: overview/supported-hardware
:link-type: doc

Hardware providers, supported models, operator coverage, and load-time weight conversion.

+++
[Learn more »](overview/supported-hardware.md)
:::

:::{grid-item-card} {octicon}`checklist;1.5em;sd-mr-1` Requirements
:link: getting_started/requirements
:link-type: doc

Toolchain, SDK and runtime prerequisites for each provider.

+++
[Learn more »](getting_started/requirements.md)
:::

:::{grid-item-card} {octicon}`download;1.5em;sd-mr-1` Install
:link: getting_started/install
:link-type: doc

Build the backend and its provider plugins, then install them.

+++
[Learn more »](getting_started/install.md)
:::

:::{grid-item-card} {octicon}`rocket;1.5em;sd-mr-1` Quick start
:link: user_guide/quick-start
:link-type: doc

Load the backend into stock llama.cpp binaries and run a first model.

+++
[Learn more »](user_guide/quick-start.md)
:::

:::{grid-item-card} {octicon}`sliders;1.5em;sd-mr-1` Runtime configuration
:link: user_guide/runtime-configuration
:link-type: doc

Core and provider environment switches that control loading and scheduling.

+++
[Learn more »](user_guide/runtime-configuration.md)
:::

:::{grid-item-card} {octicon}`beaker;1.5em;sd-mr-1` Testing
:link: user_guide/testing
:link-type: doc

Validation harnesses, acceptance criteria and CI coverage.

+++
[Learn more »](user_guide/testing.md)
:::

:::{grid-item-card} {octicon}`graph;1.5em;sd-mr-1` Performance
:link: user_guide/performance
:link-type: doc

Measured throughput, serving latency and quality results per provider.

+++
[Learn more »](user_guide/performance.md)
:::

:::{grid-item-card} {octicon}`tag;1.5em;sd-mr-1` Release notes
:link: release_notes/release-notes
:link-type: doc

Version history of the backend, its providers and their acceptance results.

+++
[Learn more »](release_notes/release-notes.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` Reference
:link: references/reference
:link-type: doc

Repository layout, community channels and license terms.

+++
[Learn more »](references/reference.md)
:::
::::

## Project links

- **Repository**: [flagos-ai/ggml-fl](https://github.com/flagos-ai/ggml-fl)
- **FlagOS**: [flagos-ai](https://github.com/flagos-ai)
- **FlagTree**: [flagos-ai/FlagTree](https://github.com/flagos-ai/FlagTree)
- **FlagGems**: [flagos-ai/FlagGems](https://github.com/flagos-ai/FlagGems)
- **llama.cpp**: [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)
- **License**: Apache License 2.0

---

```{toctree}
:caption: 📑 Release Notes
:maxdepth: 5
:hidden:

release_notes/release-notes.md
```

```{toctree}
:caption: 📚 Guides
:maxdepth: 5
:hidden:

overview/overview.md
overview/features.md
overview/supported-hardware.md
getting_started/requirements.md
getting_started/install.md
user_guide/quick-start.md
user_guide/runtime-configuration.md
user_guide/testing.md
user_guide/performance.md
references/reference.md
```
