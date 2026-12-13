// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export function CopyButton({ value }: { value: string }) {
  const [message, setMessage] = useState("Copy");
  useEffect(() => {
    if (message === "Copy") return;
    const timer = window.setTimeout(() => setMessage("Copy"), 2400);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Select to copy");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="min-h-9 shrink-0 border border-border px-3 font-mono text-[0.6875rem] tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground"
    >
      {message}
    </button>
  );
}

export function CodeBlock({
  code,
  caption,
  className,
}: {
  code: string;
  caption: string;
  className?: string;
}) {
  return (
    <figure className={cn("border border-border bg-surface", className)}>
      <figcaption className="label border-b border-rule px-3 py-2">
        Example · {caption}
      </figcaption>
      <pre className="p-3 font-mono text-[0.8125rem] leading-6">
        <code>
          <span className="tok-prompt mr-2">$</span>
          {code}
        </code>
      </pre>
    </figure>
  );
}
