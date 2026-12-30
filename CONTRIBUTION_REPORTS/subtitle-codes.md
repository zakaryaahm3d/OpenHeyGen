# Read codes in imported subtitles (branch subtitle-codes, f582bda0)
**Problem:** importing SRT/VTT left codes such as {\an8}, &nbsp; and &quot; in caption text, which then appears in the video. The script importer already handles them.
**Implementation:** strip {\...} style codes and decode character codes in one pass in the shared subtitle parser.
**Tests:** 3 new tests (2 failed before the fix); `npm run check` pass (805 tests). Not tried in a browser.
**Originality:** searched commits, branches and PR refs up to 141; no fix found. Issues not searched.
**PR title:** Remove formatting codes from imported subtitles
**PR description:** Subtitle files often carry position codes like {\an8} and character codes like &nbsp;. These were kept as words in imported captions. They are now removed or decoded, and ordinary braces are left alone.

**Update 2026-12-30:** PR 146 (another contributor) fixes the same problem. Do not open a PR from this branch.
