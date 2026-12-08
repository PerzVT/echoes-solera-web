import { describe, expect, it } from "vitest";
import { parseTimestamp, parseVtt } from "@/lib/vtt";

describe("WebVTT parsing", () => {
  it("reads cue timings and text and skips notes", () => {
    const source = [
      "WEBVTT",
      "",
      "NOTE checked against the script",
      "",
      "1",
      "00:00:00.000 --> 00:00:02.720",
      "You want to know how I died?",
      "",
      "00:31.991 --> 00:33.991",
      "<i>But this...</i>",
      "Second line",
      "",
    ].join("\r\n");
    expect(parseVtt(source)).toEqual([
      { start: 0, end: 2.72, text: "You want to know how I died?" },
      { start: 31.991, end: 33.991, text: "But this...\nSecond line" },
    ]);
  });

  it("rejects a file without the WEBVTT header", () => {
    expect(() => parseVtt("1\n00:00:00,000 --> 00:00:01,000\nHi")).toThrow();
  });

  it("converts hour, minute and second fields", () => {
    expect(parseTimestamp("01:02:03.500")).toBe(3723.5);
    expect(parseTimestamp("02:03.250")).toBe(123.25);
  });
});
