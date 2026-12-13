# Relay v2

Relay makes a development environment reachable from other devices and gives the host a way to investigate what each client experienced. The goal is to share several services together, watch an interaction unfold across devices and rewind to the moment their behaviour diverged.

**Available today** · A pnpm Turborepo with one Next.js app in `apps/web`. Its only page is `/`. The terminal, QR code and devices illustrate the planned product. They never start a gateway or pair a real device. The CLI and backend are future work.

## Run the homepage

Use Node 24 (tested with 24.22.3) and pnpm 11.25.0. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://127.0.0.1:3000` in a fresh tab. Try **Start your Relay** or **Skip intro**. When the panel settles, **Replay demo** runs the sequence again. Reduced motion opens the settled page directly. For the production preview use `pnpm start`, which first runs the build through Turbo.

## Verify changes

```sh
pnpm typecheck
pnpm build
pnpm --filter @relay/web exec playwright install chromium
pnpm test
```

The browser install is a one-time step. Alternatively, set `CHROME_PATH` to an installed Chrome binary when running `pnpm test`. Tests start a private server on port 4672. Set `TEST_PORT` to run another checkout alongside it.

The [browser tests](apps/web/tests/homepage.spec.ts) save nine screenshots per viewport in `apps/web/test-results/` and compare four stable states against the original images. Review the intervening frames for timing and motion. Build inputs include both fonts so no Google Fonts request is required.

## Start here

- [Product plan and six-month milestones](Plan/README.md)
- [All 79 tasks and their prerequisites](Plan/Tasks.md)
- [Homepage loading sequence with screenshots and a recording](Plan/references/homepage/README.md)
- [How to pick up a task](Plan/Working-on-a-task.md)
- [Open product decisions](Plan/Decisions.md)

## Planned first release

Share a frontend, API and WebSocket service with two testers. Restart the API without replacing the session. Trace a missing message across both clients, rewind while they keep working and export an annotated recording that opens offline. The [local release check](Plan/E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md) defines the evidence.

## Licence and origin

Relay v2 is licensed under [Apache 2.0](LICENSE). The plan builds on the [Relay specification](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) and [user journeys](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md) at revision `684be02`. See [NOTICE](NOTICE) for attribution.
