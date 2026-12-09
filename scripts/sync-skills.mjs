import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, ".agents", "skills");
const targets = [".claude/skills", ".github/skills"];

await mkdir(source, { recursive: true });
const entries = (await readdir(source, { withFileTypes: true })).filter((entry) => entry.isDirectory());

for (const targetName of targets) {
  const target = path.join(root, targetName);
  await mkdir(target, { recursive: true });
  for (const entry of entries) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    await rm(to, { recursive: true, force: true });
    await cp(from, to, { recursive: true });
    console.log(`Synced ${entry.name} → ${targetName}`);
  }
}
console.log(`Synced ${entries.length} skill(s) to ${targets.length} agent location(s).`);
