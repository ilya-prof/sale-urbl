import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        // Акцент бренда — «индустриальный» янтарный
        accent: {
          DEFAULT: '#f59e0b', // amber-500
          dark: '#d97706',    // amber-600
        },
      },
    },
  },
  plugins: [typography],
};
