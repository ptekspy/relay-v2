# E4-T3 · Implement the browser wizard and offline shell

[Plan](../../README.md) · [E4 · Browser and terminal setup](../E4.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/setup`

- [ ] Complete and verified

## Result to deliver

Build the local browser experience using bundled assets and the shared setup state.

Local sharing works offline and without registration. Both interfaces consume the same plan and approval state. Hosted setup and paid checks arrive through adapters. Saving configuration and starting a session are separate user actions.

The public homepage has its own [intro task](../E4-Task-4-Preserve-the-homepage-intro/E4-Task-4.md) and [visual reference](../../references/homepage/README.md). Keep direct setup usable without the simulated intro.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E4-T1 · Model the setup and approval flow](../E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) — Define the states from discovering configuration through approval, session launch and the connection screen.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Provide accessible controls for service selection, policy review, approval and cancellation.
2. Show the list of included endpoints and highlight any change to remote visibility or storage.
3. Render pending, unavailable and upgrade states from the adapter.
4. Support a hosted entry when available with a clear route back to bundled local setup.
5. Preserve user input across recoverable failures.

## Worked example

Use a local page served with external requests blocked. Select two services and deny a paid choice. Verify that correcting the choice preserves both selections, returns focus to the relevant field and reaches the connection screen.

## Acceptance checks

- [ ] **Expected behaviour.** Complete the same setup fixture by keyboard in the browser and compare the launch request with the terminal fixture. Repeat offline with network requests limited to loopback.
- [ ] **Failure or boundary case.** Refresh during setup, deny a requested capability and disconnect cloud availability. Show the actual launch state and prevent repeated approval from creating duplicate sessions.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E6-T3 · Deliver QR, code and CLI connection screens](../../E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md)

## Reference

[Product specification §§4–7, 12–13](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/ui/App.tsx)
