selector_to_html = {"a[href=\"#validate-device-discovery-and-operator-dispatch-on-the-simulator\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Validate device discovery and operator dispatch on the simulator<a class=\"headerlink\" href=\"#validate-device-discovery-and-operator-dispatch-on-the-simulator\" title=\"Link to this heading\">#</a></h2><p>This walkthrough uses the simulated host test build, so no accelerator hardware is needed. The K3 simulator and mock CoreX driver let you check device discovery and operator dispatch on Linux or macOS; use real hardware for performance measurements.</p>", "a[href=\"../user_guide/performance.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Performance<a class=\"headerlink\" href=\"#performance\" title=\"Link to this heading\">#</a></h1><p>ggml-fl v0.1.0 hardware acceptance covered cloud SpacemiT K3 only. The Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP): CoreX integration was checked with a mock driver on the host, BI-V150 hardware was outside this round, and all BI-V150 measurements come from earlier hardware tests.</p>", "a[href=\"#build-and-run-on-real-hardware\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Build and run on real hardware<a class=\"headerlink\" href=\"#build-and-run-on-real-hardware\" title=\"Link to this heading\">#</a></h2><p>Once device discovery and operator dispatch are verified on the simulator, build for your target as described in <a class=\"reference internal\" href=\"install.html\"><span class=\"std std-doc\">Installation</span></a> \u2014 SpacemiT K3 or Iluvatar BI-V150.</p><p><strong>Prerequisite \u2014 install <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code>.</strong> Install only the backend and its plugins to a prefix:</p>", "a[href=\"install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Installation<a class=\"headerlink\" href=\"#installation\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> is an out-of-tree superbuild: it integrates the unmodified <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp/</span></code> submodule (pinned to release tag <code class=\"docutils literal notranslate\"><span class=\"pre\">v1.2.0</span></code>, <code class=\"docutils literal notranslate\"><span class=\"pre\">b13368</span></code>) and the <code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl/</span></code> sources, and produces <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> together with the enabled <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins. Build the host test configuration first if you have no accelerator hardware \u2014 see <a class=\"reference internal\" href=\"quick-start.html\"><span class=\"std std-doc\">Quick start</span></a> \u2014 then build for your target.</p>", "a[href=\"#quick-start\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h1><p>This page has two parts: validate device discovery and operator dispatch on the simulator, then build for real hardware and install the backend.</p>"}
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
