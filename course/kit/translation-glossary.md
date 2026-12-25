# Translation glossary

**The question it answers:** which word do we use in the other language, what stays as it is, and who checks it? Module [17](../modules/m17-localization/README.md) builds it. Keep one file for each locale next to your documents, for example `docs/glossary-pt-BR.md`, and give it to every translator, person or AI.

## The template

```markdown
# Glossary, English to (language and region, for example pt-BR)

Reader of these pages: ...
Checked by (a person who speaks the language): ...
Follows product version: ...

| English | Translation | Note: meaning, and why this word |
|---|---|---|
| ... | ... | ... |

## Do not translate

- Settings: ...
- Commands and options: ...
- File and folder names: ...
- Codes and numbers of records: ...
- Product and company names: ...

## Formats

| Thing | The reader writes | The program accepts |
|---|---|---|
| date | ... | ... |
| amount | ... | ... |

## Open

- (term) · (who to ask) · (by when)
```

## Filled in for Heronbill

Portuguese of Brazil (`pt-BR`). Every Portuguese word here has its English meaning.

| English | Translation | Note |
|---|---|---|
| bill | conta (a bill to pay) | everyday word; cobrança suggests chasing late money. Conta also means account: check again if Heronbill gets accounts |
| reminder | lembrete (reminder) | one email for each bill |
| due date | data de vencimento | |
| overdue | vencida (past its due date) | |
| customer | cliente | |

**Do not translate:** `REMIND_DAYS`, `remind`, `--dry-run`, `settings.txt`, bill numbers such as B-104, error codes such as E33, `outbox/`, Heronbill, Alder Frame Shop.

**Program messages** are quoted in English, with the meaning after them.

| Thing | A reader in Brazil writes | Heronbill accepts |
|---|---|---|
| date | 10/03/2027 (10 March 2027) | 2027-03-10 |
| amount | 1.250,00 (one thousand two hundred and fifty) | 1250.00; be careful, 1.250 is read as 1.25 |

## Done when

- [ ] Each term has one translation and a note.
- [ ] Every name the program reads is under "Do not translate".
- [ ] The formats table was tried in the program.
- [ ] A named speaker has read it, or it says that nobody has.
