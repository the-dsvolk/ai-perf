// Tailwind build config (replaces the Play CDN + assets/tw-config.js).
// Rebuild assets/tw.css after adding or changing Tailwind classes in any page:
//   scripts/build-css.sh
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './*.html',
        './ai-infra/**/*.html',
        './performance_laws/**/*.html',
        './profiling/**/*.html',
        './pytorch/**/*.html',
        './assets/*.js',
    ],
    // Built at runtime from string templates (Fire-Flyer component details).
    safelist: ['text-sky-700', 'text-emerald-700', 'text-indigo-700'],
    theme: {
        extend: {
            // `accent` follows the page's section (see assets/site.css):
            //   bg-accent, text-accent, border-accent, bg-accent/10 -> section colour
            //   text-accent-strong, bg-accent-strong                -> darker shade for text on white
            //   bg-accent-soft                                      -> light tint for backgrounds
            colors: {
                accent: {
                    DEFAULT: 'rgb(var(--accent-rgb) / <alpha-value>)',
                    strong: 'rgb(var(--accent-strong-rgb) / <alpha-value>)',
                    soft: 'rgb(var(--accent-soft-rgb) / <alpha-value>)',
                },
                ink: '#1C1C1E',
                muted: '#6E6E73',
                hair: '#E5E5EA',
                canvas: '#F2F2F7',
            },
            fontFamily: {
                sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
                mono: ['ui-monospace', 'SFMono-Regular', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
            },
            borderRadius: {
                card: '18px',
            },
        },
    },
};
