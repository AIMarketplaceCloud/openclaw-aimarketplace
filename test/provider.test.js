import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import entry from "../dist/index.js";
import { MODELS } from "../dist/models.js";

const manifest = JSON.parse(readFileSync(new URL("../openclaw.plugin.json", import.meta.url), "utf8"));

function provider() {
  const found = [];
  const api = new Proxy({}, {
    get: (_, key) => (key === "registerProvider" ? (item) => found.push(item) : () => undefined),
  });
  entry.register(api);
  expect(found).toHaveLength(1);
  return found[0];
}

describe("AI Marketplace provider", () => {
  it("matches the manifest", () => {
    expect(entry.id).toBe(manifest.id);
    expect(provider().id).toBe(manifest.providers[0]);
    expect(provider().auth[0].id).toBe(manifest.providerAuthChoices[0].method);
  });

  it("builds the catalog only with a key", async () => {
    const run = (apiKey) =>
      provider().catalog.run({
        config: {},
        env: {},
        resolveProviderApiKey: () => ({ apiKey }),
        resolveProviderAuth: () => ({ apiKey }),
      });
    expect(await run(undefined)).toBeNull();
  });

  it("publishes our endpoint and every model offline", async () => {
    const result = await provider().staticCatalog.run({ config: {}, env: {}, resolveProviderApiKey: () => ({}) });
    expect(result.provider.baseUrl).toBe("https://app.aimarketplace.cloud/v1");
    expect(result.provider.models.map((model) => model.id)).toEqual(MODELS.map((model) => model.id));
  });

  it("keeps the Responses-only model out", () => {
    expect(MODELS.map((model) => model.id)).not.toContain("muse-ember-1.1");
  });
});
