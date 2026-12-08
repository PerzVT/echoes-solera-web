import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ViewerProvider } from "@/context/viewer";

export const metadata: Metadata = {
  metadataBase: new URL("https://swoon.9livesinnovation.com"),
  title: {
    default: "Swoon",
    template: "%s | Swoon",
  },
  description: "Watch romance series in short episodes made for your phone.",
  openGraph: { siteName: "Swoon", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b080c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ViewerProvider>{children}</ViewerProvider>
      </body>
    </html>
  );
}
