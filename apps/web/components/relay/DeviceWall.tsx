// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

import { DEVICES } from "@/lib/devices";

const MIRRORED_APP_ROWS = Array.from({ length: 14 }, (_, position) => ({
  id: `mirrored-app-row-${position + 1}`,
  opacity: 1 - position * 0.045,
  width: 52 + ((position * 37) % 42),
}));

/** The one app every device is showing. Identical in each frame, on purpose. */
function MirroredApp() {
  return (
    <div className="flex h-full flex-col gap-[3px] bg-[oklch(0.13_0.02_278)] p-[5px]">
      <div className="flex items-center gap-[3px]">
        <span className="block size-[3px] bg-blue" />
        <span className="block size-[3px] bg-violet" />
        <span className="block size-[3px] bg-magenta" />
        <span className="ml-auto block h-[3px] w-[10px] bg-foreground/25" />
      </div>
      <div className="spectrum-bg h-[7px] w-[70%]" />
      <div className="h-[3px] w-[88%] bg-foreground/20" />
      <div className="h-[3px] w-[62%] bg-foreground/15" />
      <div className="mt-[2px] grid grid-cols-2 gap-[3px]">
        <div className="h-[13px] border border-foreground/15 bg-foreground/[0.04]" />
        <div className="h-[13px] border border-foreground/15 bg-foreground/[0.04]" />
      </div>
      <div className="mt-[3px] flex flex-1 flex-col gap-[3px] overflow-hidden">
        {MIRRORED_APP_ROWS.map((row) => (
          <div
            key={row.id}
            className="flex shrink-0 items-center gap-[3px]"
            style={{ opacity: row.opacity }}
          >
            <span className="block size-[3px] shrink-0 bg-violet/60" />
            <span
              className="block h-[3px] bg-foreground/15"
              style={{ width: `${row.width}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-[3px]">
        <div className="h-[7px] w-[22px] bg-blue/70" />
        <div className="h-[7px] w-[14px] border border-foreground/20" />
      </div>
    </div>
  );
}

function Frame({
  device,
  hot,
  index,
}: {
  device: (typeof DEVICES)[number];
  hot: boolean;
  index: number;
}) {
  const { kind, label, ua } = device;
  const delay = index * 0.4;
  const aspect =
    kind === "phone"
      ? "aspect-[9/17]"
      : kind === "tablet"
        ? "aspect-[3/4]"
        : "aspect-[16/10]";

  return (
    <div
      className={cn(
        "group relative border border-border bg-background/85 backdrop-blur-[1px] transition-colors",
        hot ? "border-magenta/70" : "hover:border-violet/60",
        kind === "browser" && "sm:col-span-2",
      )}
    >
      {/* device chrome */}
      <div className="flex items-center gap-2 border-b border-rule px-2 py-[5px]">
        <span
          className={cn(
            "block size-[4px] shrink-0",
            hot ? "bg-magenta" : "bg-blue/80",
          )}
          style={{
            animation: `device-blink 3.2s ${delay}s infinite steps(1, end)`,
          }}
        />
        <span className="truncate font-mono text-[9px] tracking-tight text-foreground/70">
          {label}
        </span>
        <span className="ml-auto hidden font-mono text-[8px] text-muted-foreground sm:block">
          {ua}
        </span>
      </div>

      {/* screen */}
      <div className={cn("relative overflow-hidden", aspect)}>
        <MirroredApp />
        {/* reload sweep — every device reloads when the code changes */}
        <span
          aria-hidden="true"
          className="device-sweep pointer-events-none absolute inset-0"
          style={{ animationDelay: `${delay}s` }}
        />
        {hot && (
          <span className="absolute inset-x-0 bottom-0 bg-magenta/90 px-1 py-[1px] font-mono text-[8px] text-background">
            reloaded
          </span>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-rule px-2 py-[4px] font-mono text-[8px] text-muted-foreground">
        <span>:3000</span>
        <span>d{String(index + 1).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

export function DeviceWall({ className }: { className?: string }) {
  const [hot, setHot] = useState(0);

  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number;
    function update() {
      window.clearInterval(timer);
      if (visible && !preference.matches) {
        timer = window.setInterval(
          () => setHot((n) => (n + 1) % DEVICES.length),
          900,
        );
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(wall.current!);
    preference.addEventListener("change", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div ref={wall} aria-hidden="true" className={cn("select-none", className)}>
      <div className="grid grid-cols-4 items-start gap-1.5 sm:grid-cols-6 lg:grid-cols-9 xl:grid-cols-12">
        {DEVICES.map((d, i) => (
          <Frame index={i} key={d.label} device={d} hot={i === hot} />
        ))}
      </div>
    </div>
  );
}
