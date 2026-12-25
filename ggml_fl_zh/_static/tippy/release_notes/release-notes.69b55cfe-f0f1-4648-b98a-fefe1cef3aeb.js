selector_to_html = {"a[href=\"release_notes_v010.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ggml-fl v0.1.0 \u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#ggml-fl-v0-1-0\" title=\"Link to this heading\">#</a></h1>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u672c\u8282\u6c47\u603b ggml-fl \u7684\u7248\u672c\u53d1\u5e03\u8bf4\u660e\uff0c\u6700\u65b0\u7248\u672c\u5728\u524d\u3002</p>"}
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
