# Style guide and review list

This answers: how do we write here, and what do we look for before a page goes out? Built in [Module 13](../modules/m13-documents-next-to-the-code/README.md). Keep it next to your documents, for example as `docs/style-guide.md`.

## The style guide, on one page

```markdown
# Style guide for (product)

## Readers
(Who reads, what they know, what they came to do.)

## Words
| We write | We do not write |
|---|---|
| ... | ... |

## Sentences
- At most (number) words.
- We call the reader "you". Spelling: (British or American).

## Form
- Titles say what the reader gets. Steps start with what to do.
- File names, settings and commands in code marks. Commands people copy in a code block.
- Dates as (form). Amounts as (form).

## Everything else
(The public style guide we follow.)
```

Filled example for Heronbill:

```markdown
## Readers
Ines and the shop staff, who send bills. Developers who call the API.

## Words
| We write | We do not write |
|---|---|
| bill | invoice |
| customer | client |
| reminder | notice |
```

## The review list

- [ ] The page says who it is for and what they will get.
- [ ] Each fact was checked against the program or a named source.
- [ ] Each command was run on a clean copy.
- [ ] Every page that says the old thing was found by searching.
- [ ] Links lead somewhere, and the page draws well where it is read.
- [ ] The version it is true for is visible.
- [ ] Nothing private is in the page or its folder.

Each comment has a **place**, an **effect** on the reader and a **proposal**, and a weight:

| Weight | Meaning |
|---|---|
| must | the reader would be misled, lose something or do something wrong |
| should | the reader would struggle but get there |
| idea | the author decides |

**Done when** the guide fits on one screen or one sheet, the word table has at least four rows, and a second person has used the review list on one page.
