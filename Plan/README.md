# Relay v2 implementation plan

[Repository](../README.md) · [All tasks](Tasks.md) · [Contributor guide](Working-on-a-task.md) · [Open decisions](Decisions.md)

The plan covers 25 launch epics and 79 tasks. **56 tasks** lead to the local preview. **23 additional tasks** cover the native receiver, Remote, accounts, cloud storage, Teams and final launch. The checkboxes inside each task are the source of completion status.

## Start three sessions today

1. [E1-T1 · Establish the workspace and verification commands](E1-Reproducible-local-build/E1-Task-1-Establish-the-workspace-and-verification-commands/E1-Task-1.md) establishes the build, lockfile and verification commands.
2. [E2-T1 · Define identities and versioned fixtures](E2-Sessions-services-and-connections/E2-Task-1-Define-identities-and-versioned-fixtures/E2-Task-1.md) defines the shared identities, events and JSON examples.
3. [E10-T1 · Prove browser diagnostics on an unchanged app](E10-Browser-and-device-capabilities/E10-Task-1-Prove-browser-diagnostics-on-an-unchanged-app/E10-Task-1.md) proves which observations are possible on an unchanged application.

[E25-T1 · Design the reference journeys and support matrix](E25-Compatibility-performance-and-release-checks/E25-Task-1-Design-the-reference-journeys-and-support-matrix/E25-Task-1.md) is also independent. Its scenario design can start whenever a session is free. Use the [task index](Tasks.md) to choose follow-on work by dependency.

Once E1-T1 is ready, a separate session can implement [the homepage intro](E4-Browser-and-terminal-setup/E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md) using the [visual reference](references/homepage/README.md).

## Six-month local target

Each row is an integration checkpoint with three suggested areas of ownership. The months are estimates. Start prerequisites early where necessary, particularly service selection, TCP joining and the browser capability experiment.

| Month | Session A | Session B | Session C | Demonstration |
| --- | --- | --- | --- | --- |
| 1 | Bootstrap and configuration | Shared contracts and routing | Browser proof and chat fixture | Resolve three targets and demonstrate at least one extra browser signal. |
| 2 | Homepage, browser setup and terminal setup | HTTP, streams, TCP and restart handling | Joining and live status | Restart the API while two clients keep using the other services. |
| 3 | Browser controls | Diagnostic collection | Connection inspector and comparison | Identify the client where one message stopped appearing. |
| 4 | Capture and storage | Ordering and reconstruction | Timeline and playback | Rewind without interrupting the live clients. |
| 5 | Local search | Portable ZIP | Notes, markers and comments | Hand off an annotated failure that opens in a clean offline profile. |
| 6 | Installation and upgrades | Performance and recovery | Compatibility and UX verification | Complete [E25-T4](E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md) on a clean machine. |

The local preview exercises paid behaviours using synthetic entitlement decisions. [E25-T5](E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md) is the separate full launch gate, including real platform verification for advertised support.

## Epic directory

### Start and configure a session

| Epic | Outcome |
| --- | --- |
| [E1 · Reproducible local build](E1-Reproducible-local-build/E1.md) | Give a new contributor a working single-port Relay baseline and one repeatable verification command. |
| [E2 · Sessions, services and connections](E2-Sessions-services-and-connections/E2.md) | Make one session model authoritative across transport, user interfaces and history. |
| [E3 · Project configuration and dependencies](E3-Project-configuration-and-dependencies/E3.md) | Turn ports and named services into one predictable plan the host can review. |
| [E4 · Browser and terminal setup](E4-Browser-and-terminal-setup/E4.md) | Let a host create and launch the same reviewed session through a browser or an interactive terminal. |

### Share the development environment

