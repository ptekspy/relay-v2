# E12-T1 · Define a targeted live command protocol

[Plan](../../README.md) · [E12 · Independent controls and device comparison](../E12.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/control`

- [ ] Complete and verified

## Result to deliver

Specify the command lifecycle for reload, navigation and supported interaction actions.

Commands must carry an explicit target and have an observable outcome. Acknowledgement alone proves receipt. A resulting state change is separate evidence. Historical views and ungranted actions have no live control path.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E10-T2 · Negotiate and revoke client capabilities](../../E10-Browser-and-device-capabilities/E10-Task-2-Negotiate-and-revoke-client-capabilities/E10-Task-2.md) — Give each live connection a versioned capability set that the host can query and subscribe to.
- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) — Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Give every command an ID, connection ID, capability revision, deadline and requested action.
2. Recheck the current session state and controller before dispatch.
3. Model accepted, applied, declined, interrupted and unknown outcomes.
4. Provide an ownership interface with the host as the initial controller and a future team adapter.

## Worked example

Deliver one action twice after the first acknowledgement is delayed. The receiver can remember its command ID for a bounded interval. Define the outcome once that interval expires so retries never imply guaranteed execution.

## Acceptance checks

- [ ] **Expected behaviour.** Use two fake clients and deliver a duplicate command. Exactly one permitted client performs the action once, and the host sees its result.
- [ ] **Failure or boundary case.** Revoke a capability or disconnect between dispatch and acknowledgement. Report the uncertainty and prevent a stale retry from changing another connection.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E10-T4 · Connect an opt-in Android receiver](../../E10-Browser-and-device-capabilities/E10-Task-4-Connect-an-opt-in-Android-receiver/E10-Task-4.md)
- [E12-T2 · Wire supported controls into the inspector](../E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md)
- [E23-T1 · Implement per-connection ownership transitions](../../E23-Control-handoff/E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md)

## Reference

[Product specification §§17–20, 40](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
