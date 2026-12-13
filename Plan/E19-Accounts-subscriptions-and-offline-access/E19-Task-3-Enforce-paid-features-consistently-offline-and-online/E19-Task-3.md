# E19-T3 · Enforce paid features consistently offline and online

[Plan](../../README.md) · [E19 · Accounts, subscriptions and offline access](../E19.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/entitlements`, `apps/host/settings`

- [ ] Complete and verified

## Result to deliver

Replace the development entitlement adapter with policy checks at the point of each paid operation.

Remote access, Replay and persisted comments are paid capabilities in the product vision. Plan names, prices, quotas and the offline grace period need explicit product ownership. Use synthetic accounts and provider events in development.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E19-T2 · Integrate accounts and subscription changes](../E19-Task-2-Integrate-accounts-and-subscription-changes/E19-Task-2.md) — Provide a provider-independent account and subscription service for hosts and optional identified consumers.
- [E13-T3 · Write and recover bounded recordings](../../E13-Synchronized-recording/E13-Task-3-Write-and-recover-bounded-recordings/E13-Task-3.md) — Capture the live session to bounded, recoverable local segments and finish with a consistent manifest.
- [E15-T3 · Anchor tester threads to captured evidence](../../E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) — Make a tester’s report visible to the host immediately and preserve the original context for Replay.
- [E16-T3 · Navigate from search results to Replay](../../E16-Local-history-and-search/E16-Task-3-Navigate-from-search-results-to-Replay/E16-Task-3.md) — Make each result open the relevant connection, panel and exact historical moment.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Apply the offline decision and reason codes to recording, persistence, comments and history.
2. Expose a common check for Remote, cloud, aliases and Teams.
3. Explain how to regain access in both interfaces.
4. Handle policy changes while a recording is active, preserving the last valid segment.

## Worked example

Test a machine that has never contacted the provider and one at the precise offline expiry boundary. Check local transport and paid Replay independently. Include reason codes that both the CLI and browser can display.

## Acceptance checks

- [ ] **Expected behaviour.** Exercise every row in the decision matrix at the UI and service boundary. Verify free local sharing continues after subscription expiry or internet loss.
- [ ] **Failure or boundary case.** Change plan mid-write and restore a stale cached decision. No new unapproved capture starts and the documented behaviour for existing recordings is preserved.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E20-T1 · Upload replay segments and commit cloud manifests](../../E20-Cloud-history-and-retention/E20-Task-1-Upload-replay-segments-and-commit-cloud-manifests/E20-Task-1.md)
- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§2, 25, 48–49](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/billing/src/entitlements.ts)
