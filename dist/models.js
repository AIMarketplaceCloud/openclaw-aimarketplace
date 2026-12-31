// Prices: USD per 1M tokens, from https://app.aimarketplace.cloud/api/pricing, 2026-12-31.
export const MODELS = [
  {
    "id": "deepseek-v4.1-flash",
    "name": "DeepSeek V4.1 Flash",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.11,
      "output": 0.42,
      "cacheRead": 0.016,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "none",
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "glm-5.3-flash",
    "name": "GLM 5.3 Flash",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.12,
      "output": 0.5,
      "cacheRead": 0.049,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "kimi-k3.1-pro",
    "name": "Kimi K3.1 Pro",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.65,
      "output": 3.95,
      "cacheRead": 0.16,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "qwen3.8-27b",
    "name": "Qwen3.8 27B",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.2,
      "output": 1.8,
      "cacheRead": 0.03,
      "cacheWrite": 0
    },
    "contextWindow": 262144,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "medium",
        "xhigh"
      ]
    }
  },
  {
    "id": "minimax-m4",
    "name": "MiniMax M4",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.79,
      "output": 3.05,
      "cacheRead": 0.049,
      "cacheWrite": 0
    },
    "contextWindow": 1000000,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ]
    }
  },
  {
    "id": "ergo-1.0",
    "name": "Ergo 1.0",
    "reasoning": false,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.89,
      "output": 2.0,
      "cacheRead": 0.029,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true
    }
  },
  {
    "id": "deepseek-v4.1-flash-abliterated",
    "name": "DeepSeek V4.1 Flash Abliterated",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.37,
      "output": 1.45,
      "cacheRead": 0.025,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "none",
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "glm-5.3-abliterated",
    "name": "GLM 5.3 Abliterated",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.92,
      "output": 2.6,
      "cacheRead": 0.233,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "glm-5.3-flash-abliterated",
    "name": "GLM 5.3 Flash Abliterated",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.39,
      "output": 1.55,
      "cacheRead": 0.13,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "kimi-k3.1-pro-abliterated",
    "name": "Kimi K3.1 Pro Abliterated",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 2.75,
      "output": 5.5,
      "cacheRead": 0.27,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "low",
        "high",
        "max"
      ]
    }
  },
  {
    "id": "qwen4-35b-abliterated",
    "name": "Qwen4 35B Abliterated",
    "reasoning": true,
    "input": [
      "text"
    ],
    "cost": {
      "input": 0.39,
      "output": 2.35,
      "cacheRead": 0.012,
      "cacheWrite": 0
    },
    "contextWindow": 1048576,
    "maxTokens": 128000,
    "compat": {
      "supportsTools": true,
      "supportedReasoningEfforts": [
        "none",
        "low",
        "high",
        "xhigh"
      ]
    }
  }
];
