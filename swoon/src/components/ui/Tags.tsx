import { CalendarClock } from "lucide-react";
import Link from "next/link";
import { genreHref } from "@/components/series/links";
import { tagStyles } from "./styles";

export function GenreTags({ genres, label = "Genres" }: { genres: string[]; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <li key={genre}>
          <Link href={genreHref(genre)} className={tagStyles}>
            {genre}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function ComingSoonBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-canvas/80 font-semibold text-gold backdrop-blur ${
        compact ? "h-7 px-2.5 text-badge" : "h-8 px-3.5 text-meta"
      }`}
    >
      <CalendarClock aria-hidden className={compact ? "size-3.5" : "size-4"} />
      Coming soon
    </span>
  );
}
