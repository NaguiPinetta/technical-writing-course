# REPORT-07: Publish the course

Published 2026-12-30: https://naguipinetta.github.io/technical-writing-course/

- Before publishing: 706 tests pass, 0 fail; site build with 121 lesson videos; gitleaks (files and all commits) and publish guard clean;
  no private names in any commit.
- The release `videos-v1` holds 121 videos. Their SHA-256 on GitHub equals `app/media-pages.json`.
- `main` cannot be deleted or force-pushed, only `main` can publish the site, and the workflow is read-only by default.
- Live check: 163 pages and 121 videos answer.

Still to do: a person opens the ISO pages for ISO 8601 and ISO/IEC 25010; a native reader looks at the Portuguese and Arabic examples;
one real run of the GitHub Actions example in lesson 13.5.
