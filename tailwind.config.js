window.tailwind = window.tailwind || {};
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                sans: ['"Inter"', 'sans-serif'],
                mono: ['"Space Mono"', 'monospace'],
            },
            colors: {
                gallery: {
                    bg: 'var(--bg-color)',
                    card: 'var(--card-bg)',
                    surface: 'var(--surface-bg)',
                    ink: 'var(--ink-color)',
                    muted: 'var(--muted-color)',
                    gold: 'var(--accent-color)',
                    goldDark: 'var(--accent-dark)',
                    border: 'var(--border-color)',
                }
            }
        }
    }
};
