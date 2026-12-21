import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' deixa todos os caminhos relativos: o mesmo build funciona em
// cin.ufpe.br/~mghs/ e em mghsgab.github.io/atividade-react/.
export default defineConfig({
  plugins: [react()],
  base: './',
})
