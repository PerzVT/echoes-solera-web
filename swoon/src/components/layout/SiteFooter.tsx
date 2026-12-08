import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/store", label: "Store" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line md:mt-24">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <Logo className="block h-8 w-auto text-ink" />
          <p className="text-meta text-secondary">A Death &amp; Desire production</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex gap-6">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-meta font-semibold text-secondary hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-meta text-secondary">© 2026 Swoon</p>
      </div>
    </footer>
  );
}
