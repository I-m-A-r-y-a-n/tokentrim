import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MODELS, PROVIDER_LABELS, getModel, type ProviderId } from "./models";

describe("model price catalogue", () => {
  it("covers at least six providers, each with a flagship and a small model", () => {
    const providers = Object.keys(PROVIDER_LABELS) as ProviderId[];
    expect(providers.length).toBeGreaterThanOrEqual(6);
    for (const p of providers) {
      const roles = new Set(MODELS.filter((m) => m.provider === p).map((m) => m.role));
      expect(roles.has("flagship"), `${p} needs a flagship`).toBe(true);
      expect(roles.has("small"), `${p} needs a small model`).toBe(true);
    }
  });

  it("has unique ids and a source URL and check date on every model", () => {
    const ids = MODELS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of MODELS) {
      expect(m.sourceUrl).toMatch(/^https:\/\//);
      expect(m.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("has sane prices: positive, output >= input, cache reads cheaper than input", () => {
    for (const m of MODELS) {
      expect(m.inputPerM, m.id).toBeGreaterThan(0);
      expect(m.outputPerM, m.id).toBeGreaterThanOrEqual(m.inputPerM);
      if (m.cache) {
        expect(m.cache.readPerM, m.id).toBeLessThan(m.inputPerM);
        expect(m.cache.writePerM, m.id).toBeGreaterThanOrEqual(m.inputPerM);
      }
      if (m.batchDiscount !== null) {
        expect(m.batchDiscount, m.id).toBeGreaterThan(0);
        expect(m.batchDiscount, m.id).toBeLessThan(1);
      }
    }
  });

  it("keeps PRICING_SOURCES.md in step with the catalogue's source URLs", () => {
    const doc = readFileSync("PRICING_SOURCES.md", "utf8");
    for (const url of new Set(MODELS.map((m) => m.sourceUrl))) {
      expect(doc, `missing ${url}`).toContain(url);
    }
    expect(getModel("anthropic-sonnet-5-5")?.inputPerM).toBe(2);
  });
});
