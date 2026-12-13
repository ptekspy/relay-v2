# E22-T3 · Share recordings, search and discussion within a team

[Plan](../../README.md) · [E22 · Team workspaces and observers](../E22.md) · [Contributor guide](../../Working-on-a-task.md)

**Release** · Full launch

**Proposed work area** · `apps/host/team-history`, `packages/teams/history`

- [ ] Complete and verified

## Result to deliver

Let permitted teammates inspect the same retained timeline and participate in its comment threads.

Hosts, observers and consumers are distinct. An observer can watch without consuming a host seat. Public consumers may remain anonymous, whereas team-only access requires current membership. Shared data always belongs to a specific organisation.

## Before you start

Use the outputs below from the current branch or a verified equivalent. If an output is missing, follow its link to the unfinished prerequisite. A documented fixture can support parallel development while integration is pending.

- [E22-T2 · Implement team-only joining and live observation](../E22-Task-2-Implement-team-only-joining-and-live-observation/E22-Task-2.md) — Apply team membership consistently to session setup, joining and host-side observation.
- [E20-T3 · Apply quotas, retention and deletion](../../E20-Cloud-history-and-retention/E20-Task-3-Apply-quotas-retention-and-deletion/E20-Task-3.md) — Make whole-session expiry and deletion reliable across manifests, objects, indexes and incomplete uploads.
- [E15-T3 · Anchor tester threads to captured evidence](../../E15-Markers-notes-and-tester-comments/E15-Task-3-Anchor-tester-threads-to-captured-evidence/E15-Task-3.md) — Make a tester’s report visible to the host immediately and preserve the original context for Replay.

Consult the [decision register](../../Decisions.md) for unsettled behaviour. Locate existing equivalents of the proposed work area before creating new modules.

## Implementation steps

1. Apply organisation scope at listing, search, frame read, comment and export boundaries.
2. Preserve original author attribution and reply ordering.
3. Show the active organisation and access state before opening a recording.
4. Define behaviour when a team expires or an account changes organisation.

## Worked example

Start a long frame read while switching team context. Even if the earlier network request completes, its result must be discarded before rendering. Repeat for a pending comment and an export request.

## Acceptance checks

- [ ] **Expected behaviour.** Two team members open the same cursor and exchange comments. Search returns identical authorised results and a separate team sees none.
- [ ] **Failure or boundary case.** Revoke membership during playback and switch organisations while results are loading. Clear stale views, refuse subsequent writes and retain history under the correct owner.

## Evidence and handoff

Add a repeatable regression check for the example. Record the command, environment and observed result for both acceptance checks. Where a device or provider was simulated, identify it in the evidence. Mark the task complete after integration and link the change or evidence here. Report any changed interface to the owners of dependent tasks.

### Direct dependants

- [E24-T2 · Persist audit events with product actions](../../E24-Audit-history/E24-Task-2-Persist-audit-events-with-product-actions/E24-Task-2.md)
- [E25-T5 · Qualify Remote and Teams for launch](../../E25-Compatibility-performance-and-release-checks/E25-Task-5-Qualify-Remote-and-Teams-for-launch/E25-Task-5.md)

## Reference

[Product specification §§39, 41, 48](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/PRODUCT_SPECIFICATION.md) · [Use-case catalogue](https://github.com/ptekspy/relay/blob/684be02766b3a34e729116b9a57dfa22b5f16dc7/docs/USER_JOURNEYS.md)
