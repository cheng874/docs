selector_to_html = {"a[href=\"#reference\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Reference<a class=\"headerlink\" href=\"#reference\" title=\"Link to this heading\">#</a></h1><p>Measurement reports and investigation notes maintained in the upstream repository. The entries below link to the source files; their contents are not copied into this site.</p>", "a[href=\"../user_guide/performance.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Performance<a class=\"headerlink\" href=\"#performance\" title=\"Link to this heading\">#</a></h1><p>ggml-fl v0.1.0 hardware acceptance covered cloud SpacemiT K3 only. The Iluvatar CoreX provider for BI-V150 is included as a work in progress (WIP): CoreX integration was checked with a mock driver on the host, BI-V150 hardware was outside this round, and all BI-V150 measurements come from earlier hardware tests.</p>"}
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
