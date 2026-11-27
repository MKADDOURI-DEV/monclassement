/**
 * One-time recovery of the site's original photographs.
 *
 * The original pictures were hosted by the former hosting platform. Run this
 * once from a machine with normal internet access, BEFORE the first deploy:
 *
 *   npm run images:fetch
 *
 * It downloads each file, unchanged (same pixels, size and framing), into
 * public/images/. Commit those files, then this script can be deleted.
 * It never replaces an existing file and never substitutes another picture:
 * a failed download is reported so the original media can be supplied by hand.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";

const ORIGIN = "https://media.base44.com/images/public/6af5e8405883b031ab993d7c/";
const FILES = {
  "hero.jpg": "247412b70_generated_5c20c343.jpg",
  "dossier.png": "a651d221b_generated_951633d0.png",
  "reception.png": "6cfdb002d_generated_181df1e5.png",
  "room.jpg": "1c0030a35_generated_d55c73ae.jpg",
  "restaurant.png": "ade26a1c6_generated_a22794e9.png",
  "training.jpg": "fa5a46145_generated_7f928a0f.jpg",
  "detail.png": "c84a7b84e_generated_0f7d4c25.png",
};

const dir = join(process.cwd(), "public", "images");
await mkdir(dir, { recursive: true });
const failed = [];

for (const [local, remote] of Object.entries(FILES)) {
  const target = join(dir, local);
  try {
    await access(target);
    console.log(`= ${local} (already present, kept)`);
    continue;
  } catch {
    // Missing: download it.
  }
  try {
    const response = await fetch(ORIGIN + remote);
    const type = response.headers.get("content-type") || "";
    if (!response.ok || !type.startsWith("image/")) throw new Error(`HTTP ${response.status} ${type}`);
    await writeFile(target, Buffer.from(await response.arrayBuffer()));
    console.log(`+ ${local} <- ${remote}`);
  } catch (error) {
    failed.push(`${local} (${remote}): ${error.message}`);
  }
}

if (failed.length) {
  console.error("\nCould not download:\n- " + failed.join("\n- "));
  console.error("Supply these original files by hand in public/images/.");
  process.exit(1);
}
console.log("\nAll original images are in public/images/.");
