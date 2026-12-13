// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
import { CodeBlock } from "@/components/relay/Code";
import { DeviceWall } from "@/components/relay/DeviceWall";
import { Dots } from "@/components/relay/Dots";
import { Marquee, Reveal } from "@/components/relay/Fx";
import { InstallCommand } from "@/components/relay/InstallCommand";
import { RelayStage } from "@/components/relay/RelayStage";
import { Architecture, Section } from "@/components/relay/Section";
import { SessionPanel } from "@/components/relay/SessionPanel";
import { REPO, PLAN } from "@/lib/links";

const STEPS = [
  {
    n: "01",
    title: "Start your app",
    body: "Nothing changes. Relay works alongside the dev server you already run.",
    code: "pnpm dev",
    note: "localhost:3000",
  },
  {
    n: "02",
    title: "Start Relay",
    body: "One command, pointed at the port you're already serving.",
    code: "relay 3000",
    note: "gateway running",
  },
  {
    n: "03",
    title: "Pair",
    body: "Enter the access code on the other device, or scan the QR code.",
    code: "R-7K4P-92MX",
    note: "waiting for device",
  },
  {
    n: "04",
    title: "Use it",
    body: "Your app loads on the device. Navigate, reload, read errors, keep working.",
    code: "connected",
    note: "1 device attached",
  },
];

const STACK = [
  "Next.js",
  "Vite",
  "Nuxt",
  "SvelteKit",
  "Astro",
  "Remix",
  "Rails",
  "Django",
  "Laravel",
  "Express",
  "Phoenix",
  "Anything on a port",
];

const NOT_REQUIRED = [
  "No SDK to install",
  "No framework plugin",
  "No source changes",
  "No Docker",
  "No public ports",
  "No manual IP hunting",
];

