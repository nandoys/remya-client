import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                grandmax: {
                    blue: "#3275F7",
                    dark: "#333333",
                    light: "#F8F8F8",
                    red: "#FF0000",
                },
            },
        },
    },
    plugins: [],
};
export default config;
