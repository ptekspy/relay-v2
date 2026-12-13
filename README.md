# Relay v2

Relay makes a development environment reachable from other devices and gives the host a way to investigate what each client experienced. The goal is to share several services together, watch an interaction unfold across devices and rewind to the moment their behaviour diverged.

This repository starts with an implementation plan. The first working build is the deliverable of [E1 · Reproducible local build](Plan/E1-Reproducible-local-build/E1.md).

## Start here

- [Product plan and six-month milestones](Plan/README.md)
- [All 79 tasks and their prerequisites](Plan/Tasks.md)
- [Homepage loading sequence with screenshots and a recording](Plan/references/homepage/README.md)
- [How to pick up a task](Plan/Working-on-a-task.md)
- [Open product decisions](Plan/Decisions.md)

## First release

Share a frontend, API and WebSocket service with two testers. Restart the API without replacing the session. Trace a missing message across both clients, rewind while they keep working and export an annotated recording that opens offline. The [local release check](Plan/E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md) defines the evidence.

## Licence and origin

Relay v2 is licensed under [Apache 2.0](LICENSE). The plan builds on the [Relay specification](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) and [user journeys](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md) at revision `684be02`. See [NOTICE](NOTICE) for attribution.
