# E17-T3 · Rehearse cross-machine failure handoff

[Plan](../../README.md) · [E17 · Portable Replay export and import](../E17.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `tests/portability`, `docs/replay`

- [ ] Complete and verified

## Result to deliver

Prove a second developer can diagnose the same issue from the exported ZIP alone.

The public export is a ZIP of readable records and assets with versioned metadata. Standard network records are useful where supported. A recording may outlive its source application, so opening it cannot require the live gateway or remote services.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E17-T2 · Validate and open read-only imports](../E17-Task-2-Validate-and-open-read-only-imports/E17-Task-2.md) — Read a portable recording into an isolated history view with no live session capabilities.
- [E14-T3 · Verify synchronized comparison and live isolation](../../E14-Live-rewind-and-playback/E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md) — Reuse the common timeline in the comparison view and prove inspection cannot alter a live client.
- [E16-T3 · Navigate from search results to Replay](../../E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) — Make each result open the relevant connection, panel and exact historical moment.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Export the two-client missing-message fixture with a pinned report.
2. Copy only the archive into a fresh profile and open it offline.
3. Compare selected cursor, service, frame checksum, marker and request details between source and import.
4. Publish a walkthrough including absent optional assets.

## Worked example

Choose one marker, its associated screenshot and an HTTP response. Compare IDs, relative coordinates, rendered state and timestamp after import. Document any allowable precision differences instead of comparing formatted dates alone.

## Acceptance checks

- [ ] **Expected behaviour.** Recreate the failure explanation in the new profile and search within the imported evidence. The displayed event IDs and annotation position match the original.
- [ ] **Failure or boundary case.** Use a same-named live session and try navigating an imported control. Its identity stays isolated, zero commands reach a real client and no control is offered.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T4 · Qualify the offline local preview](../../E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md)

## Reference

[Product specification §§35–36](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/replay/src/bundle.ts)
