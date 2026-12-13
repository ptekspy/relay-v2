// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
"use client";

import { useState } from "react";
import { Dots, Wordmark } from "./Dots";

const NAV = [
  { to: "#product", label: "Product" },
  { to: "#docs", label: "Docs" },
  { to: "#download", label: "Download" },
  { to: "#pricing", label: "Pricing" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-background/85 backdrop-blur-xl">
      <div className="shell flex h-14 items-center justify-between gap-6">
        <a
          href="#product"
          className="flex items-center gap-3"
          aria-label="Relay home"
          onClick={() => setOpen(false)}
        >
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.to}>
                <a
                  href={item.to}
                  className={`inline-flex min-h-9 items-center px-3 text-sm transition-colors hover:text-foreground ${
                    item.to === "#product"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#download"
            className="inline-flex min-h-9 items-center gap-2 border border-input px-4 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            Get Relay
            <Dots size="sm" />
          </a>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border font-mono text-[0.6875rem] tracking-[0.12em] uppercase md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-rule bg-background md:hidden"
      >
        <nav aria-label="Primary mobile" className="shell py-3">
          <ul className="flex flex-col">
            {[...NAV].map((item, i) => (
              <li key={item.to} className="border-b border-rule">
                <a
                  href={item.to}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between text-base"
                >
                  {item.label}
                  <span className="label">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2">
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 border border-input text-sm"
            >
              Get Relay <Dots size="sm" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
