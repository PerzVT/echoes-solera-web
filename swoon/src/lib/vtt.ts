export interface Cue {
  start: number;
  end: number;
  text: string;
}

const TIMING = /^((?:\d+:)?\d{1,2}:\d{2}\.\d{3})\s+-->\s+((?:\d+:)?\d{1,2}:\d{2}\.\d{3})/;

export function parseTimestamp(value: string): number {
  const parts = value.split(":").map(Number);
  return parts.reduce((total, part) => total * 60 + part, 0);
}

export function parseVtt(source: string): Cue[] {
  const blocks = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
  if (!blocks[0]?.startsWith("WEBVTT")) throw new Error("Not a WebVTT file");
  const cues: Cue[] = [];
  for (const block of blocks.slice(1)) {
    const lines = block.split("\n").filter((line) => line.length > 0);
    const timingIndex = lines.findIndex((line) => TIMING.test(line));
    if (timingIndex === -1 || timingIndex > 1) continue;
    const match = TIMING.exec(lines[timingIndex] ?? "");
    if (!match?.[1] || !match[2]) continue;
    const text = lines
      .slice(timingIndex + 1)
      .join("\n")
      .replace(/<[^>]+>/g, "")
      .trim();
    if (text) cues.push({ start: parseTimestamp(match[1]), end: parseTimestamp(match[2]), text });
  }
  return cues;
}
