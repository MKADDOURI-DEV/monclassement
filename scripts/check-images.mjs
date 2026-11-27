/**
 * Pre-build check: every picture referenced in src/content/images.js must
 * exist in public/images/. On Vercel (VERCEL=1) or with STRICT_IMAGES=1 a
 * missing file stops the build, so production never ships broken images.
 * Locally it only warns.
 */
import { readFile, access } from "node:fs/promises";
import { join } from "node:path";

const source = await readFile(join(process.cwd(), "src/content/images.js"), "utf8");
const paths = [...new Set([...source.matchAll(/"(\/images\/[^"]+)"/g)].map((m) => m[1]))];
const missing = [];
for (const path of paths) {
  try {
    await access(join(process.cwd(), "public", path));
  } catch {
    missing.push(`public${path}`);
  }
}

if (missing.length) {
  const strict = process.env.VERCEL === "1" || process.env.STRICT_IMAGES === "1";
  const message = `Missing site images (run "npm run images:fetch" or add the original files):\n- ${missing.join("\n- ")}`;
  if (strict) {
    console.error(`\n[check-images] ${message}\n`);
    process.exit(1);
  }
  console.warn(`\n[check-images] WARNING. ${message}\n`);
} else {
  console.log(`[check-images] ${paths.length} images present.`);
}
