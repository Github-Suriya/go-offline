import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts"
    },
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    clean: true,
    minify: false,
    target: "es2020",
    external: ["react"]
  },
  {
    entry: {
      cli: "cli/index.ts"
    },
    format: ["esm"],
    dts: false,
    sourcemap: true,
    clean: false,
    minify: false,
    target: "node18",
    banner: {
      js: "#!/usr/bin/env node"
    },
    platform: "node",
    splitting: false
  }
]);
