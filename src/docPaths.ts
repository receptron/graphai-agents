export const toRepoRelative = (text: string, repoRoot: string): string => text.replaceAll(`${repoRoot}/`, "");
