# SkyBook ChatGPT Work control room

## Normal operation

The published `origin/main` revision is the shared editorial baseline after fetching. Inspect other worktrees, open branches and uncommitted changes before editing rules or integrating club work. The Nishikawa benchmark is the `西川周作` entry in `data/clubs/urawa.json`; the written specification and acceptance checklist live in `docs/PLAYER_RESEARCH_PLAYBOOK.md`, with the executable gate in `scripts/research-quality.mjs`.

1. Open the SkyBook project and repository.
2. Ask: `Use $skybook-player-research and start the next SkyBook batch.`
3. The Work chat reads the queue, starts one batch, researches only those players, validates, commits, and stops.
4. Review the completion report. Then start another batch in the same chat or a new project chat.

## Useful commands

```bash
npm run research:summary
npm run research:next
npm run research:next -- --club=shimizu
npm run research:start -- --batch=shimizu-01
npm run research:validate -- --batch=shimizu-01
npm run research:complete -- --batch=shimizu-01
npm run research:fail -- --batch=shimizu-01 --note="Missing independent tactical sources"
npm run research:handoff -- --batch=shimizu-01
```

## Parallel Work chats

Run at most two or three research chats at once. Give each a different club and a separate Git worktree/branch. Do not run two batches for the same club simultaneously.

The progress index is normally read-only. Each club has its own mutable progress file, so independent club batches do not edit the same queue file.

## Definitions

- A roster file existing does not mean a club is complete.
- A batch is complete only when every named player passes `research:validate`.
- A club is complete only when all of its player batches are completed and full-club strict validation passes.
- Player status tags, portraits and residual coverage gaps are later scheduled stages.
- On changing the standard, run completed-batch validation again, log named remediation for failures, and retain the separate status-tag stage. A passing structural gate still needs editorial source review.
- The 2026-09-27 youth-range change applies retrospectively. `docs/YOUTH_RANGE_REMEDIATION.md` lists affected previously verified cards by club and batch; club chats own their JSON/progress edits. Keep these previously completed batches under review until their compressed rows pass validation. Do not merge professional or mixed registration rows.

## Mandatory final pre-air workflow (2026-12-05)

User authorization separates official appointment verification from historical referee card/penalty research. Identify the referee as early as official sources permit; then research history with competition, cutoff, sample, counting convention and direct sources. A not-yet-started match is no reason to delay those already historical figures. Explain partial samples and genuine source restrictions rather than manufacturing completeness.

Before a final match release: fetch current main, preserve other work, inspect the nine current sections through the user entry point, validate selected-player links and dated sources, resolve stale pending/TBD templates, and retain meaningful unknowns. Save the per-section human review and source limits in `preair_readiness`; run `npm run match:ready -- --file=data/matches/<file>.json` and `npm test`; publish conflict-safely, verify Pages and actual live content. Future preparation dossiers may remain non-final; do not use that distinction to avoid the mandatory final review before air.

`npm test` now runs the readiness gate for every explicitly final dossier. `npm run match:readiness -- --audit-all [--json]` audits archives without editing or pretending they meet the new schema. Historical findings and named remediation: `docs/MATCH_PREAIR_AUDIT_20261205.md`. Club queues and biography standards are unaffected; no batch status is changed by this audit. The workflow implementation lives in the separate `workflow/20261205-preair-gate` worktree/branch after the Dec 5 live match release.

The final review record also stores `reviewed_content_sha256` (dossier excluding `preair_readiness`) and `reviewed_renderer_sha256` (`match.js`). Read the values with `node scripts/match-readiness.mjs --file=data/matches/<file>.json --fingerprint` only after completing the manual review. These hashes do not verify facts; they invalidate stale completion records after an edit. Never refresh a fingerprint merely to make the gate green.
