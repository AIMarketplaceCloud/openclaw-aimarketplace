import { defineSingleProviderPluginEntry } from "openclaw/plugin-sdk/provider-entry";
import { MODELS } from "./models.js";

const PROVIDER_ID = "aimarketplace";
const BASE_URL = "https://app.aimarketplace.cloud/v1";

const buildProvider = () => ({
  api: "openai-completions",
  baseUrl: BASE_URL,
  models: structuredClone(MODELS),
});

export default defineSingleProviderPluginEntry({
  id: PROVIDER_ID,
  name: "AI Marketplace",
  description: "AI Marketplace model provider",
  provider: {
    label: "AI Marketplace",
    docsPath: "/plugins/aimarketplace",
    auth: [
      {
        methodId: "api-key",
        label: "AI Marketplace API key",
        hint: "One key for ordinary and abliterated open-weights models",
        optionKey: "aimarketplaceApiKey",
        flagName: "--aimarketplace-api-key",
        envVar: "AIMARKETPLACE_API_KEY",
        promptMessage: "Enter your AI Marketplace API key",
        defaultModel: `${PROVIDER_ID}/deepseek-v4.1-flash`,
      },
    ],
    catalog: {
      buildProvider,
      buildStaticProvider: buildProvider,
      liveModelDiscovery: {
        // The live list has IDs only. Without limits, prices or the supported API we cannot
        // build a valid request, so unknown IDs wait for a plugin update.
        acceptUnknownModel: () => false,
      },
    },
  },
});
