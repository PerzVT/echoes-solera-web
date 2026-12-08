"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Logo } from "@/components/ui/Logo";
import { buttonStyles } from "@/components/ui/styles";
import { useViewer } from "@/context/viewer";
import { ViewerMenu } from "./ViewerMenu";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/store", label: "Store" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/library") return pathname === "/library" || pathname.startsWith("/series");
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { viewer, openAuth, signOut } = useViewer();
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-canvas/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center gap-4 md:gap-10">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="-ml-2 grid size-11 place-items-center rounded-control text-ink hover:bg-raised md:hidden"
          aria-label="Menu"
        >
          <Menu aria-hidden className="size-6" />
        </button>
        <Link href="/" aria-label="Swoon, home" className="flex h-16 items-center rounded-control text-ink">
          <Logo className="block h-9 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden h-16 md:block">
          <ul className="flex h-16 items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href} className="h-16">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-16 items-center px-1 text-body font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full ${
                      active ? "text-ink after:bg-action" : "text-secondary hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {viewer ? (
            <ViewerMenu viewer={viewer} onSignOut={signOut} />
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuth("login")}
                className="inline-flex min-h-11 items-center px-2 text-meta font-semibold text-secondary hover:text-ink max-sm:hidden"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuth("join")}
                className={`${buttonStyles.primary} min-h-10 whitespace-nowrap rounded-full px-5`}
              >
                Join for free
              </button>
            </>
          )}
        </div>
      </div>
      <Dialog open={menuOpen} onClose={close} title="Menu" placement="left" className="rounded-none">
        <nav aria-label="Main" className="pt-4">
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-control px-3 text-body font-semibold text-ink hover:bg-raised-hover ${
                    isActive(pathname, link.href) ? "bookmark pl-5" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => {
            close();
            if (viewer) signOut();
            else openAuth("login");
          }}
          className="mt-4 flex min-h-11 w-full items-center rounded-control border-t border-line px-3 pt-4 text-body font-semibold text-secondary hover:text-ink"
        >
          {viewer ? "Log out" : "Log in"}
        </button>
      </Dialog>
    </header>
  );
}
