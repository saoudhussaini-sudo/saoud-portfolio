import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// Relative paths work under a project subdirectory as well as a custom domain.
export default defineConfig({ plugins: [react()], base: "./" })
