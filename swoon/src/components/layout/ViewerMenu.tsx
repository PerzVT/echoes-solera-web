"use client";

import { LogOut } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Viewer } from "@/lib/session";

export function ViewerMenu({ viewer, onSignOut }: { viewer: Viewer; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (root.current && !root.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Account, ${viewer.name}`}
        className="grid size-10 place-items-center rounded-full bg-raised-hover text-body font-semibold text-ink ring-1 ring-line hover:bg-control-line/40"
      >
        {viewer.name.charAt(0).toUpperCase()}
      </button>
      {open ? (
        <div id={menuId} className="absolute right-0 top-full mt-2 w-56 rounded-control border border-line bg-raised p-1 shadow-2xl">
          <p className="truncate px-3 pb-2 pt-2 text-meta font-semibold text-ink">{viewer.name}</p>
          {viewer.email ? <p className="truncate px-3 pb-2 text-badge text-secondary">{viewer.email}</p> : null}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
            className="flex min-h-11 w-full items-center gap-2 rounded-[8px] px-3 text-meta font-semibold text-ink hover:bg-raised-hover"
          >
            <LogOut aria-hidden className="size-4" />
            Log out
          </button>
        </div>
      ) : null}
    </div>
  );
}
