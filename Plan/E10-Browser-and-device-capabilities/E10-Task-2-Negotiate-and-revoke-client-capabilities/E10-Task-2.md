# E10-T2 · Negotiate and revoke client capabilities

[Plan](../../README.md) · [E10 · Browser and device capabilities](../E10.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/capabilities`

- [ ] Complete and verified

## Result to deliver

Give each live connection a versioned capability set that the host can query and subscribe to.

Access varies by client, browser and permission. Transport activity alone is useful. An explicitly enabled browser adapter may supply higher detail. Keep the capability list accurate across grant, navigation, revocation and disconnect.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E10-T1 · Prove browser diagnostics on an unchanged app](../E10-Task-1-Prove-browser-diagnostics-on-an-unchanged-app/E10-Task-1.md) — Resolve D4 with an executable proof on one browser before promising screen, DOM or control support.
- [E2-T3 · Publish snapshots and resumable changes](../../E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) — Supply the single state reducer and subscription interface consumed by live views and recorders.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Separate observations from actions.
2. Model unsupported, available, denied and revoked states and publish changes using the connection lifecycle.
3. Default ordinary protocol clients to timing and transport status.
4. Accept additive capability names without implying support for an unknown action.
5. Recalculate on client replacement.

## Worked example

Begin with screen capture unavailable, grant it, then revoke it while network diagnostics stay available. Confirm the projection changes only that capability and any queued frame identifies the grant revision it came from.

## Acceptance checks

- [ ] **Expected behaviour.** Join two clients with different grants, revoke visual capture on one and observe exactly one update to its projection. Verify the other connection stays unchanged.
- [ ] **Failure or boundary case.** Supply an obsolete capability report after reconnect or a revoked grant during an action. The latest negotiated state governs availability and stale actions cannot complete.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E10-T3 · Deliver the supported browser adapter](../E10-Task-3-Deliver-the-supported-browser-adapter/E10-Task-3.md)
- [E12-T1 · Define a targeted live command protocol](../../E12-Independent-controls-and-device-comparison/E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md)
- [E13-T1 · Define the recording format and capture policy](../../E13-Synchronized-recording/E13-Task-1-Define-the-recording-format-and-capture-policy/E13-Task-1.md)

## Reference

[Product specification §§2, 17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/capabilities/src/index.ts)
