import { describe, expect, it } from "vitest";
import {
  formatUsd,
  GLOBAL_PAYOUT_LABEL,
  PLATINUM_CREATOR_PRICE_LABEL,
  PLATINUM_PRICE_LABEL,
} from "@/lib/currency";

describe("global USD presentation", () => {
  it("shows zero creator balances as $0.00", () => {
    expect(formatUsd(0)).toBe("$0.00");
  });

  it("keeps Platinum at $19.99 per month", () => {
    expect(PLATINUM_PRICE_LABEL).toBe("$19.99 / month");
  });

  it("keeps Platinum Creator at $49.99 per month", () => {
    expect(PLATINUM_CREATOR_PRICE_LABEL).toBe("$49.99 / month (Creator)");
  });

  it("uses global payout terminology without UPI", () => {
    expect(GLOBAL_PAYOUT_LABEL).toBe("Stripe / Bank transfer (ACH / Wire) and tax information");
    expect(GLOBAL_PAYOUT_LABEL).not.toContain("UPI");
  });
});
