import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        legacy: {
          'yellow-light':  '#FAFAD2', // fundo de linhas alternadas, header de tabela
          'yellow-dark':   '#EDE8AA', // hover, botão ativo
          'brown-header':  '#D2B48C', // cabeçalhos de seção
        },
      },
      fontFamily: {
        sans: ['Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
