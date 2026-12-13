// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
"use client";

import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DEVICES as POOL } from "@/lib/devices";
import { SEEN_KEY } from "@/lib/intro";
import { cn } from "@/lib/cn";
import { Dots } from "./Dots";

/**
 * The above-the-fold stage: one terminal + QR block in the middle, patchwork of
 * devices around it. Each device arrives, scans the QR, then loads the same
 * skeleton app at its own viewport. The button cascades every device off screen
 * and reveals the homepage.
 */

type Kind = "phone" | "tablet" | "browser";

/** tile footprint in grid cells: columns × rows */
type Shape = "1x1" | "2x1" | "1x2" | "2x2" | "3x2";

const SHAPE_CLASS: Record<Shape, string> = {
  "1x1": "col-span-1 row-span-1",
  "2x1": "col-span-2 row-span-1",
  "1x2": "col-span-1 row-span-2",
  "2x2": "col-span-2 row-span-2",
  "3x2": "col-span-2 row-span-2 lg:col-span-3",
};

type Slot = {
  id: string;
  kind: Kind;
  label: string;
  vp: string;
  shape: Shape;
  delay: number; // milliseconds
};

const PAIR_CODE = "R-7K4P-92MX";

/** Enough devices to fill the viewport around the panel, arriving in a fast wave. */
const SLOTS: Slot[] = Array.from({ length: 34 }, (_, i) => {
  const base = POOL.at(i % POOL.length);
  if (!base) throw new Error("Relay device pool must not be empty");
  return {
    ...base,
    id: `d${String(i + 1).padStart(2, "0")}`,
    delay: 150 + i * 130,
  };
});

type Phase = "waiting" | "arrive" | "scan" | "load" | "live";

const SCAN = 500;
const LOAD = 1900;
const LIVE = 2700;
const changes = SLOTS.flatMap(({ delay }) =>
  [0, SCAN, LOAD, LIVE].map((offset) => delay + offset),
).sort((a, b) => a - b);

function phaseFor(t: number, delay: number): Phase {
  const e = t - delay;
  if (e < 0) return "waiting";
  if (e < SCAN) return "arrive";
  if (e < LOAD) return "scan";
  if (e < LIVE) return "load";
  return "live";
}

/* ---------------- QR ---------------- */

function qrPath(size: number) {
  let path = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // finder squares in three corners
      const finder = (fx: number, fy: number) => {
        const dx = x - fx;
        const dy = y - fy;
        if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return null;
        const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
        return ring === 3 || ring <= 1;
      };
      const f = finder(0, 0) ?? finder(size - 7, 0) ?? finder(0, size - 7);
      const n = (x * 73856093) ^ (y * 19349663) ^ ((x * y) << 3);
      if (f ?? ((n >>> 4) & 7) > 3) path += "M" + x + " " + y + "h1v1h-1Z";
    }
  }
  return path;
}

// Decorative pattern only. No invitation is encoded.
const pattern = qrPath(21);
function QrCode({ className, cell }: { className?: string; cell: number }) {
  const size = 21 * cell + 4;
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 21 21"
      className={cn(
        "inline-block bg-foreground p-[2px] fill-background",
        className,
      )}
      shapeRendering="crispEdges"
    >
      <path d={pattern} />
    </svg>
  );
}

/* ---------------- Skeleton app ---------------- */

