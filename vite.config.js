import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Components in this project use the .js extension but contain JSX.
// Vite's esbuild transform excludes .js files by default (it assumes
// JSX only lives in .jsx/.tsx), so both `include` and `exclude` need to
// be overridden here for source files, and the dep pre-bundler needs
// the same hint for any .js it optimizes.
export default defineConfig({
  plugins: [react()],
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.js$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { ".js": "jsx" },
    },
  },
});
