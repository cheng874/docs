selector_to_html = {"a[href=\"install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Installation<a class=\"headerlink\" href=\"#installation\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> is an out-of-tree superbuild: it integrates the unmodified <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp/</span></code> submodule (pinned to release tag <code class=\"docutils literal notranslate\"><span class=\"pre\">v1.2.0</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">b13368</span></code>) and the <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl/</span></code> sources, and produces <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> together with the enabled <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins. Build the host test configuration first if you have no accelerator hardware, then build for your target.</p>", "a[href=\"#quick-start\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h1><p>This walkthrough uses the simulated host test build, so no accelerator hardware is needed. The K3 simulator and mock CoreX driver let you check device discovery and operator dispatch on Linux or macOS; use real hardware for performance measurements.</p>"}
skip_classes = ["headerlink", "sd-stretched-link"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(` ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false,

            });
        };
    };
    console.log("tippy tips loaded!");
};
