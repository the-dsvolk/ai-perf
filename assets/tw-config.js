// Shared Tailwind (Play CDN) config. Load right after https://cdn.tailwindcss.com.
// Adds an `accent` color that follows the page's section (see site.css):
//   bg-accent, text-accent, border-accent, bg-accent/10   -> section color
//   text-accent-strong, bg-accent-strong                  -> darker shade for text on white
//   bg-accent-soft                                        -> light tint for backgrounds
// and makes font-sans / font-mono use the site font stacks.
tailwind.config = {
    theme: {
        extend: {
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
