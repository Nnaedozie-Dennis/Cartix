// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./app/**/*.{js,ts,jsx,tsx,mdx}",
//     "./components/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         warm: {
//           primary: "#D97706", // Amber
//           accent: "#B45309",
//         },
//         cool: {
//           primary: "#2563EB", // Blue
//           accent: "#1D4ED8",
//         },
//       },
//     },
//   },
//   plugins: [require("@tailwindcss/forms")],
// };

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          primary: "#D97706", // Amber for buttons/CTAs
          accent: "#B45309", // Deeper warm for hovers
          light: "#FDE68A", // Light warm for backgrounds
        },
        cool: {
          primary: "#2563EB", // Blue for text/links
          accent: "#1D4ED8", // Darker cool for nav
          light: "#BFDBFE", // Light cool for cards
        },
        neutral: {
          bg: "#F3F4F6", // Gray background
          text: "#1F2937", // Dark text
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Modern font (add via Google Fonts in layout)
      },
      spacing: {
        18: "4.5rem", // Custom spacing for responsiveness
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"), // For better form styling
    require("@tailwindcss/aspect-ratio"), // For image galleries
  ],
};
