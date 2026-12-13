// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/relay/SiteFooter";
import { SiteHeader } from "@/components/relay/SiteHeader";
import { introBootstrap } from "@/lib/intro";
import "./globals.css";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-app",
});

const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Relay — your localhost, on every device in the room",
  description:
    "Explore a simulated Relay session and the open-source plan for Relay v2.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`dark ${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootstrap }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-100 focus:border focus:border-input focus:bg-background focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
