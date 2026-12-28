type ExaRequest = { url: string; apiKey: string | null; body: Record<string, unknown> };

export const requests: ExaRequest[] = [];
const responses: Response[] = [];

export const respondWith = (body: unknown, status = 200): void => {
  responses.push(new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } }));
};

export const reset = (): void => {
  requests.length = 0;
  responses.length = 0;
};

// exa-js keeps the fetch it finds when it is loaded, so import this file before the agent.
globalThis.fetch = async (input, init) => {
  const response = responses.shift();
  if (response === undefined) {
    throw new Error("unexpected request");
  }
  requests.push({ url: String(input), apiKey: new Headers(init?.headers).get("x-api-key"), body: JSON.parse(String(init?.body)) });
  return response;
};
