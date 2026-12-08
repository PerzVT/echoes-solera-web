"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { Dialog } from "@/components/ui/Dialog";
import { buttonStyles } from "@/components/ui/styles";
import { plus } from "@/data/plus";
import { formatCents } from "@/lib/format";
import { PlusLockup } from "./PlusLockup";
import { UnlocksIn } from "./UnlocksIn";

export interface PlusPromptEpisode {
  seriesTitle: string;
  title: string;
  label: string;
  unlocksOn?: string;
}

export function PlusPrompt({
  episode,
  signedIn,
  onClose,
  onJoin,
}: {
  episode: PlusPromptEpisode | null;
  signedIn: boolean;
  onClose: () => void;
  onJoin: () => void;
}) {
  return (
    <Dialog
      open={episode !== null}
      onClose={onClose}
      title={episode ? `${episode.title} is on ${plus.name}` : plus.name}
      centered
      lead={<PlusLockup className="mb-3 h-8" />}
      className="text-center"
    >
      {episode ? (
        <div className="space-y-5 pt-3">
          <p className="inline-flex items-center gap-2 text-meta text-secondary">
            <Lock aria-hidden className="size-4" />
            {episode.seriesTitle}, {episode.label}. <UnlocksIn date={episode.unlocksOn} />.
          </p>
          <p className="text-body text-ink">
            {plus.name} unlocks early access and is a cool way for you to support the creators!
          </p>
          <div className="space-y-2">
            {signedIn ? (
              <Link href="/plus" onClick={onClose} className={`${buttonStyles.primary} w-full`}>
                Get {plus.name}
              </Link>
            ) : (
              <button type="button" onClick={onJoin} className={`${buttonStyles.primary} w-full`}>
                Get {plus.name}
              </button>
            )}
            <p className="tabular text-meta text-secondary">
              <span className="font-semibold text-ink">{formatCents(plus.priceCents)}</span> a month. Renews monthly.
            </p>
          </div>
        </div>
      ) : null}
    </Dialog>
  );
}
