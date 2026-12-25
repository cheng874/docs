selector_to_html = {"a[href=\"#ggml-fl-v0-1-0\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ggml-fl v0.1.0 \u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#ggml-fl-v0-1-0\" title=\"Link to this heading\">#</a></h1>", "a[href=\"../overview/supported-hardware.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u652f\u6301\u7684\u786c\u4ef6\u3001\u6a21\u578b\u4e0e\u7b97\u5b50<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>\u786c\u4ef6 Provider<a class=\"headerlink\" href=\"#provider\" title=\"Link to this heading\">#</a></h2>"}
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
