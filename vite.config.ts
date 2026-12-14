import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Caminhos relativos: o build funciona tanto na raiz de um domínio quanto em
  // subpasta (ex.: GitHub Pages em usuario.github.io/nome-do-repo/).
  base: "./",
  plugins: [react()],
  build: {
    // Duas páginas: o portfólio (cena 3D) e a página Serviços (texto + céu de estrelas).
    rollupOptions: {
      input: {
        main: "index.html",
        servicos: "servicos/index.html",
      },
    },
  },
});
