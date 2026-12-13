# E20-T3 · Apply quotas, retention and deletion

[Plan](../../README.md) · [E20 · Cloud history and retention](../E20.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `packages/cloud-store/retention`

- [ ] Complete and verified

## Result to deliver

Make whole-session expiry and deletion reliable across manifests, objects, indexes and incomplete uploads.

Cloud history extends the portable recording model. A local-only choice keeps evidence on the host. Use storage adapters with synthetic data for development and make quotas and retention durations configurable.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E20-T2 · Open and search cloud history](../E20-Task-2-Open-and-search-cloud-history/E20-Task-2.md) — Give authorized devices the same evidence navigation they have in local history.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Define retention policy inputs, quota accounting and an idempotent cleanup job.
2. Mark removal before deleting derived content and retry interrupted cleanup.
3. Respect shared references and distinguish user-managed local copies from cloud copies.
4. Surface storage use and expected expiry in the library.

## Worked example

Create an expired session, an active session and an incomplete transfer for the expired one. Run cleanup twice and compare object references and billed storage with a direct inventory.

## Acceptance checks

- [ ] **Expected behaviour.** Advance the test clock across expiry and rerun cleanup. Removed sessions vanish from search and direct reads while another owner’s data remains intact.
- [ ] **Failure or boundary case.** Race expiry with a resumed upload and simulate a failed object deletion. No removed session reappears, retries finish and quota totals converge to the measured retained data.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E22-T3 · Share recordings, search and discussion within a team](../../E22-Team-workspaces-and-observers/E22-Task-3-Share-recordings-search-and-discussion-within-a-team/E22-Task-3.md)
- [E24-T3 · Build the audit viewer and retention lifecycle](../../E24-Audit-history/E24-Task-3-Build-the-audit-viewer-and-retention-lifecycle/E24-Task-3.md)
- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§34, 37, 49](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Predecessor reference](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/packages/relay/recording/src/storage.ts)
