import { requests, respondWith, reset } from "./stubFetch";
import { afterEach, beforeEach, test } from "node:test";
import assert from "node:assert";
import { defaultTestContext } from "graphai";
import exaAgentInfo from "../src/exa_agent";

const ENV_NAMES = ["EXA_API_KEY", "EXASEARCH_API_KEY", "EXA_BASE_URL"];
const savedEnv = ENV_NAMES.map((name) => ({ name, value: process.env[name] }));

const PAGE = { id: "1", title: "Tokyo", url: "https://example.com/tokyo" };

const search = (params: Record<string, unknown>, namedInputs: Record<string, unknown> = { query: "capital of Japan" }, config = {}) =>
  exaAgentInfo.agent({ ...defaultTestContext, params, namedInputs, config });

beforeEach(() => {
  reset();
  ENV_NAMES.forEach((name) => delete process.env[name]);
});

afterEach(() => {
  savedEnv.forEach(({ name, value }) => {
    if (value === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = value;
    }
  });
});

test("a search returns title, link and an empty snippet", async () => {
  respondWith({ results: [PAGE] });
  assert.deepStrictEqual(await search({ apiKey: "key" }), [{ title: "Tokyo", link: "https://example.com/tokyo", snippet: undefined }]);
  assert.strictEqual(requests.length, 1);
  assert.strictEqual(new URL(requests[0].url).pathname, "/search");
  assert.strictEqual(requests[0].body.query, "capital of Japan");
  assert.strictEqual(requests[0].body.contents, undefined);
});

test("a search for text returns it as the snippet", async () => {
  respondWith({ results: [{ ...PAGE, text: "The capital is Tokyo." }] });
  const result = await search({ apiKey: "key", search_args: { text: true, numResults: 3 } });
  assert.deepStrictEqual(result, [{ title: "Tokyo", link: "https://example.com/tokyo", snippet: "The capital is Tokyo." }]);
  assert.deepStrictEqual(requests[0].body.contents, { text: true });
  assert.strictEqual(requests[0].body.numResults, 3);
});

test("no results is an empty list", async () => {
  respondWith({ results: [] });
  assert.deepStrictEqual(await search({ apiKey: "key" }), []);
});

test("the inputs win over the parameters", async () => {
  respondWith({ results: [] });
  await search({ apiKey: "key", query: "from params" }, { query: "from inputs" });
  assert.strictEqual(requests[0].body.query, "from inputs");
});

const keyCases = [
  { name: "params before config", params: { apiKey: "params" }, config: { apiKey: "config" }, env: { EXASEARCH_API_KEY: "old" }, expected: "params" },
  { name: "config before the environment", params: {}, config: { apiKey: "config" }, env: { EXASEARCH_API_KEY: "old" }, expected: "config" },
  { name: "EXASEARCH_API_KEY before EXA_API_KEY", params: {}, config: {}, env: { EXASEARCH_API_KEY: "old", EXA_API_KEY: "new" }, expected: "old" },
  { name: "EXA_API_KEY", params: {}, config: {}, env: { EXA_API_KEY: "new" }, expected: "new" },
];

keyCases.forEach(({ name, params, config, env, expected }) => {
  test(`the key comes from ${name}`, async () => {
    Object.assign(process.env, env);
    respondWith({ results: [] });
    await search(params, { query: "x" }, config);
    assert.strictEqual(requests[0].apiKey, expected);
  });
});

test("without a key nothing is sent", async () => {
  await assert.rejects(search({}), /API key must be provided/);
  assert.strictEqual(requests.length, 0);
});

test("an error from the service is thrown", async () => {
  respondWith({ error: "bad key" }, 401);
  await assert.rejects(search({ apiKey: "key" }), /bad key/);
});

test("an error is returned when supressError is set", async () => {
  respondWith({ error: "bad key" }, 401);
  const result = await search({ apiKey: "key", supressError: true });
  assert.match(JSON.stringify(result), /"onError":\{"message":"[^"]*bad key/);
});
