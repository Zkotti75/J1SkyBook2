# Live Room pitch prototype — isolated review

Baseline: production `55187ff89a85a93cdf65c94dcaca3527a332ab2f`. Branch `live-room/pitch-preview-20261219`. No main update, Pages deployment, permanent-card edit, dossier edit, renderer fingerprint change, or storage key change.

List is the default. Existing starting XI/full bench, manual selection, quick cards, separate actual substitution form, reset/undo and fixture-local persistence remain available. Pitch is an additional panel; List remains below it. Swap Ends changes both x and y to 100 minus their canonical value; text remains upright and club/player ownership unchanged. Substitution events replace the occupant of the outgoing player's original slot, so incoming players inherit the current displayed position after either orientation. Events never rewrite the starting XI.

No current fixture was supplied with verified individual coordinate data. An optional `teams[club].lineup.pitch_positions` adapter requires `{kind:'official',verification_status:'verified',label,source:{url,checked_at,publisher_type:'official'},slots:[{player,x,y}]}` with exactly the selected eleven stable club/player keys, distinct finite coordinates within 5–95. The metadata gate is not independent source verification; an editor must first verify the actual official formation. Existing broad GK/DF/MF/FW labels and formation arrays are not promoted into authoritative positional coordinates. Incompatible selection/coordinates fall back to List.

The explicit “啟用手動示意格位” opt-in uses generic 4–4–2-shaped slots in selection-array order, prominently labelled “手動示意格位・不是官方陣式或實際位置”. It asserts no player's tactical role. It does not offer dragging or a formation editor in this prototype. Reset clears the local schematic; undo restores it. Manual XI changes invalidate old layouts until the schematic is explicitly rebuilt. Existing saved selections/events are preserved; newer official metadata does not overwrite local manual work.

## Reproduce preview and checks

- `npm test`: 151 passed, 0 failed (includes five new pitch tests); normal historical readiness findings remain explicit, unchanged.
- `BROWSER_EXECUTABLE=/path/to/chrome-headless-shell python3 scripts/live-room-pitch-browser.py` uses installed Python Playwright, an ephemeral local server and an isolated browser context. Optional `PITCH_EVIDENCE_DIR` selects screenshot output.
- Real Chromium checks passed: actual Dec19 default List; explicit 22-player schematic; both axes/two swaps; slot inheritance after swap; immutable opening XI; quick card; reload; newer-feed protection; substitution undo; reset/undo; Dec16 missing-research network fixture; 600/768/1024px page-overflow/label-collision/44px-target checks; zero page errors.
- The newer-feed test uses `2099-01-01 (test only)` only in an intercepted browser response, and the missing-research case removes a fixture only in an intercepted response. Neither changes repository data. Test screenshots with that metadata are not source evidence.
- `python3 scripts/build-live-room-pitch-preview.py --output=/tmp/pitch-preview.html` builds a portable self-contained review HTML from the same code, full current rosters, research and two historical/current fixtures. Open locally; initial List and explicit schematic work without a server or external data fetch. Links to full dossiers/cards point to the existing production site. This is a frozen review artifact, not a new host or deployment.

## Independent data note, not changed in this branch

The official complete Kobe sheets for December 9 (cup) and December 12 (J1) both omit 扇原貴宏 from starting XI and full nine-player bench; zero appearance minutes in those two matches are supported. This resolves the narrow minutes/selection evidence gap for a future separate workload-row correction. It does not establish an injury, rest or absence cause. Sources checked December 19:
- https://www.vissel-kobe.co.jp/match/game/?mode=parts&gid=20261209&type=detail
- https://www.vissel-kobe.co.jp/match/game/?mode=parts&gid=20261212&type=detail

Production remains the existing List-only release. No production approval is implied by these isolated checks; review this branch before any future integration and recheck current main/concurrent edits.