function SkeletonApp({ kind, dim }: { kind: Kind; dim?: boolean }) {
  const wide = kind === "browser";
  const rows = kind === "phone" ? 9 : wide ? 5 : 8;
  const summaryCards = wide
    ? ["summary-primary", "summary-secondary", "summary-tertiary"]
    : ["summary-primary", "summary-secondary"];
  const activityRows = Array.from({ length: rows }, (_, position) => ({
    id: `activity-row-${position + 1}`,
    opacity: 1 - position * 0.06,
    width: 52 + ((position * 37) % 42),
  }));
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-[3px] bg-[oklch(0.13_0.02_278)] p-[5px] transition-opacity duration-500",
        dim ? "opacity-40" : "opacity-100",
      )}
    >
      <div className="flex items-center gap-[3px]">
        <span className="block size-[3px] bg-blue" />
        <span className="block size-[3px] bg-violet" />
        <span className="block size-[3px] bg-magenta" />
        <span className="ml-auto block h-[3px] w-[10px] bg-foreground/25" />
      </div>
      <div className="spectrum-bg h-[6px] w-[68%]" />
      <div className="h-[3px] w-[86%] bg-foreground/20" />
      <div
        className={cn("grid gap-[3px]", wide ? "grid-cols-3" : "grid-cols-2")}
      >
        {summaryCards.map((cardId) => (
          <div
            key={cardId}
            className="h-[12px] border border-foreground/15 bg-foreground/[0.04]"
          />
        ))}
      </div>
      <div className="mt-[2px] flex flex-1 flex-col gap-[3px] overflow-hidden">
        {activityRows.map((row) => (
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
        <div className="h-[6px] w-[20px] bg-blue/70" />
        <div className="h-[6px] w-[12px] border border-foreground/20" />
      </div>
    </div>
  );
}

/* ---------------- Device tile ---------------- */

const DeviceTile = memo(function DeviceTile({
  slot,
  phase,
  cascade,
  index,
}: {
  slot: Slot;
  phase: Phase;
  cascade: boolean;
  index: number;
}) {
  const span = SHAPE_CLASS[slot.shape];

  const visible = phase !== "waiting";
  const style: React.CSSProperties = cascade
    ? {
        transform: `translateY(120vh) rotate(${index % 2 ? 14 : -14}deg)`,
        opacity: 0,
        transitionDelay: `${(index % 8) * 60}ms`,
      }
    : {
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(-14px) scale(0.92)",
        opacity: visible ? 1 : 0,
      };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-full flex-col overflow-hidden border bg-background/85 transition-all duration-500 ease-out",
        phase === "scan"
          ? "border-magenta/70"
          : phase === "load"
            ? "border-violet/60"
            : "border-border",
        span,
      )}
      style={style}
    >
      <div className="flex items-center gap-1.5 border-b border-rule px-1.5 py-[4px]">
        <span
          className={cn(
            "block size-[4px] shrink-0",
            phase === "live"
              ? "bg-ok"
              : phase === "scan"
                ? "bg-magenta"
                : "bg-blue/80",
          )}
        />
        <span className="truncate font-mono text-[8px] tracking-tight text-foreground/70">
          {slot.label}
        </span>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        {phase === "scan" ? (
          <div className="flex h-full items-center justify-center bg-[oklch(0.11_0.02_278)]">
            <QrCode cell={1} className="p-[2px]" />
            <span className="scan-line pointer-events-none absolute inset-x-0 top-0 h-[2px]" />
          </div>
        ) : (
          <SkeletonApp kind={slot.kind} dim={phase === "load"} />
        )}
        {phase === "load" && (
          <span className="absolute inset-x-0 bottom-0 bg-violet/85 px-1 font-mono text-[7px] text-background">
            loading
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-1 border-t border-rule px-1.5 py-[3px] font-mono text-[7px] text-muted-foreground">
        <span className="truncate">{slot.vp}</span>
        <span>
          {phase === "live" ? ":3000" : phase === "scan" ? "pairing" : "…"}
        </span>
      </div>
    </div>
  );
});

/* ---------------- Terminal + QR block ---------------- */

