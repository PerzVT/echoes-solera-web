"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/styles";
import { plus } from "@/data/plus";
import { formatCents } from "@/lib/format";

export function JoinPlus() {
  const [notice, setNotice] = useState(false);
  return (
    <div className="flex flex-col items-start gap-3">
      <button type="button" onClick={() => setNotice(true)} className={`${buttonStyles.primary} min-h-12 px-7`}>
        Get {plus.name} for {formatCents(plus.priceCents)} a month
      </button>
      <p className="text-meta text-secondary">Renews monthly.</p>
      {notice ? (
        <p role="status" className="text-meta text-ink">
          {plus.name} isn&rsquo;t open yet. You haven&rsquo;t been charged.
        </p>
      ) : null}
    </div>
  );
}
