# Requirement list

This page answers one question: what has to be true when the work is done? [Module 5](../modules/m05-requirements/README.md) builds it. Keep it next to your code, for example as `docs/requirements.md`, and change it in the same pull request as the product.

## Template

```markdown
# Requirements: (the change)

Why: (the wish or the problem, in the words of the person, with the date)
Words: must = not accepted without it. should = expected, a reason is
written if it is left out. may = allowed.

| No. | Requirement (one binding word) | Status | Source |
|---|---|---|---|
| R1 | (who) must (action) (result). | proposed | (date, person) |
| R2 | With (condition), (thing) must (number and unit). | proposed | |

Checks
- R1: on (starting state), do (action), expect (what is seen).

Edge cases
| Case | What happens |
|---|---|

Out of scope
- (item), because (reason).

Open questions
- (question) · who answers · by when
```

Status is one of proposed, agreed, built (with version and date checked) or dropped (with when or why). A number is never used again.

## Filled example

```markdown
# Requirements: remove a wrong payment (planned, not built)

Why: "I marked the wrong bill as paid last week. That must never happen
again." Ines, 9 March 2027.

| No. | Requirement | Status | Source |
|---|---|---|---|
| R1 | Ines must be able to remove the payment from any paid bill. | proposed | wish, 9 March; "any" is an open question |
| R2 | After that, the bill must be open or overdue according to its due date. | proposed | how Heronbill works |
| R3 | With 1,000 bills, unpay must finish within 1 second on the shop computer. | proposed | guess (?) |
| R4 | The command should write a log line with the bill and the old date. | proposed | Ines decides: should or must? |

Checks
- R1: on a fresh copy, run node heronbill.mjs pay B-105, then
  node heronbill.mjs unpay B-105, then node heronbill.mjs bill B-105,
  and expect the status "open".
- R2: the same with B-107, which was due on 8 March, and expect "overdue".
- R3: with 1,000 bills in data/bills.json, time node heronbill.mjs unpay for
  a paid bill on the shop computer, and expect 1 second or less.

Edge cases
| Case | What happens |
|---|---|
| The bill is not paid | The command refuses, nothing changes |
| The bill was reminded, then paid | The reminder date stays |

Out of scope
- Removing a payment through the API, because the shop works at the
  command line.

Open questions
- Should unpay work on a bill paid months ago? · Ines · (date)
```

## Done when

- [ ] Somebody who was not in the conversation can say what each line asks for.
- [ ] Each "must" has a check that they could run.
- [ ] No line says built unless a released version does it.
