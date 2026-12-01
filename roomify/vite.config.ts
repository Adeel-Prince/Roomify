import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      checks: {
        commonJsVariableInEsm: false,
        bundlerTimings: false,
      },
      output: {
        codeSplitting: {
          groups: [
            {
              name: "puter-vendor",
              test: /node_modules[\\/]@heyputer/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
});
