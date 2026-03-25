import { access } from "node:fs/promises";

const requiredFiles = [
  "dist/index.js",
  "dist/index.cjs",
  "dist/index.d.ts",
  "dist/cli.js"
];

await Promise.all(
  requiredFiles.map(async (file) => {
    await access(new URL(`../${file}`, import.meta.url));
  })
);

console.log("Package verification passed.");
