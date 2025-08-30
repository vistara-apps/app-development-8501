    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
      ],
      theme: {
        extend: {
          container: {
            center: true,
            padding: "1.25rem",
            screens: {
              "2xl": "72rem"
            }
          },
          colors: {
            primary: "hsl(var(--color-primary))",
            accent: "hsl(var(--color-accent))",
            bg: "hsl(var(--color-bg))",
            surface: "hsl(var(--color-surface))",
            textPrimary: "hsl(var(--color-text-primary))",
            textSecondary: "hsl(var(--color-text-secondary))",
          },
          boxShadow: {
            card: "0 4px 10px hsla(0, 0%, 0%, 0.1)",
            modal: "0 20px 40px hsla(0, 0%, 0%, 0.2)",
          },
          borderRadius: {
            sm: "6px",
            md: "10px",
            lg: "16px",
            full: "9999px",
          },
          transitionTimingFunction: {
            brand: "cubic-bezier(.25,.1,.25,1)"
          },
          transitionDuration: {
            urgent: "80ms",
            fast: "150ms",
            base: "250ms",
            slow: "400ms"
          }
        },
      },
      plugins: [],
    }