| Epic | Outcome |
| --- | --- |
| [E5 · Multi-service gateway](E5-Multi-service-gateway/E5.md) | Serve a working frontend, API and live-update service together through one local session. |
| [E6 · Joining and choosing a destination](E6-Joining-and-choosing-a-destination/E6.md) | Let testers open the whole session, a named service or a port through equivalent joining methods. |
| [E7 · Ordinary TCP clients](E7-Ordinary-TCP-clients/E7.md) | Let a standard client talk to an explicitly selected TCP service while Relay displays useful transport activity. |
| [E8 · Service recovery and session lifecycle](E8-Service-recovery-and-session-lifecycle/E8.md) | Keep one sharing identity through development rebuilds and distinguish temporary loss from an intentional end. |

### Inspect each live connection

| Epic | Outcome |
| --- | --- |
| [E9 · Live host dashboard](E9-Live-host-dashboard/E9.md) | Show the actual connected clients and service availability in a compact, accessible host view. |
| [E10 · Browser and device capabilities](E10-Browser-and-device-capabilities/E10.md) | Determine what a consenting client can really report or control without changing the application under test. |
| [E11 · Connection inspector](E11-Connection-inspector/E11.md) | Help a host explain a single client failure from aligned transport, application and visual evidence. |
| [E12 · Independent controls and device comparison](E12-Independent-controls-and-device-comparison/E12.md) | Compare multiple clients and apply an allowed action to exactly one live connection. |

### Rewind and investigate a failure

| Epic | Outcome |
| --- | --- |
| [E13 · Synchronized recording](E13-Synchronized-recording/E13.md) | Preserve enough ordered evidence to reconstruct what multiple clients observed in one session. |
| [E14 · Live rewind and playback](E14-Live-rewind-and-playback/E14.md) | Move every diagnostic panel to one historical moment while the actual clients continue using the application. |
| [E15 · Markers, notes and tester comments](E15-Markers-notes-and-tester-comments/E15.md) | Make significant and user-reported moments easy to revisit after the application changes. |
| [E16 · Local history and search](E16-Local-history-and-search/E16.md) | Reopen local recordings and search exact evidence across sessions without a cloud dependency. |
| [E17 · Portable Replay export and import](E17-Portable-Replay-export-and-import/E17.md) | Share a transparent, self-contained recording another developer can inspect offline in read-only mode. |

### Offer Remote and paid services

| Epic | Outcome |
| --- | --- |
| [E18 · Remote sessions and reconnection](E18-Remote-sessions-and-reconnection/E18.md) | Reach an approved session outside the local network and survive temporary host internet loss. |
| [E19 · Accounts, subscriptions and offline access](E19-Accounts-subscriptions-and-offline-access/E19.md) | Apply commercial feature decisions consistently while preserving anonymous local sharing. |
| [E20 · Cloud history and retention](E20-Cloud-history-and-retention/E20.md) | Store and search eligible recordings across devices under explicit ownership and retention rules. |
| [E21 · Reusable aliases](E21-Reusable-aliases/E21.md) | Bind a memorable paid name to one live session or service while preserving temporary codes. |

### Collaborate and qualify the release

| Epic | Outcome |
| --- | --- |
| [E22 · Team workspaces and observers](E22-Team-workspaces-and-observers/E22.md) | Share live sessions and recorded evidence with authenticated teammates under explicit organisation roles. |
| [E23 · Control handoff](E23-Control-handoff/E23.md) | Allow teammates to control different live connections while ensuring a single current controller for each. |
| [E24 · Audit history](E24-Audit-history/E24.md) | Explain who changed Relay settings, access, ownership and stored evidence with an immutable action history. |
| [E25 · Compatibility, performance and release checks](E25-Compatibility-performance-and-release-checks/E25.md) | Measure the promises Relay makes and ship only the combinations demonstrated by reproducible journeys. |

## Beyond launch

The [product specification](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md#47-post-release-scope) reserves persistent background sessions, adding or removing services during a session, cross-session regression comparisons, semantic search and AI-assisted analysis for future work. Revisit these after the launch evidence is available.
