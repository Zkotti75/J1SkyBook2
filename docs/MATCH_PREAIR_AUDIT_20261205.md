# Match pre-air retrospective audit — 2026-12-05

Baseline: `06a28d733f4d37df05fe805bddeb83143ffff6c0`; audited in isolated `workflow/20261205-preair-gate` worktree with the new gate and the completed Dec 5 review metadata. Historical match data, player cards and club queues were not edited.

Read-only audit: 16 dossiers × 9 sections = 144 core page renders; 1 PASS, 15 REVIEW. Optional cup is scanned where present. PASS means the structural final-readiness checks pass, not independent biography/source verification.

Run: `npm run match:readiness -- --audit-all --json`. This audit inspects alternative per-selection source fields and existing referee prose before reporting gaps. A legacy schema finding does not mean historical figures or appointments were never researched. No retroactive final declarations, label changes or blanket source-verification claims were made.

| Match dossier | Status | Stale-template sections | Referee history | Other findings |
| --- | --- | ---: | --- | --- |
| `2026-10-11-chiba-nagasaki.json` | REVIEW | 6 | no structured history | OFFICIAL_APPOINTMENT:1, OFFICIAL_SELECTION:2 |
| `2026-10-18-machida-fukuoka.json` | REVIEW | 6 | no structured history | OFFICIAL_APPOINTMENT:1, OFFICIAL_SELECTION:2 |
| `2026-10-21-kawasaki-kobe.json` | REVIEW | 6 | no structured history | OFFICIAL_APPOINTMENT:1 |
| `2026-10-24-kashima-kashiwa.json` | REVIEW | 6 | no structured history | OFFICIAL_APPOINTMENT:1 |
| `2026-10-25-kawasaki-okayama.json` | REVIEW | 6 | no structured history | OFFICIAL_APPOINTMENT:1 |
| `2026-10-31-kashima-cerezo-osaka.json` | REVIEW | 7 | 4 existing narrative claims; structured scope review | — |
| `2026-11-01-machida-gamba-osaka.json` | REVIEW | 5 | 2 existing narrative claims; structured scope review | OFFICIAL_SELECTION:2 |
| `2026-11-01-yokohama-fm-kawasaki.json` | REVIEW | 6 | 2 existing narrative claims; structured scope review | OFFICIAL_SELECTION:2 |
| `2026-11-07-fc-tokyo-kashima.json` | REVIEW | 0 | 2 existing narrative claims; structured scope review | — |
| `2026-11-08-machida-hiroshima.json` | REVIEW | 1 | 1 existing narrative claims; structured scope review | — |
| `2026-11-11-kobe-machida.json` | REVIEW | 3 | 1 existing narrative claims; structured scope review | — |
| `2026-11-15-kashiwa-kawasaki.json` | REVIEW | 3 | no structured history | OFFICIAL_APPOINTMENT:1 |
| `2026-11-21-hiroshima-yokohama-fm.json` | REVIEW | 7 | no structured history | — |
| `2026-11-25-nagasaki-kawasaki.json` | REVIEW | 7 | 2 existing narrative claims; structured scope review | — |
| `2026-11-28-kashiwa-hiroshima.json` | REVIEW | 5 | 2 existing narrative claims; structured scope review | — |
| `2026-12-05-urawa-nagoya.json` | PASS | 0 | structured scoped statistics | — |

## Named remediation — Match Info role

Each REVIEW dossier above is a named backlog item. Before reuse on air, its assigned match editor must review the listed source/schema gaps and stale template sections against authoritative sources, record all nine checks, and run the final gate. Existing historical prose must be source-read before any statistical migration; never manufacture totals or change a player label to pass. Old unannounced/predicted squads remain historical preparation records, not invented confirmed lineups. Preserve other active sessions and refresh main first.

- `2026-10-11-chiba-nagasaki.json`: source/schema review `OFFICIAL_APPOINTMENT, OFFICIAL_SELECTION`; stale sections: info, availability, rotation, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-10-18-machida-fukuoka.json`: source/schema review `OFFICIAL_APPOINTMENT, OFFICIAL_SELECTION, REFEREE_HISTORY_SCOPE`; stale sections: info, availability, rotation, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-10-21-kawasaki-kobe.json`: source/schema review `OFFICIAL_APPOINTMENT, REFEREE_HISTORY_SCOPE`; stale sections: info, availability, rotation, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-10-24-kashima-kashiwa.json`: source/schema review `OFFICIAL_APPOINTMENT, REFEREE_HISTORY_SCOPE`; stale sections: info, availability, rotation, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-10-25-kawasaki-okayama.json`: source/schema review `OFFICIAL_APPOINTMENT, REFEREE_HISTORY_SCOPE`; stale sections: info, availability, rotation, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-10-31-kashima-cerezo-osaka.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: info, availability, rotation, comparison, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-01-machida-gamba-osaka.json`: source/schema review `OFFICIAL_SELECTION, REFEREE_HISTORY_SCOPE`; stale sections: availability, rotation, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-01-yokohama-fm-kawasaki.json`: source/schema review `OFFICIAL_SELECTION, REFEREE_HISTORY_SCOPE`; stale sections: availability, rotation, preview, quotes, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-07-fc-tokyo-kashima.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: none detected. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-08-machida-hiroshima.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-11-kobe-machida.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: availability, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-15-kashiwa-kawasaki.json`: source/schema review `OFFICIAL_APPOINTMENT, REFEREE_HISTORY_SCOPE`; stale sections: info, rotation, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-21-hiroshima-yokohama-fm.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: info, availability, comparison, preview, quotes, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-25-nagasaki-kawasaki.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: info, availability, comparison, preview, quotes, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.
- `2026-11-28-kashiwa-hiroshima.json`: source/schema review `REFEREE_HISTORY_SCOPE`; stale sections: availability, comparison, preview, analytics, players. Owner: Match Info, when this archived dossier is next assigned; no automatic research/publication scheduled.

## Current match evidence and limitations

Dec 5 `06a28d7`: 85 tests passed; Pages run `47473567417` validate/deploy both succeeded; live JSON byte-identical and all nine actual browser sections plus cup inspected. Forty selected card links and six officials confirmed. No stale generic research placeholders remained. New workflow: 93 tests passed; the explicit final gate passes all nine sections with zero findings. Deployment is verified separately.

Concrete limits retained: today’s absence reasons for Katayama, Izumi and Koda were not announced; Fujii return date not announced; referee penalty figure is a transparently attributed secondary six-match sample; Oct 31 referee handover is excluded from full-match rates; weather is forecast and training loads are not public. Seven nonselected identity cards retain incomplete biography labels.

The separate pre-existing full-club strict validation workflow fails in Urawa biography checks; this change neither weakens that gate nor claims completed player research. Production Pages uses npm test and its validation/deploy results are checked separately.
