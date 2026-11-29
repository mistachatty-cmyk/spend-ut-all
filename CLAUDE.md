<!-- LOK-DEPLOYMENT-APPROVAL:START -->
## Deployment approval - read on every visit

Eric's current rule (2026-11-29), for every AI: build and test, then ask for confirmation before deploying the finished batch. Read [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md) before work and again before publishing. No production/preview deployments, promotions, release tags or publishing workflows without fresh, explicit approval for this batch. Earlier permission does not carry forward. "Continue", "push" and "merge" do not mean "deploy". Coordinate updates as a group; keep automatic deployments off. This rule supersedes older shipping instructions. This policy-only rollout authorizes GitHub notes/guards, not an app deployment.
<!-- LOK-DEPLOYMENT-APPROVAL:END -->

# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Branding

The in-game currency/brand name is always spelled **LOK** (all capitals) in any
user-facing text — UI copy, button labels, messages, docs. Never write it as "Lok"
or "lock".

This does not apply to TypeScript/React identifiers that happen to start with
those letters as normal mixed-case naming (e.g. `LokDexPanel`, `LokPetDefinition`,
`lokRuntime`) — those are fine as they are.
