selector_to_html = {"a[href=\"../overview/supported-hardware.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Supported hardware, models and operators<a class=\"headerlink\" href=\"#supported-hardware-models-and-operators\" title=\"Link to this heading\">#</a></h1><h2>Hardware providers<a class=\"headerlink\" href=\"#hardware-providers\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#ggml-fl-v0-1-0-release\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ggml-fl v0.1.0 Release<a class=\"headerlink\" href=\"#ggml-fl-v0-1-0-release\" title=\"Link to this heading\">#</a></h1>"}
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
