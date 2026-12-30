# Contribution registry

| ID | Description | Found | Originality check | Priority | Status | Reason if rejected |
|---|---|---|---|---|---|---|
| C-001 | Match voice levels between scenes | 2026-12-30 | code, branches, PR refs | 2 | Pushed | |
| C-002 | Warn about pacing before export | 2026-12-30 | code, branches, PR refs | 6 | Pushed | |
| C-003 | Platform safe zones for 9:16 | 2026-12-30 | code, branches, PR refs | 6 | Pushed | |
| C-004 | Flash warning | 2026-12-30 | code, branches, PR refs | 6 | Pushed | |
| C-005 | Preview playback speed | 2026-12-29 | missed existing work at first | - | Rejected | Already on main; also built earlier in PR 29. Close own PR 34 |
| C-006 | Vulnerable image-size under pptxgenjs (npm audit, 2 high) | 2026-12-30 | checked installed builds | 1 | Rejected | No pptxgenjs build imports it, so the app cannot reach it |
| C-007 | 7 browser tests fail on main | 2026-12-30 | diagnosed | 1 | Rejected | Test machine: 4 pass when renderer and tests use one browser (PLAYWRIGHT_CHANNEL=chromium); 3 codec tests need an AAC encoder this Linux browser lacks |
| C-008 | Play stalls at 00:00 in headless WebKit | 2026-12-30 | diagnosed | 1 | Rejected | That WebKit never answers decodeAudioData, even for a valid WAV on a blank page |
| C-009 | Imported subtitles keep style and character codes | 2026-12-30 | commits, branches, PR refs to 141 | 1 | Superseded, do not open a PR | PR 146 by another contributor fixes the same thing |
| C-010 | Calendar import keeps a literal \n in event titles | 2026-12-30 | not checked | 6 | Rejected for now | Low value |
| C-011 | Non-UTF-8 imports silently damage text | 2026-12-30 | branches, PR refs to 146 | 1 | Pushed | |
