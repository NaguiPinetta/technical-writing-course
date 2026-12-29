# REPORT-05: Make the course ready for GitHub Pages

Done on this computer, 2026-12-29. Nothing is on GitHub.

- All 121 lessons have a finished video. Small copies (1080p, 444.5 MB in all) were each compared with their original: length, picture and volume.
- `app/media-pages.json` lists the 121 videos with their SHA-256. The Pages workflow checks them and stops above 950 MB.
- Every exercise has its place in its lesson. All 121 sit after the "Try it" card, so the new test accepts that as well as a sentence.
- Links to courses that are not online yet show as plain text. Three links to the Production course had an old address; corrected.
- Tests: 706 pass, 0 fail. Trial build: 164 pages, 121 with their video, 9 MB without the videos. Publish guard: ok. gitleaks: no leaks.
  Search for private names: none.
- `npm audit`: 3 findings (2 low, 1 high) in the build tools, as in our other courses; the site is static. They go with the planned SvelteKit upgrade.

Still to do before publishing: look up the cited standards at their official sources, a native reader for the Portuguese and Arabic examples, and
one run of the GitHub Actions example of lesson 13.5.
