selector_to_html = {"a[href=\"#upcoming-planned\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Upcoming (planned)<a class=\"headerlink\" href=\"#upcoming-planned\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#versioning\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Versioning<a class=\"headerlink\" href=\"#versioning\" title=\"Link to this heading\">#</a></h2><p>FlagGems-vLLM follows semantic versioning:</p>", "a[href=\"../reference/operator_list.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operator List<a class=\"headerlink\" href=\"#operator-list\" title=\"Link to this heading\">#</a></h1><p>FlagGems-vLLM registers <strong>254 operators</strong> in <code class=\"docutils literal notranslate\"><span class=\"pre\">conf/operators.yaml</span></code>.\nOperators are called directly via <code class=\"docutils literal notranslate\"><span class=\"pre\">flaggems_vllm.&lt;op&gt;()</span></code> after enabling FlagGems with <code class=\"docutils literal notranslate\"><span class=\"pre\">flag_gems.enable()</span></code>.</p>", "a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release Notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><p>This section includes the release information for FlagGems-vLLM.</p>", "a[href=\"#v0-2-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.2.0<a class=\"headerlink\" href=\"#v0-2-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#v0-1-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.1.0<a class=\"headerlink\" href=\"#v0-1-0\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#v0-3-0\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">v0.3.0<a class=\"headerlink\" href=\"#v0-3-0\" title=\"Link to this heading\">#</a></h2>"}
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
