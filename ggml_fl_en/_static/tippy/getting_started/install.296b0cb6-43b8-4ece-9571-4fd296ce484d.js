selector_to_html = {"a[href=\"#iluvatar-bi-v150\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Iluvatar BI-V150<a class=\"headerlink\" href=\"#iluvatar-bi-v150\" title=\"Link to this heading\">#</a></h2><p>The Iluvatar provider needs an offline AOT kernel bundle before the backend can run, so compiling that bundle is a prerequisite to the build.</p><p><strong>Prerequisite \u2014 compile and autotune the FlagGems (<code class=\"docutils literal notranslate\"><span class=\"pre\">_iluvatar</span></code>) AOT kernel bundle:</strong></p>", "a[href=\"quick-start.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h1><p>This page has two parts: validate device discovery and operator dispatch on the simulator, then build for real hardware and install the backend.</p>", "a[href=\"#installation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Installation<a class=\"headerlink\" href=\"#installation\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> is an out-of-tree superbuild: it integrates the unmodified <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp/</span></code> submodule (pinned to release tag <code class=\"docutils literal notranslate\"><span class=\"pre\">v1.2.0</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">b13368</span></code>) and the <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl/</span></code> sources, and produces <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> together with the enabled <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins. Build the host test configuration first if you have no accelerator hardware \u2014 see <a class=\"reference internal\" href=\"quick-start.html\"><span class=\"std std-doc\">Quick start</span></a> \u2014 then build for your target.</p>", "a[href=\"#spacemit-k3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">SpacemiT K3<a class=\"headerlink\" href=\"#spacemit-k3\" title=\"Link to this heading\">#</a></h2><p><strong>Step 1 \u2014 build:</strong> configure with the SpacemiT provider enabled and the Iluvatar provider disabled, pointing <code class=\"docutils literal notranslate\"><span class=\"pre\">FLAGOS_SPACEMIT_SPERT_DIR</span></code> at the extracted spine-runtime 0.7.2 SDK, then build the backend, the provider plugin, the checks and the stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> tools:</p>", "a[href=\"#install-to-a-prefix\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Install to a prefix<a class=\"headerlink\" href=\"#install-to-a-prefix\" title=\"Link to this heading\">#</a></h2><p>To install only the backend and its plugins \u2014 <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code>, the enabled <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins (placed side by side) and the FlagOS public headers, without the <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> tools \u2014 pass the <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> subdirectory as the install component:</p>"}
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
