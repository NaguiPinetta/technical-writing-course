# Release note template

It answers one question: what does a reader of this version have to do? Module [15](../modules/m15-announce-and-explain/README.md) builds it. Keep it next to your documents, for example as `docs/release-note-template.md`, and copy it for each release.

## The template

Copy these lines. Make the first one your title, and make "Before you update", "Added", "Changed" and "Fixed" your headings.

```
(Product) (version), released (date)

Before you update
(What breaks if the reader does nothing, and what to do. Write "Nothing to do" if that is true.)

Added
- (New thing. Who it is for.)

Changed
- (Old behaviour, new behaviour. Who notices. What to do.)

Fixed
- (What went wrong before, what happens now.)
```

Added, Changed and Fixed are headings described by Keep a Changelog. It also names Deprecated, Removed and Security. Delete a heading that stays empty.

## Filled example

```
Heronbill 1.4.0, released 8 March 2027

Before you update
If you had reminders on, rename `REMINDER_DELAY` to `REMIND_DAYS` in `settings.txt`.
Heronbill ignores the old name, so no reminder is sent.

Added
- `remind --dry-run` shows who would get a reminder and sends nothing.

Changed
- For developers: the highest `limit` in the API is 50, it was 100. A higher value gives 400 with E13.

Fixed
- For developers: a second reminder for the same bill now gives E32. It gave E99.
```

## Announcement, one for each group

| Part | Example for Ines |
|---|---|
| What changed for you | One setting has a new name |
| What to do, by when | Rename it before your next reminders |
| Where to read more | The release notes for 1.4 |

## Done when

- [ ] Each entry says who notices and what to do.
- [ ] The action that cannot wait is at the top.
- [ ] No change numbers or internal names are left.
- [ ] Somebody who did not build the change can say what they must do.
