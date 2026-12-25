selector_to_html = {"a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5feb\u901f\u5f00\u59cb<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u672c\u8282\u7528\u4e3b\u673a\u6d4b\u8bd5\u6784\u5efa\u6a21\u62df\u8fd0\u884c\uff0c\u65e0\u9700\u52a0\u901f\u5361\u3002K3 \u6a21\u62df\u5668\u548c CoreX \u6a21\u62df\u9a71\u52a8\u53ef\u5728 Linux \u6216 macOS \u4e0a\u9a8c\u8bc1\u8bbe\u5907\u53d1\u73b0\u4e0e\u7b97\u5b50\u8c03\u5ea6\uff1b\u6027\u80fd\u6d4b\u8bd5\u8bf7\u5728\u771f\u673a\u4e0a\u8fdb\u884c\u3002</p>", "a[href=\"install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b89\u88c5<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> \u4ee5\u6811\u5916\uff08out-of-tree\uff09\u65b9\u5f0f\u6784\u5efa\uff1a\u5148\u514b\u9686\u4ed3\u5e93\u5e76\u62c9\u53d6\u672a\u4fee\u6539\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> \u5b50\u6a21\u5757\uff08\u56fa\u5b9a\u5728\u53d1\u5e03\u6807\u7b7e <code class=\"docutils literal notranslate\"><span class=\"pre\">v1.2.0</span></code>\uff0c\u5373 <code class=\"docutils literal notranslate\"><span class=\"pre\">b13368</span></code>\uff09\uff0c\u518d\u7528 CMake \u6253\u5f00\u6240\u9700 provider \u7684\u5f00\u5173\u3002\u65e0\u9700\u52a0\u901f\u5361\u786c\u4ef6\u5373\u53ef\u5148\u5b8c\u6210\u4e3b\u673a\u6d4b\u8bd5\u6784\u5efa\uff0c\u9a8c\u8bc1\u6838\u5fc3\u3001\u52a0\u8f7d\u5668\u4e0e\u7b97\u5b50\u8c03\u5ea6\u3002</p>"}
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
