# E4-T1 · Model the setup and approval flow

[Plan](../../README.md) · [E4 · Browser and terminal setup](../E4.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `packages/setup`

- [ ] Complete and verified

## Result to deliver

Define the states from discovering configuration through approval, session launch and the connection screen.

Local sharing works offline and without registration. Both interfaces consume the same plan and approval state. Hosted setup and paid checks arrive through adapters. Saving configuration and starting a session are separate user actions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E3-T3 · Resolve and explain session policy](../../E3-Project-configuration-and-dependencies/E3-Task-3-Resolve-and-explain-session-policy/E3-Task-3.md) — Produce the final mode, Replay, storage and access settings with a reason for each choice.
- [E2-T3 · Publish snapshots and resumable changes](../../E2-Sessions-services-and-connections/E2-Task-3-Publish-snapshots-and-resumable-changes/E2-Task-3.md) — Supply the single state reducer and subscription interface consumed by live views and recorders.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Use one state model for both clients.
2. Add bounded cloud availability detection, an offline local path and an interface for entitlement results.
3. Invalidate approval whenever the resolved exposure changes.
4. Give a complete saved configuration a short path to launch using its previously approved settings.
5. Return explicit cancel and retry outcomes.

## Worked example

Use a fake launcher that resolves after a controlled delay. Approve plan revision 1, edit its port during the pending operation and inspect the resulting session. The UI must identify the exact approved revision even when a later draft exists.

## Acceptance checks

- [ ] **Expected behaviour.** Feed identical actions to browser and terminal adapters using a fake launcher. Both yield one approved launch request and the same summary.
- [ ] **Failure or boundary case.** Simulate a cloud timeout, a changed port during approval and two rapid submissions. Local remains usable, stale approvals expire and a session starts at most once.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E4-T2 · Implement the interactive terminal wizard](../E4-Task-2-Implement-the-interactive-terminal-wizard/E4-Task-2.md)
- [E4-T3 · Implement the browser wizard and offline shell](../E4-Task-3-Implement-the-browser-wizard-and-offline-shell/E4-Task-3.md)
- [E19-T2 · Integrate accounts and subscription changes](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md)

## Reference

[Product specification §§4–7, 12–13](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/ui/App.tsx)
