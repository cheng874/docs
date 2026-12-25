selector_to_html = {"a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u67b6\u6784<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u6838\u5fc3\u67b6\u6784\u5951\u7ea6\u662f<strong>\u63d2\u4ef6\u8fb9\u754c</strong>\uff1a<code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> \u4e0d\u94fe\u63a5\u4efb\u4f55\u5382\u5546 SDK\u3002\u6240\u6709\u786c\u4ef6\u8fd0\u884c\u65f6\u3001\u9a71\u52a8\u4e0e AOT \u7b97\u5b50\u5305\u5747\u4e25\u683c\u9694\u79bb\u5728\u7eaf C11 <code class=\"docutils literal notranslate\"><span class=\"pre\">dlopen</span></code> \u63d2\u4ef6 ABI \u4e4b\u540e\uff0c\u65b0\u589e FlagOS \u786c\u4ef6\u652f\u6301\u65f6\u65e0\u9700\u6539\u52a8 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code>\uff0c\u4e5f\u4e0d\u4f1a\u5c06\u5171\u4eab\u6838\u5fc3\u8026\u5408\u5230\u5382\u5546\u5de5\u5177\u94fe\u3002</p><p><a data-lightbox=\"image-set\" href=\"../_images/architecture-cn-light.svg\">\n<img alt=\"ggml-fl \u67b6\u6784\" src=\"../_images/architecture-cn-light.svg\"/></a>\n</p>"}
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
