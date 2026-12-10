export const PLATINUM_MONTHLY_USD = 19.99;
export const PLATINUM_CREATOR_MONTHLY_USD = 49.99;

/** One app-wide display format: real ledger amounts, always US Dollars. */
export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export const PLATINUM_PRICE_LABEL = `${formatUsd(PLATINUM_MONTHLY_USD)} / month`;
export const PLATINUM_CREATOR_PRICE_LABEL = `${formatUsd(PLATINUM_CREATOR_MONTHLY_USD)} / month (Creator)`;
export const GLOBAL_PAYOUT_LABEL = "Stripe / Bank transfer (ACH / Wire) and tax information";
