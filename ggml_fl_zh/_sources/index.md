# ggml-fl 文档中心

```{button-ref} getting_started/getting-started
:ref-type: myst
:color: primary
:class: sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold

快速开始
```

::::{grid} 1 2 2 3
:gutter: 1 1 1 2

:::{grid-item-card} {octicon}`browser;1.5em;sd-mr-1` 概览
:link: overview/overview
:link-type: doc

ggml-fl 是什么、插件边界如何划分，以及支持哪些硬件、模型与算子。

+++
[了解更多 »](overview/overview.md)
:::

:::{grid-item-card} {octicon}`book;1.5em;sd-mr-1` 入门指南
:link: getting_started/getting-started
:link-type: doc

后端与 provider 插件的环境要求、构建与安装步骤，以及首次推理。

+++
[了解更多 »](getting_started/getting-started.md)
:::

:::{grid-item-card} {octicon}`broadcast;1.5em;sd-mr-1` 用户指南
:link: user_guide/user-guide
:link-type: doc

把后端加载进原版 llama.cpp，配置运行参数、执行测试并测量性能。

+++
[了解更多 »](user_guide/user-guide.md)
:::

:::{grid-item-card} {octicon}`tag;1.5em;sd-mr-1` 发布说明
:link: release_notes/release-notes
:link-type: doc

后端、各 provider 及其验收结果的版本记录。

+++
[了解更多 »](release_notes/release-notes.md)
:::

:::{grid-item-card} {octicon}`list-unordered;1.5em;sd-mr-1` 仓库结构
:link: overview/directory-layout
:link-type: doc

后端、共享核心、provider 插件与测试工具各自的位置。

+++
[了解更多 »](overview/directory-layout.md)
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
