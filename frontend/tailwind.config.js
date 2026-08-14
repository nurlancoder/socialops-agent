/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0E1013",      // əsas fon - operativ konsol tünlüyü
        surface: "#17191D",   // kart/panel fonu
        surface2: "#1F2126",  // yüksəldilmiş səth (hover, aktiv)
        line: "#2A2D33",      // sərhədlər
        ink: "#ECEDEE",       // əsas mətn
        muted: "#8B909A",     // ikinci dərəcəli mətn
        agent: "#FF6A1A",     // agent hərəkəti - brend rəngi
        "agent-dim": "#7A3A16",
        order: "#34D399",     // təsdiqlənmiş sifariş
        alert: "#F45B69",     // şikayət/prioritet
        question: "#5B9EF4",  // sual/məlumat
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
