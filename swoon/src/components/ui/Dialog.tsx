"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

type Placement = "center" | "right" | "left";

const PLACEMENT: Record<Placement, string> = {
  center:
    "m-auto w-[min(440px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] rounded-dialog max-sm:mb-4 max-sm:mt-auto",
  right: "drawer-right",
  left: "drawer-left",
};

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  placement?: Placement;
  className?: string;
  lead?: ReactNode;
  centered?: boolean;
  children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  title,
  placement = "center",
  className = "",
  lead,
  centered = false,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const opener = document.activeElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      root.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`border border-line bg-raised p-0 text-ink shadow-2xl ${PLACEMENT[placement]} ${className}`}
    >
      {open ? (
        <div className="flex h-full flex-col">
          <div className={`relative flex gap-4 px-6 ${centered ? "flex-col items-center pt-8 text-center" : "items-start justify-between pt-6"}`}>
            {lead}
            <h2 id={titleId} className="font-serif text-shelf font-semibold text-ink">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className={`grid size-11 shrink-0 place-items-center rounded-control text-secondary hover:bg-raised-hover hover:text-ink ${
                centered ? "absolute right-3 top-3" : "-mr-2 -mt-2"
              }`}
              aria-label="Close"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">{children}</div>
        </div>
      ) : null}
    </dialog>
  );
}
