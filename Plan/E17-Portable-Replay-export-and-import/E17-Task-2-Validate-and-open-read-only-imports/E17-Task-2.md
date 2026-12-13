# E17-T2 · Validate and open read-only imports

[Plan](../../README.md) · [E17 · Portable Replay export and import](../E17.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/import`, `apps/host/import`

- [ ] Complete and verified

## Result to deliver

Read a portable recording into an isolated history view with no live session capabilities.

The public export is a ZIP of readable records and assets with versioned metadata. Standard network records are useful where supported. A recording may outlive its source application, so opening it cannot require the live gateway or remote services.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E17-T1 · Specify and write a portable ZIP](../E17-Task-1-Specify-and-write-a-portable-ZIP/E17-Task-1.md) — Export a consistent recording boundary as inspectable files with a versioned manifest.
- [E14-T1 · Reconstruct state at an arbitrary cursor](../../E14-Live-rewind-and-playback/E14-Task-1-Reconstruct-state-at-an-arbitrary-cursor/E14-Task-1.md) — Provide a deterministic read-only projection for any supported event or timestamp in a recording.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Validate archive layout, size limits, manifest version, checksums and references before exposing data.
2. Read content as inert records, preserve original event IDs and use a separate local import ID on collisions.
3. Connect to the replay reader through a read-only adapter.
4. Dispose of temporary data on cancellation.

## Worked example

Import a ZIP whose session ID equals an active ID. Preserve the original identity as metadata but isolate its catalogue entry and cursor. Verify the resulting panels use only the archive reader.

## Acceptance checks

- [ ] **Expected behaviour.** Open an archive with the gateway stopped and network unavailable. Navigate its timeline, notes and screenshots while the host’s live-session list remains unchanged.
- [ ] **Failure or boundary case.** Test truncated archives, invalid paths, excessive expanded size and an unsupported version. Return a clear reason, preserve the previously open view and leave no partial catalogue entry.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E17-T3 · Rehearse cross-machine failure handoff](../E17-Task-3-Rehearse-cross-machine-failure-handoff/E17-Task-3.md)

## Reference

[Product specification §§35–36](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/bundle.ts)
