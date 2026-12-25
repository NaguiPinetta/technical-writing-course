#!/usr/bin/env python3
"""The course outline in one place. Writes course/SUMMARY.md and docs/outline.md.

Run from the repo root:  python3 tools/curriculum.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

PARTS = [
    ("Part 1 · Foundations", [0, 1, 2, 3, 4]),
    ("Part 2 · Before it is built", [5, 6]),
    ("Part 3 · The words and pages people use", [7, 8, 9]),
    ("Part 4 · For developers", [10, 11, 12]),
    ("Part 5 · Running it like a product", [13, 14, 15, 16, 17]),
    ("Part 6 · Keeping it right with AI", [18]),
]

# (module, title, lessons, [(kit tool title, kit file stem), ...])
MODULES = [
    (0, "Start here", [
        "What technical writing is, and who does it",
        "Meet the case: a good tool with bad documents",
        "The four kinds of page: tutorial, guide, reference, explanation",
        "Reading a page like a stranger",
    ], [("Stranger's reading sheet", "reading-sheet")]),
    (1, "Readers first", [
        "Who is reading, and what they came to do",
        "What the reader already knows",
        "A persona in one paragraph",
        "The reader's path through your pages",
        "One page, one goal",
    ], [("Reader sheet", "reader-sheet")]),
    (2, "Clear sentences", [
        "One idea in a sentence",
        "Name who does what",
        "Cutting words that do nothing",
        "Plain words for readers with another first language",
        "One name for one thing",
        "Tone: calm, direct, never “simply”",
    ], [("Sentence checklist", "sentence-checklist")]),
    (3, "Structure", [
        "Titles that say what you get",
        "Put the answer first",
        "Headings people can scan",
        "Lists, tables or text",
        "Links and references",
        "Splitting and joining pages",
    ], [("Page plan", "page-plan")]),
    (4, "Finding the facts", [
        "Try it yourself first",
        "Interviewing the person who built it",
        "Reading code, tickets and changes",
        "What support requests tell you",
        "Forums and communities",
        "A log of facts and sources",
    ], [("Log of facts and sources", "fact-log")]),
    (5, "Requirements", [
        "What a requirement is, and what it is not",
        "From a wish to a requirement",
        "What it does, and how well: speed, limits, safety",
        "Words that bind: must, should, may",
        "Edge cases, and what is out of scope",
        "Acceptance checks anyone can run",
        "Keeping requirements in step with the product",
    ], [("Requirement list", "requirement-list")]),
    (6, "Specs and design documents", [
        "When a spec is worth writing",
        "The technical spec: problem, approach, limits",
        "Options and trade-offs, written fairly",
        "Describing behaviour: rules, states and tables",
        "Interfaces and data in a spec",
        "Specs an AI agent can build from",
        "Reviewing a spec and closing open questions",
    ], [("Spec template", "spec-template")]),
    (7, "Guides and tutorials", [
        "The quick start",
        "The how-to guide",
        "The tutorial",
        "Steps that work",
        "Code samples people can copy",
        "Watching someone follow your guide",
    ], [("Guide templates", "guide-templates")]),
    (8, "Help and troubleshooting", [
        "A help page that ends the search",
        "From symptom to fix",
        "The page behind an error message",
        "An honest list of common questions",
        "Turning support replies into pages",
    ], [("Troubleshooting template", "troubleshooting-template")]),
    (9, "UX writing", [
        "Words are part of the design",
        "Buttons and labels that say what happens",
        "Forms: hints, examples and required fields",
        "Error messages that help people recover",
        "Empty, loading and success messages",
        "Asking before something risky",
        "Emails and notifications",
        "One voice, and a tone for each moment",
        "Testing words with real users",
    ], [("Interface word list", "word-list")]),
    (10, "Developer documents", [
        "The README as a front door",
        "Explaining how it works",
        "Decision records",
        "Contributing guides",
        "Notes for the next person on call",
        "A map for the whole set",
    ], [("README and decision templates", "developer-templates")]),
    (11, "API documents", [
        "The set: overview, first call, guides, reference",
        "Keys and sign-in: the page everyone needs first",
        "From API definition to reference page",
        "Describing one endpoint",
        "Parameters, limits and defaults",
        "Errors and how to recover",
        "Examples that match the API",
        "Versions, changes and switching off",
        "Tools that generate reference pages",
    ], [("API page set", "api-page-set")]),
    (12, "Pictures and demos", [
        "When a picture beats a paragraph",
        "Screenshots that stay useful",
        "Diagrams with one message",
        "Alt text and accessible pages",
        "A two-minute demo",
    ], [("Picture and demo checklist", "picture-checklist")]),
    (13, "Documents next to the code", [
        "Markdown that travels",
        "Documents in pull requests",
        "Reviewing someone's writing",
        "A one-page style guide",
        "Automatic checks for links and style",
        "Publishing a documentation site",
        "Versions of the product, versions of the page",
    ], [("Style guide and review list", "style-guide")]),
    (14, "Writing with AI", [
        "A brief for a first draft",
        "Giving it facts, not hopes",
        "Checking every claim",
        "Removing the machine voice",
        "Pages that AI tools can read",
        "What not to hand over",
    ], [("AI writing brief", "ai-writing-brief")]),
    (15, "Announce and explain", [
        "Release notes people read",
        "The announcement",
        "A technical blog post",
        "A customer story that is true",
        "Turning a page into a talk",
    ], [("Release note template", "release-note-template")]),
    (16, "Found and still right", [
        "The words readers search for",
        "Titles, descriptions and one true address",
        "Sharing it where readers already are",
        "Measuring whether a page helps",
        "Feedback on the page",
        "Updating and retiring old pages",
    ], [("Page health check", "page-health-check")]),
    (17, "Localization", [
        "Translate, localize or leave it: deciding what is worth it",
        "Writing text that translates well",
        "A glossary, and what never gets translated",
        "Dates, numbers, money, names and units",
        "Screens and pictures: longer words, right to left",
        "AI translation, checked by someone who speaks the language",
        "Keeping every language in step with the release",
    ], [("Translation glossary", "translation-glossary")]),
    (18, "A documentation pipeline with AI", [
        "The whole pipeline on one page",
        "Choosing sources, and which one wins",
        "Distilling a source into facts with links",
        "One knowledge base: merging, conflicts and gaps",
        "From a release to a list of pages to change",
        "Signals from support and readers",
        "AI drafts, a person approves",
        "Safety: private data, planted instructions, invented facts",
        "Running it: schedule, cost and proof that it helps",
    ], [("Pipeline plan and safety rules", "pipeline-plan")]),
]


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("'", "").replace("’", "").replace("“", "").replace("”", "")).strip("-")


def mod_dir(n, title):
    return f"modules/m{n:02d}-{slug(title)}"


def lesson_path(n, i, title):
    return f"{mod_dir(n, MODULES[n][1])}/{n}-{i}-{slug(title)}.md"


def main():
    out = ["# Table of contents", "", "* [Technical writing for builders](README.md)", ""]
    for part, mods in PARTS:
        out += [f"## {part}", ""]
        for n in mods:
            _, title, lessons, _ = MODULES[n]
            out.append(f"* [Module {n} · {title}]({mod_dir(n, title)}/README.md)")
            for i, l in enumerate(lessons, 1):
                out.append(f"  * [Lesson {n}.{i} · {l}]({lesson_path(n, i, l)})")
        out.append("")
    out += ["## Final project", "", "* [Final project · The documents of something you own](capstone/README.md)", "",
            "## Writing kit", "", "* [How the kit works](kit/README.md)", "* [Writing record](kit/writing-record.md)"]
    for *_, tools in MODULES:
        out += [f"* [{t}](kit/{stem}.md)" for t, stem in tools]
    (ROOT / "course/SUMMARY.md").write_text("\n".join(out) + "\n")

    total = sum(len(m[2]) for m in MODULES)
    o = ["# Outline (generated by tools/curriculum.py; do not edit by hand)", "",
         "| Module | Lessons | Kit tool |", "|---|---|---|"]
    for n, title, lessons, tools in MODULES:
        o.append(f"| M{n} {title} | {len(lessons)} | " + ", ".join(f"[{t}](../course/kit/{s}.md)" for t, s in tools) + " |")
    o += ["", f"Total: {total} lessons and a final project.", ""]
    for n, title, lessons, _ in MODULES:
        o += [f"## Module {n} · {title}", f"Folder: `course/{mod_dir(n, title)}/`", ""]
        o += [f"- {n}.{i} {l} · `{lesson_path(n, i, l).split('/')[-1]}`" for i, l in enumerate(lessons, 1)]
        o.append("")
    (ROOT / "docs/outline.md").write_text("\n".join(o))
    print(f"{len(MODULES)} modules, {total} lessons")


if __name__ == "__main__":
    main()
