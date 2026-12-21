# Pricing Sources

Every price in the cost engine (`src/data/models.ts`) comes from this file. All prices are USD per 1M tokens, paid API tier, standard (non-priority, non-fast) rates, **checked 2026-12-21**. The numbers in `models.ts` must match this file; a test checks that every model has a source URL and sane values.

## Anthropic
Official page: https://platform.claude.com/docs/en/about-claude/pricing
- Claude Fable 5.2 (flagship): input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-21
- Claude Opus 5.5: input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-21
- Claude Sonnet 5.5 (mid): input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-21
- Claude Haiku 5.5 (smallest): input $0.10 / output $0.50 per 1M tokens for prompts up to 100,000 tokens (input $0.50 / output $2.50 above that) — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-21
- Prompt caching (5-minute write / read): Fable 5.2 write $10 / read $0.20; Opus 5.5 write $5 / read $0.20; Sonnet 5.5 write $2.50 / read $0.10; Haiku 5.5 write $0.125 / read $0.01 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-21
- Batch API: 50% off input and output — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-21

## OpenAI
Official page: https://developers.openai.com/api/docs/pricing
- gpt-6.3-astra (flagship): input $8 / output $40 per 1M tokens (short context, up to 272K input tokens) — https://developers.openai.com/api/docs/pricing — checked 2026-12-21
- gpt-6.2-sol (mid): input $2 / output $10 — https://developers.openai.com/api/docs/pricing — checked 2026-12-21
- gpt-6.1-terra (mid, cheaper): input $1 / output $5 — https://developers.openai.com/api/docs/pricing — checked 2026-12-21
- gpt-6-luna (smallest): input $0.10 / output $0.50 — https://developers.openai.com/api/docs/pricing — checked 2026-12-21
- Prompt caching: cached input $0.40 (astra), $0.10 (sol), $0.05 (terra), $0.01 (luna) per 1M tokens; no separate cache-write charge is listed on the pricing page — https://developers.openai.com/api/docs/pricing — checked 2026-12-21
- Batch API: half the standard rate (e.g. terra $0.50 in / $2.50 out; luna $0.05 in / $0.25 out) — https://developers.openai.com/api/docs/pricing — checked 2026-12-21

## Google (Gemini)
Official page: https://ai.google.dev/gemini-api/docs/pricing
- Gemini 3.1 Pro Preview (flagship): input $2 / output $12 for prompts up to 200K tokens ($4 / $18 above) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-21
- Gemini 3.5 Flash (mid): input $1.50 / output $9 — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-21
- Gemini 3 Flash Preview (mid, cheaper): input $0.50 / output $3 (text) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-21
- Gemini 3.1 Flash-Lite (smallest): input $0.25 / output $1.50 (text) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-21
- Context caching: read $0.20 (3.1 Pro), $0.15 (3.5 Flash), $0.05 (3 Flash), $0.025 (3.1 Flash-Lite) per 1M tokens; storage $4.50 per 1M tokens per hour (Pro) and $1.00 per 1M tokens per hour (Flash models) — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-21
- Batch API: half the standard rate — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-21

## Mistral
Official page: https://docs.mistral.ai/inference/pricing
- Mistral Large 4 (flagship): input $0.70 / output $2.10 per 1M tokens — https://docs.mistral.ai/inference/pricing — checked 2026-12-21
- Mistral Small 4 (mid): input $0.15 / output $0.60 — https://docs.mistral.ai/inference/pricing — checked 2026-12-21
- Ministral 3 (3B) (smallest): input $0.10 / output $0.10 — https://docs.mistral.ai/inference/pricing — checked 2026-12-21
- Prompt caching: cached input $0.07 per 1M tokens for Mistral Large 4; no cached-input price is listed for Mistral Small 4 or Ministral 3 — https://docs.mistral.ai/inference/pricing — checked 2026-12-21
- Batch API: no batch discount is listed on the pricing page, so the engine assumes none — https://docs.mistral.ai/inference/pricing — checked 2026-12-21
- Not included: Mistral 5 Nano and Mistral 5 Flash, which were still in public preview as of this check (https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview).

## DeepSeek
Official page: https://api-docs.deepseek.com/quick_start/pricing
DeepSeek publishes peak and off-peak prices (off-peak is half). The engine uses the **peak** price as the conservative list price.
- deepseek-v4-pro (flagship): input (cache miss) $1.32 / output $3.96 per 1M tokens at peak — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-21
- deepseek-flash, DeepSeek-V4.1-Flash (mid and smallest; DeepSeek lists only two models): input (cache miss) $0.30 / output $1.20 at peak — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-21
- Prompt caching: cache hit $0.044 (v4-pro) and $0.006 (flash) per 1M tokens at peak; a cache miss is billed at the normal input price — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-21
- Batch API: none listed, so the engine assumes none.

## Open-weight models on a hosted provider (Together AI)
Official page: https://docs.together.ai/docs/serverless/models
- Kimi K3 (flagship open-weight): input $3.00 / output $15.00 per 1M tokens — https://docs.together.ai/docs/serverless/models — checked 2026-12-21
- DeepSeek V4.1 Flash 1214 (mid): input $0.24 / output $0.96 — https://docs.together.ai/docs/serverless/models — checked 2026-12-21
- Qwen3.5 9B (smallest): input $0.17 / output $0.25 — https://docs.together.ai/docs/serverless/models — checked 2026-12-21
- Prompt caching: cached input $0.30 (Kimi K3) and $0.0048 (DeepSeek V4.1 Flash 1214) per 1M tokens; none listed for Qwen3.5 9B — https://docs.together.ai/docs/serverless/models — checked 2026-12-21
- Batch API: Together's pricing overview says batch is 50% off only for a list of "discounted models" (https://docs.together.ai/docs/inference/pricing). I could not confirm that these three are on that list, so the engine assumes no batch discount for them.

## Known gaps and how they are handled
- **Why not Llama on Groq or Together:** Groq's model page lists its Llama 3.3 70B and Llama 3.1 8B prices as "ContactSales" (https://console.groq.com/docs/models), and Together's serverless catalog lists no Llama models. I used the open-weight models Together actually prices instead.
- **OpenAI long context:** OpenAI charges higher rates above 272K input tokens. The engine models only the short-context rate.
- **Anthropic tokenizer:** Claude models from 4.7 onward produce about 30% more tokens for the same text than earlier models (stated on Anthropic's pricing page). The engine takes token counts as the user enters them and does not adjust for tokenizer differences; this is stated as an assumption on the results page.
- **Verification:** the Anthropic page was read directly. The other pages were read through a page-summarising tool, so spot-check OpenAI's numbers in a browser before submission. OpenAI's page labels some tables ambiguously; the batch rates above are exactly half of standard for every model, which is how I matched them.
- **Prices change.** Each line carries its check date. A future price-alert job would re-run this check.
