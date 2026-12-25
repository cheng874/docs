# ggml-fl Documentation

```{button-ref} getting_started/getting-started
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

Getting Started
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` Overview
:link: overview/overview
:link-type: doc

What ggml-fl is, how the plugin boundary is drawn, and which hardware, models and operators it covers.

+++
[Learn more »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` Getting Started
:link: getting_started/getting-started
:link-type: doc

Requirements, build and install steps for the backend and its provider plugins, and a first run.

+++
[Learn more »](getting_started/getting-started.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` User Guide
:link: user_guide/user-guide
:link-type: doc

Load the backend into stock llama.cpp binaries, configure it, test it and measure performance.

+++
[Learn more »](user_guide/user-guide.md)
:::

:::{grid-item-card} {octicon}`tag;1.5em;sd-mr-1` Release notes
:link: release_notes/release-notes
:link-type: doc

Version history of the backend, its providers and their acceptance results.

+++
[Learn more »](release_notes/release-notes.md)
:::

:::{grid-item-card} {octicon}`list-unordered;1.5em;sd-mr-1` Repository layout
:link: overview/directory-layout
:link-type: doc

Where the backend, its shared core, the provider plugins and the test tools live.

+++
[Learn more »](overview/directory-layout.md)
:::
::::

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
overview/architecture.md
overview/supported-hardware.md
overview/features.md
getting_started/getting-started.md
user_guide/user-guide.md
overview/directory-layout.md
```
