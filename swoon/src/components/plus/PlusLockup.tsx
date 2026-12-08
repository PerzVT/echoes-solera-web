import { Logo } from "@/components/ui/Logo";

export function PlusLockup({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="Swoon+" className={`inline-flex items-start gap-[0.12em] text-ink ${className}`}>
      <Logo className="h-full w-auto" />
      <svg aria-hidden viewBox="0 0 12 12" className="h-[48%] w-auto shrink-0 text-gold">
        <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}
