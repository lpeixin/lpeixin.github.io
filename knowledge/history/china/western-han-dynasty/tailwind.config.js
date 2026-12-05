/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Songti SC"', '"STSong"', 'SimSun', 'serif'],
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        lacquer: {
          bg: '#121214',
          surface: '#181615',
          card: '#1F1C19',
          elevated: '#26221E',
          vermilion: '#B83B2A',
          crimson: '#D14936',
          gold: '#D4AF37',
          goldSoft: '#E5C86B',
          jade: '#3E6B65',
          jadeLight: '#528A82',
          ink: '#ECE6DA',
          muted: '#9D9589',
        },
        parchment: {
          bg: '#F6F1E7',
          surface: '#EFE8D8',
          card: '#FAF6ED',
          ink: '#211C17',
          muted: '#6B6054',
        },
      },
    },
  },
  plugins: [],
};
