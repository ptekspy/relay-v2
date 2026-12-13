# E4-T2 · Implement the interactive terminal wizard

[Plan](../../README.md) · [E4 · Browser and terminal setup](../E4.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/cli/setup`

- [ ] Complete and verified

## Result to deliver

Provide a keyboard-driven setup and service editor, including `relay create-service` and `--no-browser`.

Local sharing works offline and without registration. Both interfaces consume the same plan and approval state. Hosted setup and paid checks arrive through adapters. Saving configuration and starting a session are separate user actions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E4-T1 · Model the setup and approval flow](../E4-Task-1-Model-the-setup-and-approval-flow/E4-Task-1.md) — Define the states from discovering configuration through approval, session launch and the connection screen.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Guide the host through service name, ports, dependencies, default destination and policy.
2. Validate each field and present the final resolution.
3. Save a single service atomically while preserving unrelated entries.
4. Detect concurrent edits before replacing the configuration.
5. Connect the terminal launch action to the shared setup model and expose copyable joining instructions once available.

## Worked example

Drive the terminal through a pseudo-terminal or equivalent input harness. Capture the change to `relay.config.json` and check semantic equality for all untouched services. Ensure a noninteractive invocation gives an actionable result instead of hanging for input.

## Acceptance checks

- [ ] **Expected behaviour.** In a temporary project, create two services in separate runs, change one default, then launch the saved selection with no browser process. Verify the other service is intact.
- [ ] **Failure or boundary case.** Cancel halfway, simulate an unwritable file and change the file externally during editing. Keep the last valid document and explain how to retry.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E6-T3 · Deliver QR, code and CLI connection screens](../../E6-Joining-and-choosing-a-destination/E6-Task-3-Deliver-QR-code-and-CLI-connection-screens/E6-Task-3.md)
- [E9-T3 · Verify dashboard parity during lifecycle changes](../../E9-Live-host-dashboard/E9-Task-3-Verify-dashboard-parity-during-lifecycle-changes/E9-Task-3.md)

## Reference

[Product specification §§4–7, 12–13](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/ui/App.tsx)
