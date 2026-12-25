selector_to_html = {"a[href=\"#architecture\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Architecture<a class=\"headerlink\" href=\"#architecture\" title=\"Link to this heading\">#</a></h1><p>The architectural contract is the <strong>plugin boundary</strong>: <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> links zero vendor SDKs. Hardware runtimes, drivers and AOT kernel bundles live strictly behind C11 <code class=\"docutils literal notranslate\"><span class=\"pre\">dlopen</span></code> plugin ABIs, so new FlagOS hardware targets can be added without modifying <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> or coupling the shared core to vendor toolchains.</p><p><a data-lightbox=\"image-set\" href=\"../_images/architecture-light.svg\">\n<img alt=\"ggml-fl architecture\" src=\"../_images/architecture-light.svg\"/></a>\n</p>"}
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
