import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      fontFamily: {
        'orator': ['Orator_Std_Medium', 'serif'],
        'saira': ['Saira', 'sans-serif'],
      },
      fontSize: {
        'h2': '28pt',
        'base': '14px',
      },
      lineHeight: {
        'base': '1.428571429',
      },
      colors: {
        'dark-grey': '#313131',
        'light-grey': '#434343',
        'thd-blau': '#1a4273',
        'donau-blau': '#009fe3',
        'schema-bg': 'rgba(255, 255, 255, 0.9)',
        'schema-color': 'var(--dark-grey)',
      },
      spacing: {
        'lh': '1.4rem',
      },
    },
  },
  plugins: [],
}
export default config
