import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const skillsRoot = path.join(root, ".agents", "skills");
const dirs = (await readdir(skillsRoot, { withFileTypes: true })).filter((entry) => entry.isDirectory());
const errors = [];

for (const dir of dirs) {
  const skillPath = path.join(skillsRoot, dir.name, "SKILL.md");
  let content;
  try {
    content = await readFile(skillPath, "utf8");
  } catch {
    errors.push(`${dir.name}: missing SKILL.md`);
    continue;
  }

  const frontmatter = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n/);
  if (!frontmatter) {
    errors.push(`${dir.name}: missing YAML frontmatter`);
    continue;
  }
  const name = frontmatter[1].match(/^name:\s*([a-z0-9-]+)\s*$/m)?.[1];
  const description = frontmatter[1].match(/^description:\s*(.+)$/m)?.[1]?.trim();
  if (!name) errors.push(`${dir.name}: invalid or missing name`);
  if (name && name !== dir.name) errors.push(`${dir.name}: name must match directory`);
  if (!description || description.length > 1024) errors.push(`${dir.name}: description missing or over 1024 characters`);
  if (name && name.length > 64) errors.push(`${dir.name}: name exceeds 64 characters`);
}

if (errors.length) {
  console.error(errors.map((error) => `✗ ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`✓ Validated ${dirs.length} skill(s).`);
}
