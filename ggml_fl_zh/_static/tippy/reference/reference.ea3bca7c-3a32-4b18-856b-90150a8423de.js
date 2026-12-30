selector_to_html = {"a[href=\"../user_guide/performance.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u6027\u80fd<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><h2>ggml-fl v0.1.0 \u4e91\u7aef SpacemiT K3<a class=\"headerlink\" href=\"#ggml-fl-v0-1-0-spacemit-k3\" title=\"Link to this heading\">#</a></h2><p>\u4e91\u7aef K3 \u5b9e\u6d4b\uff082026-12-22\uff09\u642d\u914d SPERT 0.7.2 \u548c <code class=\"docutils literal notranslate\"><span class=\"pre\">llama.cpp</span> <span class=\"pre\">b13186</span></code>\uff0c\u5feb\u901f\u5957\u4ef6\u901a\u8fc7 59/59 \u9879\u68c0\u67e5\u3002\u56db\u4e2a\u6a21\u578b\u7684\u9009\u5b9a\u68c0\u67e5\u53e6\u8ba1\uff0c\u5171\u901a\u8fc7 60/60 \u9879\u3002\u4e24\u79cd 4B \u91cf\u5316\u5747\u68c0\u67e5\u4e86\u7f13\u5b58\u548c\u56db\u69fd\u4f4d\u529f\u80fd\uff0c\u672a\u6d4b\u5e76\u53d1\u6027\u80fd\u3002\u6700\u521d\u7684\u6a21\u578b\u9a8c\u6536\u5bf9\u4e24\u79cd 35B \u91cf\u5316\u5747\u8df3\u8fc7\u7f13\u5b58\u548c\u670d\u52a1\u68c0\u67e5\u3002\u4e0b\u5217\u5355\u69fd\u4f4d\u670d\u52a1\u5b9e\u6d4b\u53e6\u8ba1\u3002</p><p><strong>\u76f8\u5bf9\u540c\u677f\u539f\u7248 CPU \u7684\u541e\u5410\u63d0\u5347\u3002</strong> <code class=\"docutils literal notranslate\"><span class=\"pre\">llama-bench</span></code> \u4f7f\u7528 8 \u4e2a\u7ebf\u7a0b\uff0c\u5f00\u542f Flash Attention\uff0c\u521d\u59cb\u4e0a\u4e0b\u6587\u4e3a\u7a7a\uff0c\u6bcf\u9879\u91cd\u590d 3 \u6b21\uff0c\u5fae\u6279\u91cf\u4e3a 128\u3002PP128 \u5904\u7406 128 \u4e2a\u63d0\u793a token\uff0cTG32 \u5355\u72ec\u6d4b\u91cf\u751f\u6210 32 \u4e2a token \u7684\u901f\u5ea6\u3002\u4e24\u7aef\u5728 4B \u4e0a\u90fd\u4f7f\u7528 <code class=\"docutils literal notranslate\"><span class=\"pre\">-lm</span> <span class=\"pre\">none</span></code>\uff0c\u5728 35B \u4e0a\u90fd\u4f7f\u7528\u6309\u9700\u6620\u5c04\u52a0\u8f7d\u3002</p>", "a[href=\"#id1\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">\u53c2\u8003\u8d44\u6599<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h1><p>\u4e0a\u6e38\u4ed3\u5e93\u7ef4\u62a4\u7684\u5b9e\u6d4b\u62a5\u544a\u4e0e\u8c03\u7814\u8bb0\u5f55\u3002\u4e0b\u8868\u7ed9\u51fa\u6e90\u6587\u4ef6\u94fe\u63a5\uff0c\u6b63\u6587\u4e0d\u590d\u5236\u5230\u672c\u7ad9\u3002</p>"}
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