export default function Home() {
  return (
    <>
      {/* ---------- Hero (revealed beneath the stage) ---------- */}
      <section
        id="product"
        className="relative isolate overflow-hidden border-b border-rule"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="grid-field absolute inset-0 opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,oklch(0.22_0.06_285/_60%),transparent_70%)]" />
        </div>

        <div className="pt-14 pb-16">
          <div className="shell">
            <div className="flex flex-wrap items-center gap-4">
              <span
                aria-hidden="true"
                className="pulse-dot block size-[7px] bg-magenta"
              />
              <p className="label flex items-center gap-3">
                <Dots size="sm" active /> one localhost · every device in the
                room
              </p>
              <span
                aria-hidden="true"
                className="spectrum-rule max-w-[38%] flex-1"
              />
            </div>
            <h1 tabIndex={-1} className="display-big mt-5 max-w-[20ch] pb-1">
              Your localhost, on every device in the room.
            </h1>

            {/* the session panel from the stage lands here, in the page's own layout */}
            <RelayStage />
          </div>
        </div>
      </section>

      {/* ---------- Install ---------- */}
      <section id="download" className="border-b border-rule">
        <div className="shell grid items-start gap-12 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 md:py-24">
          <div className="min-w-0">
            <p className="max-w-lg border-l-2 border-violet/60 pl-6 text-lg text-foreground/85">
              Relay v2 is a preview. Try a simulated session here, or run this
              homepage locally. Sharing, recording and the Relay CLI are still
              in development.
            </p>

            <div className="mt-8">
              <p className="label mb-3">
                Run from the repository root · Node 24 + pnpm 11
              </p>
              <InstallCommand />
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#workflow"
                className="inline-flex min-h-11 items-center gap-2 border border-input bg-background/90 px-4 text-xs font-extrabold tracking-wide uppercase transition-colors hover:bg-secondary"
              >
                How it works <span aria-hidden="true">→</span>
              </a>
              <a
                href={REPO}
                className="inline-flex min-h-11 items-center px-4 text-xs font-extrabold tracking-wide uppercase text-muted-foreground transition-colors hover:text-foreground"
              >
                Get the source
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <ul className="grid grid-cols-2 gap-px border border-border sm:grid-cols-4">
              {[
                ["Version", "v2 preview"],
                ["Session", "simulated"],
                ["Source", "Apache 2.0"],
                ["Local mode", "planned"],
              ].map(([k, v]) => (
                <li
                  key={k}
                  className="border-r border-rule px-3 py-3 last:border-0"
                >
                  <p className="label">{k}</p>
                  <p className="mt-1 font-mono text-xs">{v}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "No public ports",
          "Access code R-7K4P-92MX",
          "Free local sharing",
          "CLI · QR pairing · browser",
          "Phone · tablet · laptop",
          "One command",
        ]}
      />

      {/* ---------- 01 Workflow ---------- */}
      <Section
        id="workflow"
        index="01"
        eyebrow="Workflow"
        title="Start Relay. Pair. Done."
        lede="The planned workflow takes four steps. Commands and access codes below are examples."
      >
        <ol className="grid gap-px border border-border md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="flex flex-col gap-4 border-r border-b border-rule p-5 last:border-r-0"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="label">{step.n}</span>
                <Dots size="sm" />
              </div>
              <h3 className="text-lg font-medium tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground">{step.body}</p>
              <div className="mt-auto border border-border bg-surface px-3 py-2.5">
                <p className="font-mono text-[0.8125rem]">{step.code}</p>
                <p className="mt-1 font-mono text-[0.6875rem] text-muted-foreground">
                  {step.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- 02 Session ---------- */}
      <Section
        id="session"
        index="02"
        eyebrow="Session"
        title="One session. Every device."
        lede="Explore devices, logs and requests from a simulated session. All data is illustrative."
      >
        <SessionPanel />

        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          Route visibility, remote navigation, route sync, reload, console
          output, JavaScript exceptions, failed requests, screenshots, bug
          reports, viewport and orientation are all part of the plan.
        </p>
      </Section>

      {/* ---------- 03 Stack ---------- */}
      <Section
        id="compatibility"
        index="03"
        eyebrow="Compatibility"
        title="Bring your own dev server."
        lede="The goal is to share any app that serves HTTP on localhost. These are target environments."
      >
        <div className="grid gap-px border border-border lg:grid-cols-[1.3fr_1fr]">
          <ul className="flex flex-wrap gap-2 border-r border-rule p-5">
            {STACK.map((s) => (
              <li
                key={s}
                className="border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
          <ul className="p-5">
            {NOT_REQUIRED.map((n) => (
              <li
                key={n}
                className="flex items-center gap-3 border-b border-rule py-2.5 text-sm last:border-0"
              >
                <span aria-hidden="true" className="text-ok">
                  ✓
                </span>
                {n}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------- 04 Architecture ---------- */}
      <Section
        id="architecture"
        index="04"
        eyebrow="Architecture"
        title="Local traffic stays local."
        lede="Relay Local runs a gateway on your own machine and hands out a short-lived access code. Nothing is published to the internet."
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Architecture />
          <dl className="self-center">
            {[
              [
                "One machine, one gateway",
                "Relay serves from your development machine over the network you're already on.",
              ],
              [
                "Short access codes",
                "A code like R-7K4P-92MX pairs a device. Codes expire with the session.",
              ],
              [
                "No inbound exposure",
                "There is no tunnel and no public port in local mode. Your app is not on the internet.",
              ],
              [
                "Sessions end cleanly",
                "Stop the CLI and every paired device disconnects. Nothing is left running.",
              ],
            ].map(([term, desc]) => (
              <div
                key={term}
                className="border-b border-rule py-5 first:pt-0 last:border-0"
              >
                <dt className="text-base font-medium">{term}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* ---------- 05 Remote ---------- */}
      <Section
        id="remote"
        index="05"
        eyebrow="Relay Remote"
        title="Same command. Wider reach."
        lede="Relay Remote will extend the session beyond your local network."
      >
        <div className="grid gap-px border border-border md:grid-cols-2">
          <div className="border-r border-rule p-6">
            <p className="label">Local — free</p>
            <CodeBlock
              className="mt-4"
              code="relay 3000"
              caption="same network"
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Devices on your network. Access code pairing. Full session
              controls.
            </p>
          </div>
          <div className="p-6">
            <p className="label">Remote — paid</p>
            <CodeBlock className="mt-4" code="relay share" caption="anywhere" />
            <p className="mt-4 text-sm text-muted-foreground">
              Hand a session to someone else's device, wherever they are. Same
              pairing, same panel.
            </p>
          </div>
        </div>
      </Section>

      <Marquee
        reverse
        items={[
          "Devices attach in seconds",
          "Console output streamed",
          "Failed requests captured",
          "Reload every device at once",
          "Screenshots and bug reports",
          "Sessions end when you stop the CLI",
        ]}
      />

      {/* ---------- 06 Pricing ---------- */}
      <Section
        id="pricing"
        index="06"
        eyebrow="Pricing"
        title="Start locally for free."
        lede="Basic local sharing will be free. Remote and advanced features are planned for paid subscriptions."
      >
        <div className="grid gap-px border border-border md:grid-cols-2">
          <div className="border-r border-rule p-6">
            <h3 className="text-xl font-medium">Relay Local</h3>
            <p className="mt-2 font-mono text-2xl">Free</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Share on your own network without an account.
            </p>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-medium">Relay Remote</h3>
            <p className="mt-2 font-mono text-2xl">Paid</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Sessions beyond your network. Pricing published at launch.
            </p>
          </div>
        </div>
        <a
          href={PLAN}
          className="mt-6 inline-flex min-h-11 items-center gap-2 border border-input px-4 text-sm transition-colors hover:bg-secondary"
        >
          Explore the plan <span aria-hidden="true">→</span>
        </a>
      </Section>

      {/* ---------- 07 Docs ---------- */}
      <Section
        id="docs"
        index="07"
        eyebrow="Documentation"
        title="Explore the plan."
        lede="Follow the implementation on GitHub or explore the examples on this page."
      >
        <ul className="grid gap-px border border-border md:grid-cols-3">
          {[
            {
              to: REPO,
              title: "Getting started",
              body: "Build this preview locally.",
            },
            {
              to: PLAN,
              title: "Roadmap",
              body: "Milestones and open decisions.",
            },
            { to: "#workflow", title: "Pairing", body: "Access codes and QR." },
            {
              to: "#remote",
              title: "Relay Remote",
              body: "Beyond the local network.",
            },
            {
              to: "#architecture",
              title: "Local networking",
              body: "Gateways and ports.",
            },
            {
              to: "#session",
              title: "Diagnostics",
              body: "Try the example session.",
            },
          ].map((d) => (
            <li key={d.to} className="border-r border-b border-rule">
              <a
                href={d.to}
                className="group flex h-full flex-col gap-2 p-5 transition-colors hover:bg-secondary"
              >
                <span className="flex items-center justify-between">
                  <span className="text-base font-medium">{d.title}</span>
                  <span aria-hidden="true" className="text-muted-foreground">
                    →
                  </span>
                </span>
                <span className="text-sm text-muted-foreground">{d.body}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- Close ---------- */}
      <section className="relative isolate overflow-hidden border-t border-rule pt-16 md:pt-24">
        <div className="shell">
          <Reveal>
            <Dots size="lg" active />
            <h2 className="display-big mt-6 max-w-[20ch] pb-1">
              One command. Every screen you own.
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="label max-w-[40ch] text-foreground/70">
              Run the homepage preview · Acme Systems
            </p>
            <InstallCommand className="w-full md:max-w-xl" />
          </div>
        </div>
        <div className="relative mt-14 max-h-[34svh] overflow-hidden px-2 md:px-4">
          <DeviceWall />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-background to-transparent"
          />
        </div>
      </section>
    </>
  );
}
