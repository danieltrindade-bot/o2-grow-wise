import { describe, expect, it } from "vitest";
import { firstYearMonthly } from "@/lib/pricing-shared";
import { formatBRL } from "@/lib/format";

describe("firstYearMonthly", () => {
  it("sums setup parcel and monthly fee", () => {
    expect(firstYearMonthly(10000 / 12, 8411)).toBe(9244.33);
  });

  it("always matches the sum of the shown, rounded parts", () => {
    for (const [setup, monthly] of [
      [20000 / 12, 9855.5],
      [10000 / 12, 2546.583],
      [887, 2500],
      [12345.67 / 12, 3333.335],
    ]) {
      const shown =
        Number(
          formatBRL(setup)
            .replace(/[^\d,]/g, "")
            .replace(",", "."),
        ) +
        Number(
          formatBRL(monthly)
            .replace(/[^\d,]/g, "")
            .replace(",", "."),
        );
      expect(firstYearMonthly(setup, monthly)).toBeCloseTo(shown, 2);
    }
  });
});
