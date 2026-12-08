import { describe, expect, it } from "vitest";
import { daysUntil, unlockLabel } from "@/components/plus/UnlocksIn";

const at = (iso: string) => new Date(iso).getTime();

describe("unlock countdown", () => {
  it("counts whole days down to the unlock date", () => {
    expect(daysUntil("2026-12-11", at("2026-12-08T10:00:00"))).toBe(3);
    expect(daysUntil("2026-12-11", at("2026-12-10T23:59:00"))).toBe(1);
    expect(daysUntil("2026-12-11", at("2026-12-11T09:00:00"))).toBe(0);
    expect(daysUntil("2026-12-11", at("2026-12-20T09:00:00"))).toBe(0);
  });

  it("words the label for many days, one day and today", () => {
    expect(unlockLabel(3)).toBe("Unlocks in 3 days");
    expect(unlockLabel(1)).toBe("Unlocks in 1 day");
    expect(unlockLabel(0)).toBe("Unlocks today");
  });
});
