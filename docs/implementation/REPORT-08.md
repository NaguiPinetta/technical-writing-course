# REPORT-08: Update the tools that build the site

Done on this computer, 2027-01-02.

- SvelteKit 3, Vite 8, adapter-static 4 and the matching Svelte plugin. `npm audit`: 0 warnings.
- All 164 pages have the same text and structure as in the old build; only script and style links were left out of the comparison.
- 706 tests pass, 0 fail.
- Browser, under a subfolder address as on GitHub Pages: home page, moving to a lesson and the address of its video.
- The build prints notes about older Svelte spellings (`class:`, `use:`). They still work.

Not checked: the Pages workflow with these versions; it runs at the next push.

## Lesson 13.5's example, run on GitHub

The workflow file was copied from the page without changes into a private test repository, with the practice documents and the link check.
A pull request with a good link passed ("5 links between pages work."). One with a broken link failed with
`faq.md: "setup.md" leads nowhere.` and exit code 1, as the lesson says. The page needed no change.
