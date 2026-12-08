import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { buttonStyles } from "@/components/ui/styles";

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main-content" className="shell">
        <div className="mx-auto max-w-xl space-y-4 py-24 text-center">
          <h1 className="font-serif text-page font-semibold">This page isn&rsquo;t here</h1>
          <p className="text-body text-secondary">The link may be old or mistyped.</p>
          <Link href="/library" className={buttonStyles.primary}>
            Browse library
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
