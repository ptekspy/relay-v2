# E9-T3 · Verify dashboard parity during lifecycle changes

[Plan](../../README.md) · [E9 · Live host dashboard](../E9.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Local preview

**Proposed work area** · `apps/cli/status`, `tests/dashboard`

- [ ] Complete and verified

## Result to deliver

Make service and consumer status understandable in a terminal-only session and confirm both host surfaces agree.

The original dashboard starts with sample phones. In v2 every card must be attributable to a live connection in the current session. Service health and consumer presence are different signals. A disconnected dashboard has stale information until it resynchronizes.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E9-T2 · Connect the dashboard to the running gateway](../E9-Task-2-Connect-the-dashboard-to-the-running-gateway/E9-Task-2.md) — Replace static cards with the live projection and provide navigation into one connection at a time.
- [E8-T3 · Implement pause, resume and graceful shutdown](../../E8-Service-recovery-and-session-lifecycle/E8-Task-3-Implement-pause-resume-and-graceful-shutdown/E8-Task-3.md) — Give hosts explicit lifecycle controls and let consumers tell a pause from a lost connection or final shutdown.
- [E4-T2 · Implement the interactive terminal wizard](../../E4-Browser-and-terminal-setup/E4-Task-2-Implement-the-interactive-terminal-wizard/E4-Task-2.md) — Provide a keyboard-driven setup and service editor, including `relay create-service` and `--no-browser`.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Reuse the projection for terminal status and lifecycle actions.
2. Show service-level waiting separately from session-level pause and end.
3. Keep the selected client or explain its departure.
4. Maintain readable output in a narrow terminal and include keyboard navigation, clear focus and a text equivalent for status colours.

## Worked example

Replay the same state fixture into both views and compare labels and counts. A narrow terminal can collapse details behind a selection action. The end reason and current availability still need to be discoverable.

## Acceptance checks

- [ ] **Expected behaviour.** Record terminal and browser state before pause, after resume and after a client leaves. Verify the two surfaces report the same IDs and availability.
- [ ] **Failure or boundary case.** Disconnect the terminal and restart one upstream. On return the terminal resynchronizes even if browser state advanced several transitions while it was away.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E25-T4 · Qualify the offline local preview](../../E25-Compatibility-performance-and-release-checks/E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md)

## Reference

[Product specification §§17–19](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/apps/relay/local-web/app/manage/%5Bid%5D/page.tsx)
