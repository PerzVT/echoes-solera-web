"use client";

import { useEffect, useState } from "react";
import { formatClock } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import { parseVtt, type Cue } from "@/lib/vtt";

type Loaded = { src: string; cues: Cue[] } | { src: string; failed: true };

export function TranscriptLines({ src, onSeek }: { src: string; onSeek?: (seconds: number) => void }) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(mediaUrl(src))
      .then((response) => {
        if (!response.ok) throw new Error(`Transcript request failed with ${response.status}`);
        return response.text();
      })
      .then((text) => {
        if (!cancelled) setLoaded({ src, cues: parseVtt(text) });
      })
      .catch(() => {
        if (!cancelled) setLoaded({ src, failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!loaded || loaded.src !== src) {
    return <p className="text-meta text-secondary">Loading transcript</p>;
  }
  if ("failed" in loaded) {
    return <p className="text-meta text-secondary">The transcript couldn’t load. Close this panel and open it again.</p>;
  }

  return (
    <ol className="space-y-1">
      {loaded.cues.map((cue) => {
        const body = (
          <>
            <span className="tabular shrink-0 text-badge text-secondary">{formatClock(cue.start)}</span>
            <span className="whitespace-pre-line text-meta text-ink">{cue.text}</span>
          </>
        );
        return (
          <li key={`${cue.start}-${cue.text}`}>
            {onSeek ? (
              <button
                type="button"
                onClick={() => onSeek(cue.start)}
                aria-label={`${formatClock(cue.start)}, ${cue.text}. Play from here`}
                className="flex min-h-11 w-full items-baseline gap-3 rounded-control px-2 py-2 text-left hover:bg-raised-hover"
              >
                {body}
              </button>
            ) : (
              <p className="flex items-baseline gap-3 px-2 py-1">{body}</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
