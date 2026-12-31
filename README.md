# AI Marketplace provider for OpenClaw

AI Marketplace is an OpenAI-compatible API to open-weights models, both ordinary and abliterated (fewer refusals), with one key. It is a reseller: requests are served by upstream inference providers, named on the [privacy page](https://app.aimarketplace.cloud/marketplace/en/privacy.html). Published by AI Marketplace itself (SAVA RESIDENCE DOO BEOGRAD).

## Install

```bash
openclaw plugins install clawhub:@aimarketplace/openclaw-provider
openclaw onboard --auth-choice aimarketplace-api-key
```

Create a key as described in the [quickstart](https://app.aimarketplace.cloud/marketplace/en/docs.html), or set `AIMARKETPLACE_API_KEY`. Models are used as `aimarketplace/<model>`, for example `aimarketplace/deepseek-v4.1-flash`.

## Models

| Model | ID |
| --- | --- |
| DeepSeek V4.1 Flash | `deepseek-v4.1-flash` |
| GLM 5.3 Flash | `glm-5.3-flash` |
| Kimi K3.1 Pro | `kimi-k3.1-pro` |
| Qwen3.8 27B | `qwen3.8-27b` |
| MiniMax M4 | `minimax-m4` |
| Ergo 1.0 | `ergo-1.0` |
| DeepSeek V4.1 Flash Abliterated | `deepseek-v4.1-flash-abliterated` |
| GLM 5.3 Abliterated | `glm-5.3-abliterated` |
| GLM 5.3 Flash Abliterated | `glm-5.3-flash-abliterated` |
| Kimi K3.1 Pro Abliterated | `kimi-k3.1-pro-abliterated` |
| Qwen4 35B Abliterated | `qwen4-35b-abliterated` |

Prices inside the plugin are for the cost display only and can lag behind. Current prices: [Models and prices](https://app.aimarketplace.cloud/marketplace/en/models.html). Abliterated models refuse less. The [terms](https://app.aimarketplace.cloud/marketplace/en/terms.html) and the law still apply.

## What the plugin does

- Registers one model provider. No tools, hooks, background processes, shell commands or file access.
- Prompts and tool data go to `https://app.aimarketplace.cloud/v1` with your key.
- It asks `GET https://app.aimarketplace.cloud/v1/models` which models are available, with the same key.
- No telemetry.

Models are declared as text only: image input through this API has not been tested with OpenClaw yet.

## Support

support@aimarketplace.cloud
