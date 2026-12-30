selector_to_html = {"a[href=\"#repository-layout\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Repository layout<a class=\"headerlink\" href=\"#repository-layout\" title=\"Link to this heading\">#</a></h1><p>ggml-fl is laid out as an out-of-tree superbuild: the top-level build file integrates the unmodified <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> submodule, the shared FlagOS core, one directory per hardware provider, and the provider-neutral tests \u2014 everything lives outside the upstream <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> tree.</p>"}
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
