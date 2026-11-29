import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(root, "media-src");
const files = readdirSync(srcDir).filter((name) => name.endsWith(".b64"));

for (const name of files) {
  const rel = name.slice(0, -4).replaceAll("__", "/");
  const dest = join(root, rel);
  mkdirSync(dirname(dest), { recursive: true });
  const packed = readFileSync(join(srcDir, name), "utf8").replace(/\s/g, "");
  writeFileSync(dest, Buffer.from(packed, "base64"));
  console.log(rel);
}
