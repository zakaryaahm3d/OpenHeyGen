# Refuse unreadable text encodings (branch csv-encoding, 5eebb07f)
**Problem:** importing a CSV, subtitle, script or notes file that is not UTF-8 replaced accents and curly quotes with placeholders without saying so.
**Implementation:** one shared strict UTF-8 reader for these imports, with a message asking for UTF-8. The glossary importer already did this.
**Tests:** 3 new tests (the spreadsheet one failed before the fix); `npm run check` pass (805 tests). Not tried in a browser.
**Originality:** no strict decoding of this importer found on branches or PR refs up to 146. Issues not searched.
**Limits:** refuses the file instead of converting it. Calendar files use the same reader.
**PR title:** Ask for UTF-8 instead of silently damaging imported text
**PR description:** Files saved in older encodings were imported with broken characters that then appeared in narration and captions. Import now stops and asks for a UTF-8 file.
