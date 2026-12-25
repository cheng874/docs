selector_to_html = {"a[href=\"release_notes_v010.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">ggml-fl v0.1.0 Release<a class=\"headerlink\" href=\"#ggml-fl-v0-1-0-release\" title=\"Link to this heading\">#</a></h1>", "a[href=\"#release-notes\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Release notes<a class=\"headerlink\" href=\"#release-notes\" title=\"Link to this heading\">#</a></h1><p>This section collects the ggml-fl release notes, newest first.</p>"}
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
