import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Poppins', 'Segoe UI', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                navy: {
                    DEFAULT: '#0a1d37',
                    light: '#162b49',
                    dark: '#081528',
                },
                blue: {
                    DEFAULT: '#1a56db',
                    light: '#3b82f6',
                    sky: '#204a86',
                    pastel: '#c6d4eb',
                },
                brand: {
                    sky: '#7dd3fc',
                    gray: '#94a3b8',
                    'gray-dark': '#475569',
                    'gray-light': '#f1f5f9',
                }
            },
        },
    },

    plugins: [forms],
};