function TerminalBlock({
  attached,
  cascade,
  live,
  onReplay,
}: {
  attached: number;
  cascade: boolean;
  live: boolean;
  onReplay?: () => void;
}) {
  return (
    <div
      className={cn(
        "terminal flex h-full w-full flex-col overflow-auto border border-input bg-[oklch(0.16_0.022_278)]",
        live
          ? "shadow-none"
          : "shadow-[0_0_0_1px_oklch(0.7_0.18_300/_20%),0_30px_80px_-20px_oklch(0_0_0/_80%)]",
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-2">
        <span className="label">relay session · simulated</span>
        <span className="flex items-center gap-2">
          <Dots size="sm" active />
          <span className="font-mono text-[0.625rem] tracking-[0.12em] uppercase text-muted-foreground">
            {live ? "live" : cascade ? "releasing" : "listening"}
          </span>
        </span>
      </div>

      <div className="grid flex-1 gap-px grid-cols-[minmax(0,1fr)_auto]">
        <div className="min-w-0 p-3">
          <pre className="whitespace-pre-wrap break-words font-mono text-[0.625rem] leading-5 sm:text-[0.75rem] sm:leading-6">
            <code>
              <span className="block">
                <span className="tok-prompt mr-2">$</span>
                <span className="tok-kw">pnpm</span> dev
              </span>
              <span className="block text-muted-foreground">
                ready — http://localhost:3000
              </span>
              <span className="mt-2 block">
                <span className="tok-prompt mr-2">$</span>
                <span className="tok-cmd">relay</span>{" "}
                <span className="tok-num">3000</span>
              </span>
              <span className="block text-muted-foreground">
                <span className="mr-2 text-ok">✓</span>gateway running on lan
              </span>
              <span className="block text-muted-foreground">
                <span className="mr-2 text-ok">✓</span>example access code{" "}
                {PAIR_CODE}
              </span>
              <span className="block text-muted-foreground">
                <span className="mr-2 text-ok">✓</span>
                {live
                  ? "session live — your app is on every paired device"
                  : cascade
                    ? "releasing devices…"
                    : `${attached} device${attached === 1 ? "" : "s"} attached`}
              </span>
            </code>
          </pre>
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="mt-3 min-h-9 border border-border px-3 font-mono text-[0.625rem] tracking-[0.12em] uppercase text-muted-foreground transition-colors hover:border-input hover:text-foreground"
            >
              Replay demo
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-3 border-l border-rule p-2 sm:p-3">
          <div className="text-center">
            <QrCode cell={2} className="mx-auto sm:hidden" />
            <QrCode cell={3} className="mx-auto hidden sm:inline-block" />

            <p className="mt-2 font-mono text-[0.5rem] tracking-[0.14em] sm:text-[0.6875rem]">
              {PAIR_CODE}
            </p>
            <p className="label mt-1">example code</p>
          </div>
        </div>
      </div>
    </div>
  );
}

type Mode = "pending" | "playing" | "releasing" | "docking" | "settled";

function remember(seen: boolean) {
  try {
    if (seen) sessionStorage.setItem(SEEN_KEY, "1");
    else sessionStorage.removeItem(SEEN_KEY);
  } catch {
    // Blocked storage affects repeat visits only.
  }
}

function Intro({
  mode,
  setMode,
}: {
  mode: Exclude<Mode, "settled">;
  setMode: (mode: Mode) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const hole = useRef<HTMLDivElement>(null);
  const [destination, setDestination] = useState<React.CSSProperties>();
  const [elapsed, setElapsed] = useState(0);
  const active = mode !== "pending";
  const releasing = mode === "releasing";
  const docking = mode === "docking";

  useLayoutEffect(() => {
    if (!active) return;
    const node = dialog.current!;
    window.scrollTo(0, 0);
    node.showModal();
    node.focus({ preventScroll: true });
    return () => {
      node.close();
      document.querySelector("h1")?.focus({ preventScroll: true });
    };
  }, [active]);

  useEffect(() => {
    if (mode !== "playing") return;
    const start = performance.now();
    // CSS handles the motion. Wake only for phase changes, and catch up
    // from elapsed time if the browser has suspended a background tab.
    let timer: number;
    function tick() {
      const elapsed = performance.now() - start;
      setElapsed(elapsed);
      const next = changes.find((ms) => ms > elapsed);
      if (next !== undefined)
        timer = window.setTimeout(tick, Math.ceil(next - elapsed));
    }
    tick();
    return () => clearTimeout(timer);
  }, [mode]);

  useEffect(() => {
    if (!releasing && !docking) return;
    const timer = window.setTimeout(
      () => setMode(releasing ? "docking" : "settled"),
      releasing ? 1200 : 1000,
    );
    return () => clearTimeout(timer);
  }, [releasing, docking, setMode]);

  useLayoutEffect(() => {
    if (!docking) return;
    const origin = hole.current!;
    const target = dialog.current!.parentElement!;
    function measure() {
      const from = origin.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      setDestination({
        transform: `translate(${to.left - from.left}px, ${to.top - from.top}px)`,
        width: to.width,
        height: to.height,
      });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(target);
    observer.observe(origin);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [docking]);

  function skip() {
    remember(true);
    setMode("settled");
  }

  const phases = SLOTS.map((slot) => phaseFor(elapsed, slot.delay));
  const attached = phases.filter((phase) => phase === "live").length;
  const tiles =
    active && !docking
      ? SLOTS.map((slot, i) => (
          <DeviceTile
            key={slot.id}
            slot={slot}
            phase={phases[i]}
            index={i}
            cascade={releasing}
          />
        ))
      : [];

  return (
    <dialog
      ref={dialog}
      aria-label="Simulated Relay session"
      onCancel={skip}
      data-mode={mode}
      className={cn(
        "intro fixed inset-0 m-0 h-full w-full max-h-none max-w-none border-0 p-0 text-foreground outline-none transition-colors duration-700 backdrop:bg-transparent",
        docking ? "bg-transparent" : "bg-background",
      )}
    >
      <div className="intro-grid grid h-full grid-cols-4 gap-1.5 overflow-hidden p-2 sm:grid-cols-6 lg:grid-cols-12 md:p-4">
        {tiles.slice(0, 14)}
        <div
          ref={hole}
          key="hole"
          className="intro-hole relative z-10 col-span-4 row-span-3 row-start-4 sm:col-span-6 sm:col-start-1 lg:col-start-4"
        >
          <div
            className="absolute left-0 top-0 h-full w-full transition-[transform,width,height] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={destination}
          >
            <TerminalBlock
              attached={attached}
              cascade={releasing}
              live={docking}
            />
          </div>
        </div>
        {tiles.slice(14)}
      </div>

      {!docking && (
        <>
          <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-3 py-3 md:px-5">
            <p className="label bg-background/80 px-2 py-1 text-muted-foreground">
              simulated Relay session
            </p>
            <button
              type="button"
              onClick={skip}
              className="min-h-10 shrink-0 border border-input bg-background px-4 font-mono text-[0.6875rem] tracking-[0.14em] uppercase text-foreground transition-colors hover:bg-secondary"
            >
              Skip intro
            </button>
          </div>
          <div className="intro-actions pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-2 bg-[linear-gradient(to_top,var(--background)_10%,transparent)] px-4 pt-16 pb-6">
            <button
              type="button"
              disabled={releasing}
              onClick={() => {
                remember(true);
                setMode("releasing");
              }}
              className="spectrum-bg pointer-events-auto inline-flex min-h-14 w-full max-w-xl items-center justify-center gap-3 px-8 text-sm font-extrabold tracking-[0.16em] uppercase text-background transition-transform hover:scale-[1.01]"
            >
              Start your Relay <span aria-hidden="true">→</span>
            </button>
            <p className="label text-center text-muted-foreground">
              {releasing
                ? "releasing every device…"
                : `simulated · ${attached} of ${SLOTS.length} devices attached`}
            </p>
          </div>
        </>
      )}
      <p role="status" className="sr-only">
        {mode === "playing" &&
          attached === SLOTS.length &&
          "All demo devices attached. Choose Start or Skip."}
      </p>
    </dialog>
  );
}

export function RelayStage() {
  const [mode, setMode] = useState<Mode>("pending");
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      setReduced(preference.matches);
      if (preference.matches) setMode("settled");
    }
    const first = document.documentElement.hasAttribute("data-intro");
    document.documentElement.removeAttribute("data-intro");
    setMode((previous) =>
      previous === "pending" ? (first ? "playing" : "settled") : previous,
    );
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function replay() {
    remember(false);
    setMode("playing");
  }

  return (
    <div
      id="relay-terminal-slot"
      className="mt-10 h-[360px] w-full max-w-3xl min-[350px]:h-[300px] sm:h-[260px]"
    >
      {mode !== "settled" && <Intro mode={mode} setMode={setMode} />}
      {(mode === "pending" || mode === "settled") && (
        <TerminalBlock
          live
          cascade={false}
          attached={SLOTS.length}
          onReplay={mode === "settled" && !reduced ? replay : undefined}
        />
      )}
    </div>
  );
}
