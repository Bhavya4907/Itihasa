import { describe, expect, it } from "vitest";
import {
  assertValidHistoricalYear,
  calculateYearSpan,
  doesRangeOverlap,
  doesYearFallInRange,
  formatHistoricalDate,
  formatHistoricalYear,
} from "@/lib/chronology";
import { historicalDateSchema, nonZeroYearSchema } from "@/lib/validation/schemas";

describe("Historical Chronology Engine (No Year Zero)", () => {
  it("rejects year zero in assertions and Zod validation", () => {
    expect(() => assertValidHistoricalYear(0)).toThrow(RangeError);
    expect(nonZeroYearSchema.safeParse(0).success).toBe(false);
    expect(nonZeroYearSchema.safeParse(-261).success).toBe(true);
    expect(nonZeroYearSchema.safeParse(1950).success).toBe(true);
  });

  it("formats BCE and CE years cleanly", () => {
    expect(formatHistoricalYear(-2600)).toBe("2600 BCE");
    expect(formatHistoricalYear(1010)).toBe("1010 CE");
    expect(
      formatHistoricalDate({
        startYear: -322,
        endYear: -185,
        precision: "range",
        certainty: "well_established",
        displayLabel: "",
      })
    ).toBe("322–185 BCE");
  });

  it("omits year zero when computing spans across the BCE/CE boundary", () => {
    expect(calculateYearSpan(-1, 1)).toBe(1);
    expect(calculateYearSpan(-10, 10)).toBe(19);
    expect(calculateYearSpan(1526, 1857)).toBe(331);
  });

  it("evaluates point-in-range and overlapping spans accurately", () => {
    expect(doesYearFallInRange(-256, -322, -185)).toBe(true);
    expect(doesYearFallInRange(100, -322, -185)).toBe(false);
    expect(doesRangeOverlap(-300, 300, -256, -254)).toBe(true);
  });

  it("rejects reversed chronological intervals in Zod schema", () => {
    const res = historicalDateSchema.safeParse({
      startYear: 500,
      endYear: 200,
      precision: "range",
      certainty: "approximate",
      displayLabel: "500–200 CE",
    });
    expect(res.success).toBe(false);
  });
});
