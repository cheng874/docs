selector_to_html = {"a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u4ed3\u5e93\u7ed3\u6784<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>ggml-fl \u4ee5\u6811\u5916\u603b\u63a7\u6784\u5efa\uff08superbuild\uff09\u7ec4\u7ec7\uff1a\u9876\u5c42\u6784\u5efa\u6587\u4ef6\u96c6\u6210\u672a\u4fee\u6539\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> \u5b50\u6a21\u5757\u3001\u5171\u4eab\u7684 FlagOS \u6838\u5fc3\u3001\u6bcf\u4e2a\u786c\u4ef6\u5382\u5546\u4e00\u4e2a\u76ee\u5f55\uff0c\u4ee5\u53ca\u4e0e\u5382\u5546\u65e0\u5173\u7684\u6d4b\u8bd5\u2014\u2014\u5168\u90e8\u4f4d\u4e8e\u4e0a\u6e38 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> \u6e90\u7801\u6811\u4e4b\u5916\u3002</p>"}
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
