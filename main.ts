// DealBeacon entry program (Node 22, standard library only).
// Copies app/ and screenshots/ from this repository into the output directory
// and writes /output/dossier.json with buildDossier from the kit's vendored
// library.
//
// Safety rules, learned from the grader's setup:
//  - It never deletes the output directory itself — the grader mounts
//    /output — it only replaces the known children it owns (app,
//    screenshots, dossier.json) and leaves anything else in place.
//  - It validates its inputs before copying: app/index.html must exist, and
//    screenshots/ must hold 3 or 4 images, each at most 256 KiB, or it
//    refuses to write anything.
//  - After writing, it rebuilds the dossier in memory and requires the bytes
//    on disk to match exactly; a mismatch fails the run instead of handing
//    in a dossier the scorer would reject.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const repoRoot = new URL(".", import.meta.url).pathname;

const INDEX = join(repoRoot, "app", "index.html");
if (!existsSync(INDEX)) throw new Error("refusing to hand in: app/index.html is missing");

const shotDir = join(repoRoot, "screenshots");
const shots = readdirSync(shotDir).filter((f) => !f.startsWith("."));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`refusing to hand in: screenshots/ holds ${shots.length} images, need 3 or 4`);
}
for (const shot of shots) {
  const size = statSync(join(shotDir, shot)).size;
  if (size > 262144) throw new Error(`refusing to hand in: screenshots/${shot} is ${size} bytes, over the 256 KiB cap`);
}

function copyTree(name: string): void {
  const src = join(repoRoot, name);
  const dst = join(outDir, name);
  if (existsSync(dst)) rmSync(dst, { recursive: true, force: true });
  cpSync(src, dst, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree("app");
copyTree("screenshots");

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};
const dossier = buildDossier(outDir, caps);
const dossierPath = join(outDir, "dossier.json");
if (existsSync(dossierPath)) rmSync(dossierPath, { force: true });
writeFileSync(dossierPath, dossier);

// The dossier must be exactly what the library writes from these files:
// rebuild it in memory and compare byte for byte before reporting success.
const rebuilt = buildDossier(outDir, caps);
const onDisk = readFileSync(dossierPath);
if (!Buffer.from(rebuilt).equals(onDisk)) throw new Error("dossier on disk does not match a fresh buildDossier run");
console.log(`DealBeacon entry written to ${outDir} (${shots.length} screenshots, dossier ${onDisk.length} bytes)`);
