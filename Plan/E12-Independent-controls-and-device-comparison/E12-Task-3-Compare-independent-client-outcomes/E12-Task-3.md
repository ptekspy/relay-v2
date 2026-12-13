# E12-T3 · Compare independent client outcomes

[Plan](../../README.md) · [E12 · Independent controls and device comparison](../E12.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/compare`, `tests/compare`

- [ ] Complete and verified

## Result to deliver

Show two or more connections against the same operation so a developer can identify a device-specific difference.

Commands must carry an explicit target and have an observable outcome. Acknowledgement alone proves receipt. A resulting state change is separate evidence. Historical views and ungranted actions have no live control path.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E11-T3 · Trace a failure across services](../../E11-Connection-inspector/E11-Task-3-Trace-a-failure-across-services/E11-Task-3.md) — Provide a trace view that follows one observed application operation between the frontend, API and update service.
- [E12-T2 · Wire supported controls into the inspector](../E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md) — Let a host reload, navigate or interact with one consenting browser through the live inspector.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Allow selecting clients and pinning one observed event.
2. Compare delivery time, route, error and visual evidence where available.
3. Preserve per-client capabilities, independent navigation and current selection.
4. Use a compact list on narrow screens and accessible names for every target-specific control.

## Worked example

Select desktop and mobile profiles, then add a basic transport client. Compare one message ID at a time. Separate evidence of delivery from evidence of rendering even when both occur within the same displayed second.

## Acceptance checks

- [ ] **Expected behaviour.** Trigger one broadcast in the chat fixture. Show receipt on both clients and display on only one, then open the failing client’s inspector at the matching event.
- [ ] **Failure or boundary case.** Add a transport-only client and disconnect another while comparing. Missing evidence stays visibly unknown and a disappearing pane never retargets an action.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E14-T3 · Verify synchronized comparison and live isolation](../../E14-Live-rewind-and-playback/E14-Task-3-Verify-synchronized-comparison-and-live-isolation/E14-Task-3.md)

## Reference

[Product specification §§17–20, 40](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
