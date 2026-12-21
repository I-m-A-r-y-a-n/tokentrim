const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const usdPrecise = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Whole-dollar format for headline numbers, e.g. $12,400. */
export function formatUsd(amount: number): string {
  return usd.format(Math.round(amount));
}

/** Cent-precision format for small per-line numbers, e.g. $4.20. */
export function formatUsdPrecise(amount: number): string {
  return usdPrecise.format(amount);
}

/** Compact count format, e.g. 40,000 -> "40K", 2,500,000 -> "2.5M". */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${trim(n / 1_000_000)}M`;
  if (n >= 1_000) return `${trim(n / 1_000)}K`;
  return String(n);
}

function trim(value: number): string {
  return value.toFixed(1).replace(/\.0$/, "");
}
