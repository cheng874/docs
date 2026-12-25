selector_to_html = {"a[href=\"testing.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Testing<a class=\"headerlink\" href=\"#testing\" title=\"Link to this heading\">#</a></h1><p>Hardware testing targets cloud SpacemiT K3 with SPERT 0.7.2 and stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> <code class=\"docutils literal notranslate\"><span class=\"pre\">b13186</span></code>. The Iluvatar CoreX provider is still a work in progress (WIP) and was checked with the host mock driver in this round.</p><p>Both providers ship acceptance harnesses that run operator checks, compare perplexity and KLD against CPU results, check multi-slot <code class=\"docutils literal notranslate\"><span class=\"pre\">llama-server</span></code> responses and measure throughput. The scripts use only Python\u2019s standard library. The K3 script checks the loaded plugin path; the Iluvatar script also checks library dependencies. Verify exported symbols separately.</p>", "a[href=\"#user-guide\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">User Guide<a class=\"headerlink\" href=\"#user-guide\" title=\"Link to this heading\">#</a></h1><p>Once the backend and its plugins are installed, llama.cpp picks them up at runtime through <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code>. These pages cover the switches that control loading and scheduling, the acceptance harnesses, and the measured performance. For the first inference, see <a class=\"reference internal\" href=\"../getting_started/quick-start.html\"><span class=\"std std-doc\">Quick start</span></a>.</p>", "a[href=\"performance.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Performance<a class=\"headerlink\" href=\"#performance\" title=\"Link to this heading\">#</a></h1><p>ggml-fl v0.1.0 hardware testing covered cloud SpacemiT K3 only. The Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP): CoreX integration was checked with a mock driver on the host, BI-V150 hardware was outside this round, and all BI-V150 measurements come from earlier hardware tests.</p>", "a[href=\"../getting_started/quick-start.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Quick start<a class=\"headerlink\" href=\"#quick-start\" title=\"Link to this heading\">#</a></h1><p>This walkthrough uses the simulated host test build, so no accelerator hardware is needed. Stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> binaries load the FlagOS backend at runtime through <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code>. The backend locates sibling <code class=\"docutils literal notranslate\"><span class=\"pre\">libflagos-provider-*.{so,dylib}</span></code> plugins automatically beside itself, so no provider path needs to be set for a normal in-tree build.</p>", "a[href=\"runtime-configuration.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Runtime configuration<a class=\"headerlink\" href=\"#runtime-configuration\" title=\"Link to this heading\">#</a></h1><p>The FlagOS backend and its provider plugins are configured entirely through environment variables, so stock <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> binaries need no patches. Core switches apply to <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> itself; provider switches apply to a single vendor plugin.</p>"}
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
