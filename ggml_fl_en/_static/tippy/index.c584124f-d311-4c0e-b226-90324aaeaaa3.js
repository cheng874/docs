selector_to_html = {"a[href=\"overview/overview.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ggml-fl Overview<a class=\"headerlink\" href=\"#ggml-fl-overview\" title=\"Link to this heading\">#</a></h1><p>ggml-fl is an out-of-tree backend for ggml, built on top of <a class=\"reference external\" href=\"https://flagos.io\">FlagOS</a>, a unified open-source AI system software stack.</p><p>With ggml-fl, you keep <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code>\u2019s own inference tools on hardware the FlagOS ecosystem supports: load a GGUF model, generate text locally with <code class=\"docutils literal notranslate\"><span class=\"pre\">llama-completion</span></code>, or serve requests through <code class=\"docutils literal notranslate\"><span class=\"pre\">llama-server</span></code>.</p>", "a[href=\"reference/reference.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reference<a class=\"headerlink\" href=\"#reference\" title=\"Link to this heading\">#</a></h1><p>Measurement reports and investigation notes maintained in the upstream repository. The entries below link to the source files; their contents are not copied into this site.</p>", "a[href=\"#ggml-fl-documentation\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ggml-fl Documentation<a class=\"headerlink\" href=\"#ggml-fl-documentation\" title=\"Link to this heading\">#</a></h1><p><a class=\"sd-sphinx-override sd-btn sd-text-wrap sd-btn-primary sd-btn-lg sd-px-4 sd-py-2 sd-fw-bold reference internal\" href=\"getting_started/getting-started.html\"><span>Getting Started</span></a></p>", "a[href=\"user_guide/user-guide.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">User Guide<a class=\"headerlink\" href=\"#user-guide\" title=\"Link to this heading\">#</a></h1><p>Once the backend and its plugins are installed, llama.cpp picks them up at runtime through <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code>. These pages cover the switches that control loading and scheduling, the acceptance harnesses, and the measured performance. For the first inference, see <a class=\"reference internal\" href=\"getting_started/quick-start.html\"><span class=\"std std-doc\">Quick start</span></a>.</p>", "a[href=\"getting_started/getting-started.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Getting Started<a class=\"headerlink\" href=\"#getting-started\" title=\"Link to this heading\">#</a></h1><p>ggml-fl builds out of tree against an unmodified <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> checkout and installs as a ggml backend plus one plugin per hardware provider. Start with the requirements for your target, try the simulated host test build without accelerator hardware, then build and install for real hardware.</p>", "a[href=\"release_notes/release-notes.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><p>This section collects the ggml-fl release notes, newest first.</p>"}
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
