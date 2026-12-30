selector_to_html = {"a[href=\"#id3\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u5df2\u77e5\u95ee\u9898<a class=\"headerlink\" href=\"#id3\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id2\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u65b0\u7279\u6027<a class=\"headerlink\" href=\"#id2\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u4eae\u70b9<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>FlagTree \u521d\u59cb\u7248\u672c\u57fa\u4e8e Triton 3.1 \u6784\u5efa\uff0c\u5f15\u5165\u5bf9\u591a\u79cd AI \u82af\u7247\u540e\u7aef\u7684\u652f\u6301\u3002\u5728\u65e9\u671f\u9636\u6bb5\uff0c\u9879\u76ee\u65e8\u5728\u4fdd\u6301\u4e0e\u73b0\u6709\u540e\u7aef\u9002\u914d\u65b9\u6848\u7684\u517c\u5bb9\u6027\uff0c\u540c\u65f6\u7edf\u4e00\u4ee3\u7801\u5e93\uff0c\u5b9e\u73b0\u5feb\u901f\u7684\u5355\u7248\u672c\u591a\u540e\u7aef\u652f\u6301\u3002</p>", "a[href=\"#flagtree-0-1-0\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">FlagTree 0.1.0 \u53d1\u5e03\u8bf4\u660e<a class=\"headerlink\" href=\"#flagtree-0-1-0\" title=\"Link to this heading\">#</a></h1><h2>\u4eae\u70b9<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>FlagTree \u521d\u59cb\u7248\u672c\u57fa\u4e8e Triton 3.1 \u6784\u5efa\uff0c\u5f15\u5165\u5bf9\u591a\u79cd AI \u82af\u7247\u540e\u7aef\u7684\u652f\u6301\u3002\u5728\u65e9\u671f\u9636\u6bb5\uff0c\u9879\u76ee\u65e8\u5728\u4fdd\u6301\u4e0e\u73b0\u6709\u540e\u7aef\u9002\u914d\u65b9\u6848\u7684\u517c\u5bb9\u6027\uff0c\u540c\u65f6\u7edf\u4e00\u4ee3\u7801\u5e93\uff0c\u5b9e\u73b0\u5feb\u901f\u7684\u5355\u7248\u672c\u591a\u540e\u7aef\u652f\u6301\u3002</p>"}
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
