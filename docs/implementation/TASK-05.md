# TASK-05: Make the course ready for GitHub Pages

**Owner (2026-12-26):** "finishing a course means it is in good shape to go to pages."

1. The site serves the lesson videos itself: `app/media-pages.json` lists them with their SHA-256, the Pages workflow takes the files from the
   `videos-v1` release, checks them and puts them in `media/`. It stops if the site is larger than 950 MB.
2. Every exercise has its place in its lesson (`app/test/exercise-places.test.js`); a missing one stops the lesson's page from being built.
3. Links to our courses that are not online yet show as plain text (`app/src/lib/offline-links.js`, as in the Python course).
4. Three links used an old address of the Production course; they now use its real one.
5. Tests, publish guard, gitleaks, a search for private names, and a trial build with the files that would be published.

Before publishing, as separate steps: the cited standards looked up at their official sources, a native reader for the Portuguese and Arabic
examples, and the GitHub Actions example of lesson 13.5 run once.

Nothing goes on GitHub until the owner asks for it.
