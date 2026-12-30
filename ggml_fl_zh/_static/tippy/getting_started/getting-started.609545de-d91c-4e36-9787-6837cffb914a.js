selector_to_html = {"a[href=\"install.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5b89\u88c5<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> \u4ee5\u6811\u5916\uff08out-of-tree\uff09\u65b9\u5f0f\u6784\u5efa\uff1a\u5148\u514b\u9686\u4ed3\u5e93\u5e76\u62c9\u53d6\u672a\u4fee\u6539\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> \u5b50\u6a21\u5757\uff08\u56fa\u5b9a\u5728\u53d1\u5e03\u6807\u7b7e <code class=\"docutils literal notranslate\"><span class=\"pre\">v1.2.0</span></code>\uff0c\u5373 <code class=\"docutils literal notranslate\"><span class=\"pre\">b13368</span></code>\uff09\uff0c\u518d\u7528 CMake \u6253\u5f00\u6240\u9700\u5382\u5546\u7684\u5f00\u5173\u3002\u65e0\u9700\u52a0\u901f\u5361\u786c\u4ef6\u65f6\uff0c\u53ef\u5148\u6309<a class=\"reference internal\" href=\"quick-start.html\"><span class=\"std std-doc\">\u5feb\u901f\u5f00\u59cb</span></a>\u5b8c\u6210\u6a21\u62df\u4e3b\u673a\u6d4b\u8bd5\u6784\u5efa\uff0c\u518d\u6309\u672c\u8282\u6784\u5efa\u76ee\u6807\u5e73\u53f0\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5165\u95e8\u6307\u5357<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>ggml-fl \u4ee5\u6811\u5916\u65b9\u5f0f\u9488\u5bf9\u672a\u4fee\u6539\u7684 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code> \u6e90\u7801\u6784\u5efa\uff0c\u5b89\u88c5\u5f62\u6001\u662f\u4e00\u4e2a ggml \u540e\u7aef\u52a0\u6bcf\u4e2a\u786c\u4ef6\u5382\u5546\u4e00\u4e2a\u63d2\u4ef6\u3002\u5148\u6309\u76ee\u6807\u5e73\u53f0\u51c6\u5907\u73af\u5883\uff0c\u5728\u65e0\u52a0\u901f\u5361\u7684\u4e3b\u673a\u6d4b\u8bd5\u6784\u5efa\u4e0a\u6a21\u62df\u8dd1\u901a\uff0c\u518d\u9488\u5bf9\u771f\u673a\u6784\u5efa\u4e0e\u5b89\u88c5\u3002</p>", "a[href=\"requirements.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u73af\u5883\u8981\u6c42<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p><code class=\"docutils literal notranslate\"><span class=\"pre\">ggml-fl</span></code> \u57fa\u4e8e\u672a\u4fee\u6539\u7684\u4e0a\u6e38 <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span></code>\uff08\u56fa\u5b9a\u5728\u53d1\u5e03\u6807\u7b7e <code class=\"docutils literal notranslate\"><span class=\"pre\">v1.2.0</span></code>\uff0c\u5373 <code class=\"docutils literal notranslate\"><span class=\"pre\">b13368</span></code>\uff09\u6811\u5916\u6784\u5efa\uff1a\u6838\u5fc3 <code class=\"docutils literal notranslate\"><span class=\"pre\">libggml-fl.so</span></code> \u4e0d\u94fe\u63a5\u4efb\u4f55\u5382\u5546 SDK\uff0c\u5404\u786c\u4ef6\u8fd0\u884c\u65f6\u3001\u9a71\u52a8\u4e0e AOT \u7b97\u5b50\u5305\u90fd\u9694\u79bb\u5728\u7eaf C11 <code class=\"docutils literal notranslate\"><span class=\"pre\">dlopen</span></code> \u63d2\u4ef6\u4e4b\u540e\u3002\u56e0\u6b64\u901a\u7528\u5de5\u5177\u94fe\u8981\u6c42\u5f88\u4f4e\uff0c\u5382\u5546\u76f8\u5173\u7684\u90e8\u5206\u53ea\u5728\u5bf9\u5e94\u5382\u5546\u63d2\u4ef6\u4e0a\u751f\u6548\u3002</p>", "a[href=\"quick-start.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u5feb\u901f\u5f00\u59cb<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u672c\u8282\u5206\u4e24\u90e8\u5206\uff1a\u5148\u5728\u6a21\u62df\u5668\u4e0a\u9a8c\u8bc1\u8bbe\u5907\u53d1\u73b0\u4e0e\u7b97\u5b50\u8c03\u5ea6\uff0c\u518d\u9488\u5bf9\u771f\u673a\u6784\u5efa\u5e76\u5b89\u88c5\u540e\u7aef\u3002</p>"}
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
