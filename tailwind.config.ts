import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        // Colores corporativos de Limitless/JetSMART
        outline: "#B2292E",
        ghost: "#B2292E",
        link: "#B2292E",
        text: "#204071",
        white: "#FFFFFF",
        red: {
          100: "#FEF0F0",
          200: "#F64BB4",
          300: "#E77881",
          400: "#CF4D54",
          500: "#AA272F",
          600: "#992027",
          700: "#81191F",
          800: "#6A1318",
          900: "#510D11",
        },
        dc: {
          100: "#FFFCF0",
          200: "#FFECB4",
          300: "#FFD878",
          400: "#FFC03C",
          500: "#FFA400",
          600: "#DB8E00",
          700: "#B87800",
          800: "#946100",
          900: "#704A00",
        },
        green: {
          100: "#DEFECA",
          200: "#C0F798",
          300: "#A2EA6B",
          400: "#85D747",
          500: "#00ABC8",
          600: "#51A511",
          700: "#3A8401",
          800: "#245B00",
          900: "#0F2900",
        },
        magenta: {
          100: "#FDCAD7",
          200: "#F598B2",
          300: "#E6658F",
          400: "#D1336E",
          500: "#00ABC8",
          600: "#9F003A",
          700: "#810027",
          800: "#5A0017",
          900: "#290009",
        },
        turquoise: {
          100: "#F0FFFF",
          200: "#B4F8FF",
          300: "#78E8FC",
          400: "#3CCFE7",
          500: "#00AEC7",
          600: "#0098AE",
          700: "#008194",
          800: "#006A7A",
          900: "#00515E",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
