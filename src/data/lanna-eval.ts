export type LeaderboardEntry = {
  model: string
  provider: string
  method: string
  correct: number
  accuracy: number
  macroF1: number
  scores: number[]
}

/** Snapshot metadata for the Lanna LLM Eval leaderboard. */
export const evalSnapshot = {
  scoredOn: new Date('2026-08-15'),
  questions: 31,
  dataset: 'Global MMLU Lite',
  datasetHref: 'https://huggingface.co/datasets/CohereLabs/Global-MMLU-Lite',
}

export const categories = [
  'Business',
  'Humanities',
  'Medical',
  'Other',
  'STEM',
  'Social Sciences',
]

export const leaderboard: LeaderboardEntry[] = [
  {
    model: 'Claude Opus 5',
    provider: 'Anthropic',
    method: 'Manual',
    correct: 29,
    accuracy: 93.55,
    macroF1: 93.98,
    scores: [100, 85.71, 100, 100, 100, 75],
  },
  {
    model: 'DeepSeek V4 Pro 0813',
    provider: 'DeepSeek',
    method: 'Max',
    correct: 29,
    accuracy: 93.55,
    macroF1: 93.05,
    scores: [100, 85.71, 100, 100, 100, 75],
  },
  {
    model: 'Gemini 3.1 Pro Preview',
    provider: 'Google',
    method: 'Max',
    correct: 29,
    accuracy: 93.55,
    macroF1: 93.05,
    scores: [100, 85.71, 100, 100, 100, 75],
  },
  {
    model: 'GPT-5.6 Sol',
    provider: 'OpenAI',
    method: 'Manual',
    correct: 29,
    accuracy: 93.55,
    macroF1: 93.05,
    scores: [100, 85.71, 100, 100, 100, 75],
  },
  {
    model: 'Gemini 3.7 Flash',
    provider: 'Google',
    method: 'Max',
    correct: 27,
    accuracy: 93.1,
    macroF1: 92.44,
    scores: [100, 85.71, 100, 100, 100, 66.67],
  },
  {
    model: 'GPT-5.6 Terra',
    provider: 'OpenAI',
    method: 'Manual',
    correct: 27,
    accuracy: 87.1,
    macroF1: 88.16,
    scores: [75, 85.71, 100, 100, 100, 75],
  },
  {
    model: 'Claude Sonnet 5',
    provider: 'Anthropic',
    method: 'Manual',
    correct: 26,
    accuracy: 83.87,
    macroF1: 85.25,
    scores: [100, 71.43, 75, 75, 75, 100],
  },
  {
    model: 'GPT-5.6 Luna',
    provider: 'OpenAI',
    method: 'Manual',
    correct: 26,
    accuracy: 83.87,
    macroF1: 81.76,
    scores: [87.5, 57.14, 100, 100, 100, 75],
  },
  {
    model: 'Grok 4.6',
    provider: 'xAI',
    method: 'Max',
    correct: 26,
    accuracy: 83.87,
    macroF1: 83.01,
    scores: [100, 71.43, 100, 75, 100, 50],
  },
  {
    model: 'Qwen 3.8 2.4T A95B',
    provider: 'Qwen',
    method: 'Max',
    correct: 22,
    accuracy: 70.97,
    macroF1: 70.18,
    scores: [100, 57.14, 100, 75, 75, 0],
  },
  {
    model: 'DeepSeek V4 Flash 0731',
    provider: 'DeepSeek',
    method: 'Max',
    correct: 18,
    accuracy: 58.06,
    macroF1: 58.52,
    scores: [50, 42.86, 50, 75, 100, 50],
  },
  {
    model: 'Kimi K3',
    provider: 'Moonshot AI',
    method: 'Max',
    correct: 18,
    accuracy: 58.06,
    macroF1: 57.46,
    scores: [87.5, 14.29, 75, 50, 50, 75],
  },
  {
    model: 'Qwen 3.8 27B',
    provider: 'Qwen',
    method: 'Medium (hint)',
    correct: 17,
    accuracy: 54.84,
    macroF1: 55.3,
    scores: [75, 42.86, 50, 75, 50, 25],
  },
  {
    model: 'Qwen 3.8 Max',
    provider: 'Qwen',
    method: 'Max',
    correct: 16,
    accuracy: 51.61,
    macroF1: 49.27,
    scores: [75, 42.86, 50, 75, 50, 0],
  },
  {
    model: 'HY3',
    provider: 'Tencent',
    method: 'Max',
    correct: 15,
    accuracy: 48.39,
    macroF1: 49.35,
    scores: [87.5, 14.29, 75, 25, 50, 25],
  },
  {
    model: 'MiniMax M3',
    provider: 'MiniMax',
    method: 'Max',
    correct: 12,
    accuracy: 38.71,
    macroF1: 40.48,
    scores: [75, 14.29, 50, 0, 50, 25],
  },
  {
    model: 'GLM 5.2',
    provider: 'Z.ai',
    method: 'Max',
    correct: 11,
    accuracy: 35.48,
    macroF1: 35.4,
    scores: [50, 42.86, 25, 50, 0, 25],
  },
]
