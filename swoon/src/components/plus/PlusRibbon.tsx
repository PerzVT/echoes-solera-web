import Link from "next/link";
import { buttonStyles } from "@/components/ui/styles";
import { plus } from "@/data/plus";
import { formatCents } from "@/lib/format";
import { PlusLockup } from "./PlusLockup";

export function PlusRibbon() {
  return (
    <section aria-label={plus.name} className="shell pt-2">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-control border border-gold/25 bg-velvet-deep px-5 py-3 md:flex-nowrap">
        <PlusLockup className="h-6 shrink-0" />
        <p className="min-w-0 flex-1 basis-56 text-meta text-ink">
          {plus.name} unlocks early access and is a cool way for you to support the creators!
        </p>
        <p className="tabular shrink-0 text-meta text-secondary">
          <span className="font-semibold text-ink">{formatCents(plus.priceCents)}</span> a month
        </p>
        <Link href="/plus" className={`${buttonStyles.secondary} min-h-10 shrink-0 rounded-full px-5 text-meta`}>
          Get {plus.name}
        </Link>
      </div>
    </section>
  );
}
