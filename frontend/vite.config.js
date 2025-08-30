import path from "path" // 👈 Tambahkan baris ini
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  resolve: { // 👈 Tambahkan blok 'resolve' ini
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})