import type { Metadata } from "next";
import { Suspense } from "react";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";

export const metadata: Metadata = { title: "Library" };

export default function LibraryPage() {
  return (
    <>
      <h1 className="shell pb-6 pt-10 font-serif text-page font-semibold">Library</h1>
      <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
        <LibraryBrowser />
      </Suspense>
    </>
  );
}
