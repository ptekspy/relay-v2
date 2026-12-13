// Adapted from Relay (684be02) for the v2 homepage. See NOTICE.
import { Dots } from "./Dots";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Dots size="md" />
            <span className="font-mono text-sm lowercase">relay</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Your dev server, available on the devices you actually test on.
            Relay v2 homepage preview.
          </p>
        </div>

        <FooterList
          title="Product"
          items={[
            { label: "Overview", to: "#product" },
            { label: "Download", to: "#download" },
            { label: "Pricing", to: "#pricing" },
          ]}
        />
        <FooterList
          title="Docs"
          items={[
            { label: "Getting started", to: "#docs" },
            { label: "Installation", to: "#download" },
            { label: "Pairing", to: "#workflow" },
            { label: "Relay Remote", to: "#remote" },
          ]}
        />

        <div>
          <h2 className="label">Acme Systems</h2>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-rule py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">Relay — an Acme Systems product</p>
        <p className="label">© 2026 Acme Systems Ltd</p>
      </div>
    </footer>
  );
}

function FooterList({
  title,
  items,
}: {
  title: string;
  items: {
    label: string;
    to: string;
  }[];
}) {
  return (
    <div>
      <h2 className="label">{title}</h2>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.to}>
            <a
              href={item.to}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
