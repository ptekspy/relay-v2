// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

function withStableIds(values: string[], namespace: string) {
  const occurrences = new Map<string, number>();
  return values.map((value) => {
    const occurrence = occurrences.get(value) ?? 0;
    occurrences.set(value, occurrence + 1);
    return { id: `${namespace}-${value}-${occurrence}`, value };
  });
}

function doubledWithStableIds(values: string[], namespace: string) {
  return [
    ...withStableIds(values, `${namespace}-first`),
    ...withStableIds(values, `${namespace}-second`),
  ];
}

/** Infinite ticker of short technical phrases. Decorative. */
export function Marquee({
  items,
  reverse,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const row = doubledWithStableIds(items, "marquee");
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden border-y border-rule bg-background py-3",
        className,
      )}
    >
      <div className={reverse ? "marquee-track-rev" : "marquee-track"}>
        {row.map((item, i) => (
          <span
            key={item.id}
            className="label flex items-center px-6 text-foreground/75"
          >
            <span
              className={cn(
                "mr-6 block size-[6px]",
                i % 3 === 0
                  ? "bg-blue"
                  : i % 3 === 1
                    ? "bg-violet"
                    : "bg-magenta",
              )}
            />
            {item.value}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Reveals its children the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "reveal-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
