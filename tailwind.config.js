module.exports = {
    darkMode: ["class"],
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          border: "hsl(0, 0%, 20%)",
          input: "hsl(0, 0%, 20%)",
          ring: "hsl(34, 95%, 58%)",
          background: "hsl(0, 0%, 8%)",
          foreground: "hsl(0, 0%, 95%)",
          primary: {
            DEFAULT: "hsl(28, 92%, 48%)",
            foreground: "hsl(0, 0%, 98%)",
          },
          secondary: {
            DEFAULT: "hsl(28, 92%, 36%)",
            foreground: "hsl(0, 0%, 100%)",
          },
          tertiary: {
            DEFAULT: "hsl(210, 10%, 18%)",
            foreground: "hsl(40, 14%, 96%)",
          },
          neutral: {
            DEFAULT: "hsl(0, 0%, 8%)",
            foreground: "hsl(0, 0%, 95%)",
          },
          success: {
            DEFAULT: "hsl(145, 63%, 45%)",
            foreground: "hsl(0, 0%, 100%)",
          },
          warning: {
            DEFAULT: "hsl(32, 96%, 55%)",
            foreground: "hsl(0, 0%, 100%)",
          },
          destructive: {
            DEFAULT: "hsl(0, 84%, 60%)",
            foreground: "hsl(0, 0%, 98%)",
          },
          muted: {
            DEFAULT: "hsl(0, 0%, 20%)",
            foreground: "hsl(0, 0%, 70%)",
          },
          accent: {
            DEFAULT: "hsl(28, 92%, 48%)",
            foreground: "hsl(0, 0%, 98%)",
          },
          popover: {
            DEFAULT: "hsl(0, 0%, 12%)",
            foreground: "hsl(0, 0%, 95%)",
          },
          card: {
            DEFAULT: "hsl(210, 10%, 18%)",
            foreground: "hsl(40, 14%, 96%)",
          },
          gray: {
            50: "hsl(0, 0%, 98%)",
            100: "hsl(0, 0%, 94%)",
            200: "hsl(0, 0%, 86%)",
            300: "hsl(0, 0%, 70%)",
            400: "hsl(0, 0%, 55%)",
            500: "hsl(0, 0%, 40%)",
            600: "hsl(0, 0%, 30%)",
            700: "hsl(0, 0%, 20%)",
            800: "hsl(0, 0%, 12%)",
            900: "hsl(0, 0%, 6%)",
          },
        },
        fontFamily: {
          sans: ["Karla", "sans-serif"],
          mono: ['"Space Grotesk"', "monospace"],
        },
        borderRadius: {
          lg: "8px",
          md: "8px",
          sm: "8px",
        },
        spacing: {
          '4': '1rem',
          '8': '2rem',
          '12': '3rem',
          '16': '4rem',
          '24': '6rem',
          '32': '8rem',
          '48': '12rem',
          '64': '16rem',
        },
        backgroundImage: {
          'gradient-1': 'linear-gradient(135deg, hsl(28, 92%, 48%) 0%, hsl(34, 95%, 58%) 100%)',
          'gradient-2': 'linear-gradient(145deg, hsl(24, 96%, 36%) 0%, hsl(38, 94%, 60%) 100%)',
          'button-border-gradient': 'linear-gradient(145deg, hsla(25, 94%, 58%, 1) 0%, hsla(28, 100%, 72%, 0.7) 100%)',
        },
      },
    },
    plugins: [require("tailwindcss-animate")],
  }
  