# E25-T5 · Qualify Remote and Teams for launch

[Plan](../../README.md) · [E25 · Compatibility, performance and release checks](../E25.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `release/launch`, `docs/support`

- [ ] Complete and verified

## Result to deliver

Verify the commercial and collaborative product across multiple clients after the local preview is stable.

This epic runs throughout development. Its early fixtures are available to other epics. The local preview and full launch have separate acceptance steps so paid infrastructure cannot become an accidental prerequisite of the first demo.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E25-T4 · Qualify the offline local preview](../E25-Task-4-Qualify-the-offline-local-preview/E25-Task-4.md) — Prove the six-month local target from a clean checkout and an upgrade using only bundled or cached resources.
- [E18-T3 · Resume remote sessions after an outage](../../E18-Remote-sessions-and-reconnection/E18-Task-3-Resume-remote-sessions-after-an-outage/E18-Task-3.md) — Recover from network loss while preserving the session, invitation and local recording boundary.
- [E19-T3 · Enforce paid features consistently offline and online](../../E19-Accounts-subscriptions-and-offline-access/E19-Task-3-Enforce-paid-features-consistently-offline-and-online/E19-Task-3.md) — Replace the development entitlement adapter with policy checks at the point of each paid operation.
- [E20-T3 · Apply quotas, retention and deletion](../../E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) — Make whole-session expiry and deletion reliable across manifests, objects, indexes and incomplete uploads.
- [E21-T3 · Add alias management to setup and sharing](../../E21-Reusable-aliases/E21-Task-3-Add-alias-management-to-setup-and-sharing/E21-Task-3.md) — Let hosts select or move an alias and see exactly where it currently leads.
- [E22-T3 · Share recordings, search and discussion within a team](../../E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md) — Let permitted teammates inspect the same retained timeline and participate in its comment threads.
- [E23-T3 · Verify races and controller recovery](../../E23-Control-handoff/E23-Task-3-Verify-races-and-controller-recovery/E23-Task-3.md) — Prove ownership remains exclusive during network loss and simultaneous actions.
- [E24-T3 · Build the audit viewer and retention lifecycle](../../E24-Audit-history/E24-Task-3-Build-the-audit-viewer-and-retention-lifecycle/E24-Task-3.md) — Provide an authorised view of action history and apply whole-session or account retention consistently.
- [E10-T4 · Connect an opt-in Android receiver](../../E10-Browser-and-device-capabilities/E10-Task-4-Connect-an-opt-in-Android-receiver/E10-Task-4.md) — Add a native receiver for supported Android devices with explicit capability reporting and permissions.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Exercise account changes, remote outage, cloud recovery, team-only access, shared search, alias takeover, handoff and retention.
2. Separate loopback simulation evidence from any authorized staging results.
3. Check every enabled feature against the policy matrix and document upgrades, support boundaries and rollback.

## Worked example

Pair every externally advertised journey with a verified target, version, evidence location and known limitation. Preserve a separate entry for any scenario that passed only with a local substitute or a simulated device.

## Acceptance checks

- [ ] **Expected behaviour.** Produce a release report mapping each launch promise to an environment, reproducible scenario and outcome. Verify free offline sharing again with all cloud dependencies unavailable.
- [ ] **Failure or boundary case.** Withdraw a team entitlement during a remote outage. After reconnect, access, aliases, billing state, history and audit agree with the authoritative decisions. Mark unverified external scenarios as pending.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

This is the final launch check. Its report is the release decision record.

## Reference

[Product specification §§46](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/testing/src/matrix-runner.ts)
