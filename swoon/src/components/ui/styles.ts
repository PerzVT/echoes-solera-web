const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-5 text-body font-semibold transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

export const buttonStyles = {
  primary: `${base} bg-action text-on-action hover:bg-action-hover hover:text-on-hover`,
  secondary: `${base} border border-line bg-raised text-ink hover:bg-raised-hover`,
  overlay: `${base} bg-ink/12 text-ink backdrop-blur-sm hover:bg-ink/20`,
  quiet: "inline-flex min-h-11 items-center gap-2 rounded-control px-2 text-meta font-semibold text-secondary hover:text-ink",
} as const;

export const chipStyles = (selected: boolean) =>
  `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-meta font-semibold transition-colors ${
    selected
      ? "border-ink bg-ink text-canvas"
      : "border-tag-line bg-tag text-ink hover:border-ink/60 hover:bg-tag-hover"
  }`;

export const tagStyles =
  "inline-flex h-8 items-center rounded-full border border-tag-line bg-tag px-3.5 text-meta font-semibold text-ink transition-colors hover:border-ink/60 hover:bg-tag-hover";

export const fieldStyles =
  "min-h-11 rounded-control border border-control-line bg-surface px-3 text-body text-ink hover:border-secondary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-control-line";
