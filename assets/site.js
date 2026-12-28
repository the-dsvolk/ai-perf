// Shared chrome for AI Performance Design Guide pages:
// a top bar (back to the guide + section) and a footer.
// Include with: <script src="../assets/site.js" defer></script>
(function () {
    var SECTIONS = {
        perf: ['Performance', 'performance'],
        training: ['Model Training and Inference', 'training'],
        optim: ['Model Optimization', 'optimization'],
        infra: ['AI Infrastructure', 'infrastructure'],
        cuda: ['CUDA Programming', 'cuda'],
        pytorch: ['PyTorch', 'pytorch'],
        profiling: ['Profiling', 'profiling']
    };

    // Site root = this script's URL minus "assets/site.js" (works on Pages and file://).
    var me = document.currentScript || document.querySelector('script[src$="assets/site.js"]');
    var root = me ? me.src.replace(/assets\/site\.js(\?.*)?$/, '') : '/';

    function el(tag, cls, html) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (html) e.innerHTML = html;
        return e;
    }

    function init() {
        if (document.querySelector('.site-bar')) return;
        var key = document.documentElement.getAttribute('data-section');
        var sec = SECTIONS[key];

        var bar = el('div', 'site-bar');
        var inner = el('div', 'site-bar-inner');
        var home = el('a', 'site-home', '<span aria-hidden="true">←</span> AI Performance Design Guide');
        home.href = root + 'index.html';
        inner.appendChild(home);
        if (sec) {
            var chip = el('a', 'site-section');
            chip.textContent = sec[0];
            chip.href = root + 'index.html#' + sec[1];
            inner.appendChild(chip);
        }
        bar.appendChild(inner);
        document.body.insertBefore(bar, document.body.firstChild);

        var foot = el('footer', 'site-footer',
            '© 2025 Dmitry Volkov · <a href="' + root + 'index.html">AI Performance Design Guide</a> · ' +
            '<a href="https://github.com/the-dsvolk/ai-perf" target="_blank" rel="noopener noreferrer">GitHub</a>');
        document.body.appendChild(foot);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
