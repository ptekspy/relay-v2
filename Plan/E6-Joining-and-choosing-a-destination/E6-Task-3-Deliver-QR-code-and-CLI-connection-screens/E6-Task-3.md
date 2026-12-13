# E6-T3 · Deliver QR, code and CLI connection screens

[Plan](../../README.md) · [E6 · Joining and choosing a destination](../E6.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/host/join`, `apps/cli/join`

- [ ] Complete and verified

## Result to deliver

Publish the approved destinations consistently to browser, mobile and command-line users.

A session code lives until intentional shutdown. A selector can determine where the client lands, while the access policy controls what the client may use. The meaning of a service suffix and the whole-session landing screen require explicit product decisions.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E6-T2 · Issue and resolve session invitations](../E6-Task-2-Issue-and-resolve-session-invitations/E6-Task-2.md) — Implement the agreed selector contract and the lifetime of an ephemeral code.
- [E4-T2 · Implement the interactive terminal wizard](../../E4-Browser-and-terminal-setup/E4-Task-2-Implement-the-interactive-terminal-wizard/E4-Task-2.md) — Provide a keyboard-driven setup and service editor, including `relay create-service` and `--no-browser`.
- [E4-T3 · Implement the browser wizard and offline shell](../../E4-Browser-and-terminal-setup/E4-Task-3-Implement-the-browser-wizard-and-offline-shell/E4-Task-3.md) — Build the local browser experience using bundled assets and the shared setup state.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Generate QR content, a readable code and copyable commands from one serialized invitation.
2. Provide runner variants for supported package managers and a usable text alternative.
3. Show the current destination and scope beside each option.
4. Wire the result of setup to a real gateway and distinguish pending, active, paused and expired invitations.

## Worked example

Use an invite for a service with two ports and one visual default. Validate the landing state in the browser, then compare the endpoint information in the terminal. Ensure copied commands preserve a service name containing allowed punctuation.

## Acceptance checks

- [ ] **Expected behaviour.** Decode a rendered QR in a test and compare its destination with a typed code and a copied command. Open the served page from two isolated browser contexts.
- [ ] **Failure or boundary case.** Exercise an unavailable clipboard, terminal without QR support and session shutdown during display. Keep keyboard and text paths usable and retire stale joining instructions.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md)
- [E10-T4 · Connect an opt-in Android receiver](../../E10-Browser-and-device-capabilities/E10-Task-4-Connect-an-opt-in-Android-receiver/E10-Task-4.md)
- [E18-T2 · Deliver remote routing and hosted setup](../../E18-Remote-sessions-and-reconnection/E18-Task-2-Deliver-remote-routing-and-hosted-setup/E18-Task-2.md)

## Reference

[Product specification §§6, 14–16, 41](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/cli/src/session.ts)
