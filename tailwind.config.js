/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0066FF",
          hover: "#0052CC",
          light: "#E6F0FF",
        },
        secondary: {
          DEFAULT: "#00C48C",
          hover: "#00A375",
          light: "#E6FAF4",
        },
        accent: {
          DEFAULT: "#FF6B35",
          hover: "#E85D2A",
          light: "#FFF0EB",
        },
        background: "#F8F9FC",
        card: "#FFFFFF",
        dark: "#0D1117",
        muted: "#6B7280",
        border: "#E5E7EB",
        sidebar: "#FFFFFF",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'premium-hover': '0 12px 40px rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}
