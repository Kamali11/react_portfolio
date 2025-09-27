/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        'extra': '20px',
        'super': '50px',
      },
      screens: {
        xs: '400px',
        xxs: '500px',
        xxxs: '600px',
      },
      keyframes: {
        scrollLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }, // shift left by half
        },
      },
      animation: {
        scrollLeft: "scrollLeft 20s linear infinite",
      },
    },
    fontFamily: {
      poppins: ["Poppins", "sans-serif"],
      lavishly: ["Lavishly Yours", 'cursive']
    },
  },
  plugins: [],
}

