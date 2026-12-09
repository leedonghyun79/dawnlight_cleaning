import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#1E3A5F",
        sky: "#EEF5FB",
        // 포인트 색 '새벽빛 앰버': 주요 버튼·강조에만 쓴다. 흰 배경 위 글자색으로는 쓰지 않는다(대비 부족).
        dawn: {
          DEFAULT: "#F2A33A",
          dark: "#E08F1F",
        },
        "text-dark": "#1F2329",
        "text-muted": "#5C6169",
        border: "#E0E8F0",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
      },
      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
        md: "0 4px 6px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px rgba(0, 0, 0, 0.1)",
      },
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
      // 최소 폰트 크기 15px: text-xs / text-sm 모두 15px로 상향, 본문(text-base) 18px
      fontSize: {
        xs: ["15px", { lineHeight: "1.3" }],
        sm: ["15px", { lineHeight: "1.3" }],
        base: ["18px", { lineHeight: "1.3" }],
        // 사이트 전체 줄 간격 1.3 통일 (크기는 Tailwind 기본값 유지)
        lg: ["1.125rem", { lineHeight: "1.3" }],
        xl: ["1.25rem", { lineHeight: "1.3" }],
        "2xl": ["1.5rem", { lineHeight: "1.3" }],
        "3xl": ["1.875rem", { lineHeight: "1.3" }],
        "4xl": ["2.25rem", { lineHeight: "1.3" }],
      },
    },
  },
  plugins: [],
};
export default config;
