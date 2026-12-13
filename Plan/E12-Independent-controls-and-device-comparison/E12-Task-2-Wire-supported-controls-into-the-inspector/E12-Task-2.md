# E12-T2 · Wire supported controls into the inspector

[Plan](../../README.md) · [E12 · Independent controls and device comparison](../E12.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/controls`, `packages/browser-adapter/actions`

- [ ] Complete and verified

## Result to deliver

Let a host reload, navigate or interact with one consenting browser through the live inspector.

Commands must carry an explicit target and have an observable outcome. Acknowledgement alone proves receipt. A resulting state change is separate evidence. Historical views and ungranted actions have no live control path.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E12-T1 · Define a targeted live command protocol](../E12-Task-1-Define-a-targeted-live-command-protocol/E12-Task-1.md) — Specify the command lifecycle for reload, navigation and supported interaction actions.
- [E11-T2 · Build the live connection detail view](../../E11-Connection-inspector/E11-Task-2-Build-the-live-connection-detail-view/E11-Task-2.md) — Display the selected client’s screen, route, DOM, logs and request timeline according to available capabilities.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Display only supported actions.
2. Include target identity, pending state and an acknowledgement or failure message.
3. Require a current visual frame for positional clicks or taps and invalidate stale coordinates after navigation or resizing.
4. Implement the browser path and document platform-specific limits for native devices.

## Worked example

Bind a click to a specific viewport and frame ID. Navigate the client before dispatch and verify the action expires. Repeat from a new frame to prove that a deliberate fresh interaction succeeds.

## Acceptance checks

- [ ] **Expected behaviour.** Reload client A and interact with a fixture element on client B. Verify the other client’s state stays stable after each command.
- [ ] **Failure or boundary case.** Switch to historical mode, pause the session, deny permission or change the frame during an interaction. Block dispatch or return an explicit stale-state result.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E12-T3 · Compare independent client outcomes](../E12-Task-3-Compare-independent-client-outcomes/E12-Task-3.md)
- [E23-T2 · Expose control requests and handoff in the UI](../../E23-Control-handoff/E23-Task-2-Expose-control-requests-and-handoff-in-the-UI/E23-Task-2.md)

## Reference

[Product specification §§17–20, 40](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
