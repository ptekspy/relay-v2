# E23-T2 · Expose control requests and handoff in the UI

[Plan](../../README.md) · [E23 · Control handoff](../E23.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/host/handoff`

- [ ] Complete and verified

## Result to deliver

Give the host and observers a clear target-specific way to request, grant, decline and reclaim control.

Control is independent per connection and subordinate to current membership, device capability and host authority. The host can reclaim control immediately. Observation and historical playback confer no live authority.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E23-T1 · Implement per-connection ownership transitions](../E23-Task-1-Implement-per-connection-ownership-transitions/E23-Task-1.md) — Make request, grant, refuse, release and host reclaim atomic transitions with a monotonically increasing revision.
- [E12-T2 · Wire supported controls into the inspector](../../E12-Independent-controls-and-device-comparison/E12-Task-2-Wire-supported-controls-into-the-inspector/E12-Task-2.md) — Let a host reload, navigate or interact with one consenting browser through the live inspector.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Show the current controller, pending requests and available actions beside the connection.
2. Require the action to name the device and participant.
3. Update from authoritative events after reconnect and include keyboard and screen-reader feedback.
4. Keep historical and unsupported views read-only.

## Worked example

Show pending requests beside the exact device. Have two participants with the same display label request control. Preserve distinct actor IDs and give the controller enough context to identify the intended recipient.

## Acceptance checks

- [ ] **Expected behaviour.** Use three isolated profiles to request, grant and reclaim control while a second client continues independently. All profiles agree after each transition.
- [ ] **Failure or boundary case.** Resolve a request in another tab, disconnect the controller and change capability. Pending states clear and no action migrates to a newly selected device.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E23-T3 · Verify races and controller recovery](../E23-Task-3-Verify-races-and-controller-recovery/E23-Task-3.md)

## Reference

[Product specification §§40](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
