selector_to_html = {"a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u67b6\u6784<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><a data-lightbox=\"image-set\" href=\"../_images/architecture-cn-light.svg\">\n<img alt=\"ggml-fl \u7cfb\u7edf\u67b6\u6784\uff1a\u539f\u7248 llama.cpp\u3001\u5171\u4eab L0 \u6838\u5fc3\u3001\u7eaf C11 dlopen \u63d2\u4ef6\u8fb9\u754c\u4e0e\u9694\u79bb\u5382\u5546\u63d2\u4ef6\" src=\"../_images/architecture-cn-light.svg\"/></a>\n</p><p>ggml-fl \u662f\u4e00\u4e2a\u6811\u5916\u540e\u7aef\uff0c\u53ef\u5728 llama.cpp \u6e90\u7801\u6811\u4e4b\u5916\u72ec\u7acb\u6784\u5efa\u3002\u5c06 <code class=\"docutils literal notranslate\"><span class=\"pre\">GGML_BACKEND_PATH</span></code> \u6307\u5411 <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> \u540e\uff0c\u539f\u7248 llama.cpp \u5de5\u5177\u5373\u53ef\u52a0\u8f7d\u540e\u7aef\u3002\u540e\u7aef\u9ed8\u8ba4\u5728\u540c\u4e00\u76ee\u5f55\u67e5\u627e\u786c\u4ef6\u63d2\u4ef6\u3002</p>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u90e8\u7f72\u5c42\u6b21<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2><p>\u67b6\u6784\u4e0a\u7684\u5173\u952e\u7ea6\u5b9a\u662f<strong>\u63d2\u4ef6\u8fb9\u754c</strong>\uff1a<code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> \u4e0d\u94fe\u63a5\u4efb\u4f55\u5382\u5546 SDK\u3002\u786c\u4ef6\u8fd0\u884c\u65f6\u3001\u9a71\u52a8\u4e0e AOT \u7b97\u5b50\u5305\u5168\u90e8\u4f4d\u4e8e C11 <code class=\"docutils literal notranslate\"><span class=\"pre\">dlopen</span></code> \u63d2\u4ef6 ABI \u4e4b\u540e\uff0c\u56e0\u6b64\u65b0\u589e FlagOS \u786c\u4ef6\u76ee\u6807\u65e0\u9700\u4fee\u6539 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code>\uff0c\u5171\u4eab\u6838\u5fc3\u4e5f\u4e0d\u4f1a\u4e0e\u5382\u5546\u5de5\u5177\u94fe\u8026\u5408\u3002</p>"}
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
