import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcCss = resolve(__dirname, "../src/tokens.css");
const distDir = resolve(__dirname, "../dist");
const distCss = resolve(distDir, "tokens.css");

mkdirSync(distDir, { recursive: true });
copyFileSync(srcCss, distCss);
