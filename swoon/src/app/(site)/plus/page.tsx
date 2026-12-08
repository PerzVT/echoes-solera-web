import { Clapperboard, Eye, MessagesSquare, Unlock } from "lucide-react";
import type { Metadata } from "next";
import { JoinPlus } from "@/components/plus/JoinPlus";
import { PlusCovers } from "@/components/plus/PlusCovers";
import { PlusLockup } from "@/components/plus/PlusLockup";
import { plus } from "@/data/plus";

const BENEFITS = [
  { icon: Unlock, label: "Early access to new episodes" },
  { icon: MessagesSquare, label: "A special role in our Discord" },
  { icon: Eye, label: "Sneak peeks at what’s coming" },
  { icon: Clapperboard, label: "Behind-the-scenes content" },
];

export const metadata: Metadata = { title: plus.name };

export default function PlusPage() {
  return (
    <section className="relative -mt-16 overflow-hidden bg-[radial-gradient(90%_120%_at_80%_40%,var(--color-velvet)_0%,var(--color-velvet-deep)_50%,var(--color-canvas)_100%)] pt-16">
      <div className="shell grid items-center gap-10 py-14 md:grid-cols-2 md:py-20 xl:min-h-[calc(100svh-4rem)]">
        <div>
          <PlusLockup className="h-12 md:h-14" />
          <h1 className="mt-8 max-w-[26ch] font-serif text-page font-semibold text-ink [text-wrap:balance]">
            {plus.name} unlocks early access and is a cool way for you to support the creators!
          </h1>
          <ul className="mt-7 space-y-3">
            {BENEFITS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-body text-ink md:text-lg">
                <Icon aria-hidden className="size-5 shrink-0 text-gold" />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <JoinPlus />
          </div>
        </div>
        <PlusCovers className="mx-auto w-full max-w-[460px] md:max-w-[620px]" />
      </div>
    </section>
  );
}
