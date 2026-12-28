import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { toRepoRelative } from "./docPaths";

const repoRoot = path.resolve(__dirname, "..");

const listMarkdownFiles = (): string[] =>
  execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "*.md"], { cwd: repoRoot, encoding: "utf8" })
    .split("\n")
    .filter((file) => file !== "" && existsSync(path.join(repoRoot, file)));

const normalizeFile = (file: string): void => {
  const filePath = path.join(repoRoot, file);
  const text = readFileSync(filePath, "utf8");
  const normalized = toRepoRelative(text, repoRoot);
  if (normalized !== text) {
    writeFileSync(filePath, normalized);
  }
};

listMarkdownFiles().forEach(normalizeFile);
