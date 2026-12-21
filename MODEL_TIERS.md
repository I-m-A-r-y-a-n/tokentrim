# Model Tiers

How TokenTrim decides which models "meet" a user's quality requirement. Tiers are **conservative on purpose**: if the evidence is thin, a model is placed lower, so the tool under-promises savings instead of recommending a model that will disappoint.

Evidence checked 2026-12-21. Where a placement rests on judgment rather than a published number, the **Basis** column says so.

## Tier definitions

| Tier | Name | Meaning |
|---|---|---|
| T1 | Frontier | Best available general quality. What "must stay frontier" means. |
| T2 | Strong | Close to frontier on most work; reliable on multi-step and coding tasks. |
| T3 | Capable | Solid on well-specified tasks; noticeably weaker on hard reasoning and long multi-step work. |
| T4 | Lightweight | Fast and cheap; fine for narrow, checkable, high-volume work. |

## Model placements

The main evidence is the Artificial Analysis Intelligence Index (https://artificialanalysis.ai/leaderboards/models), read on 2026-12-21. Caveats: the page shows no index version or date, scores are listed at each model's top ("Max"/"High") reasoning setting, and reasoning settings cost more output tokens than the prices in PRICING_SOURCES.md imply. Vendor guidance comes from Anthropic's model-selection page (https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence).

| Model | Tier | AA index | Basis |
|---|---|---|---|
| Claude Fable 5.2 | T1 | 62 | Measured (AA leaderboard). Anthropic positions it for "demanding reasoning and long-horizon agentic work". |
| GPT-6.3 Astra | T1 | 61 | Measured (AA leaderboard). |
| Claude Opus 5.5 | T2 | 55 | Measured. Anthropic positions it for long-running agentic coding and knowledge work. |
| GPT-6.2 Sol | T2 | 54 | Measured. |
| Claude Sonnet 5.5 | T2 | 52 | Measured. Anthropic describes it as its best combination of speed and intelligence. |
| Gemini 3.1 Pro Preview | T2 | not confirmed | **Judgment.** Google's flagship, priced like the T2 models, but I could not read a clear index score for it (one AA page showed an unlabeled 13.83; another comparison page gave no index score). Placed in T2 as a cautious middle ground. |
| GPT-6.1 Terra | T3 | 47 | Measured. |
| Kimi K3 (Together AI) | T3 | 43 (proxy) | **Judgment.** The only listed score is for "Kimi K3.1 Pro", a different name. Used as a proxy. |
| Gemini 3.5 Flash | T3 | not confirmed | **Judgment.** No score found for this exact model. Placed by its price and role as Google's mid-tier. |
| DeepSeek V4 Pro | T3 | no score | **Judgment.** Listed on the AA page with no score. Placed by role and price (flagship of a provider whose cheaper Flash model scores 38). |
| DeepSeek V4.1 Flash / V4.1 Flash 1214 (Together) | T4 | 38 | Measured. |
| Claude Haiku 5.5 | T4 | 34 | Measured. Anthropic recommends trying it first for "classification, extraction, and routing" and reports 85% on GPQA Diamond vs 91% for Sonnet 5.5 and Opus 5.5. |
| Gemini 3 Flash Preview | T4 | not confirmed | **Judgment.** No score found. |
| Gemini 3.1 Flash-Lite | T4 | not confirmed | **Judgment.** No score found for this exact model. (A newer sibling, Gemini 3.5 Flash-Lite, scores 12 on index v5.0.1, which suggests Flash-Lite models sit at the bottom.) |
| Mistral Large 4 | T4 | 24 | Measured at its "High" setting. Its low score is why it is not placed above T4 despite being Mistral's flagship. |
| GPT-6 Luna | T4 | 24 | Measured. |
| Mistral Small 4 | T4 | no score | **Judgment.** The non-reasoning variant has no score. |
| Ministral 3 (3B) | T4 | no score | **Judgment.** Not on the page. Smallest model in the catalogue. |
| Qwen3.5 9B (Together AI) | T4 | no score | **Judgment.** The non-reasoning variant has no score. |

Scores from different index versions are not compared with each other. The Flash-Lite figure above comes from index v5.0.1 and is used only as a directional hint, not as a placement.

## Minimum tier by task type and quality requirement

A model "meets" a requirement when its tier is at or above the minimum shown. "Must stay frontier" always means T1.

| Task type | "Must stay frontier" | "Good enough is fine" | "Cheapest that works" | Basis |
|---|---|---|---|---|
| Classification / extraction | T1 | T4 | T4 | Anthropic's guidance names classification and extraction as the work to try its smallest model on first. These tasks have checkable outputs. |
| Summarisation | T1 | T3 | T4 | **Judgment.** No published summarisation benchmark was found for these models. T4 allowed only on "cheapest that works", where the user has accepted lower fidelity. |
| Chat | T1 | T3 | T4 | **Judgment.** Quality of tone and nuance is subjective; T3 is the floor for "good enough". |
| RAG / Q&A | T1 | T3 | T3 | **Judgment.** Faithfulness to retrieved context drops sharply on small models; I did not allow T4 even on "cheapest". |
| Code generation | T1 | T2 | T3 | Anthropic's page reports coding results only for its own models (SWE-bench Pro), which supports putting Sonnet and Opus (T2) above Haiku (T4). The T3 floor on "cheapest" is **judgment**. |
| Agentic / multi-step | T1 | T2 | T2 | Anthropic positions its Opus and Fable models for long-running agentic work; errors compound over many steps, so T3 and below are not recommended. The floor is **judgment**. |

## Where I used judgment (and what would change it)

1. **Gemini and several smaller models have no confirmed score**, so their tiers come from price and the vendor's own positioning. If a published score contradicts a placement, the placement moves, and the tests that pin tiers will need updating.
2. **Reasoning settings.** AA scores are at high-reasoning settings. A cheaper model at low reasoning may score lower than listed; the engine does not model reasoning effort.
3. **No task-specific benchmarks for summarisation, chat, or RAG.** The general index is a proxy. The thresholds above for those tasks are judgment, flagged as such on the results page.
4. **Tiers describe average capability, not fit for one team's data.** The results page tells users to run their own evals before switching.
5. **Quality-tier evidence is time-sensitive.** Benchmarks and models change monthly; every placement above carries the 2026-12-21 check date.
