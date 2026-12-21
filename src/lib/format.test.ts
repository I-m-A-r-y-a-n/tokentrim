import { describe, expect, it } from "vitest";
import { formatCount, formatUsd, formatUsdPrecise } from "./format";

describe("format helpers", () => {
  it("formats headline dollars without cents", () => {
    expect(formatUsd(12400.4)).toBe("$12,400");
  });

  it("formats small amounts with cents", () => {
    expect(formatUsdPrecise(4.2)).toBe("$4.20");
  });

  it("compacts request counts", () => {
    expect(formatCount(950)).toBe("950");
    expect(formatCount(40_000)).toBe("40K");
    expect(formatCount(2_500_000)).toBe("2.5M");
  });
});
