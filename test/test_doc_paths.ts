import test from "node:test";
import assert from "node:assert";
import { toRepoRelative } from "../src/docPaths";

const repoRoot = "/home/runner/work/graphai-agents/graphai-agents";

test("every absolute path under the repository becomes relative", () => {
  const text = `{"a": "${repoRoot}/protocol/x"}\n{"b": "${repoRoot}/net/y"}`;
  assert.strictEqual(toRepoRelative(text, repoRoot), '{"a": "protocol/x"}\n{"b": "net/y"}');
});

test("text without the repository path is unchanged", () => {
  const text = "https://github.com/receptron/graphai-agents/tree/main/net and /home/runner/other";
  assert.strictEqual(toRepoRelative(text, repoRoot), text);
});

test("a sibling directory that shares the prefix is unchanged", () => {
  const text = `${repoRoot}-old/net`;
  assert.strictEqual(toRepoRelative(text, repoRoot), text);
});
