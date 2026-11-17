import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
        './resources/js/**/*.js',
    ],

    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
                heading: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                border: 'color-mix(in srgb, var(--border) calc(100% * <alpha-value>), transparent)',
                input: 'var(--input)',
                ring: 'var(--ring)',
                background: 'var(--background)',
                foreground: 'var(--foreground)',
                primary: {
                    DEFAULT: 'color-mix(in srgb, var(--primary) calc(100% * <alpha-value>), transparent)',
                    foreground: 'var(--primary-foreground)',
                },
                secondary: {
                    DEFAULT: 'color-mix(in srgb, var(--secondary) calc(100% * <alpha-value>), transparent)',
                    foreground: 'var(--secondary-foreground)',
                },
                destructive: {
                    DEFAULT: 'var(--destructive)',
                    foreground: 'var(--destructive-foreground)',
                },
                muted: {
                    DEFAULT: 'color-mix(in srgb, var(--muted) calc(100% * <alpha-value>), transparent)',
                    foreground: 'var(--muted-foreground)',
                },
                accent: {
                    DEFAULT: 'var(--accent)',
                    foreground: 'var(--accent-foreground)',
                },
                popover: {
                    DEFAULT: 'var(--popover)',
                    foreground: 'var(--popover-foreground)',
                },
                card: {
                    DEFAULT: 'color-mix(in srgb, var(--card) calc(100% * <alpha-value>), transparent)',
                    foreground: 'var(--card-foreground)',
                },
                'warm-accent': {
                    DEFAULT: 'var(--warm-accent)',
                    foreground: 'var(--warm-accent-foreground)',
                },
                status: {
                    success: {
                        bg: 'var(--status-success-bg)',
                        text: 'var(--status-success-text)',
                    },
                    warning: {
                        bg: 'var(--status-warning-bg)',
                        text: 'var(--status-warning-text)',
                    },
                    critical: {
                        bg: 'var(--status-critical-bg)',
                        text: 'var(--status-critical-text)',
                    },
                },
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
        },
    },

    plugins: [forms, animate],
};
