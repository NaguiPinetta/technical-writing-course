# Spec template

This page answers one question: what will be built, and how will it behave? [Module 6](../modules/m06-specs-and-design-documents/README.md) builds it. Keep one file for each change next to the code, for example in `docs/specs/`. Leave out a part that does not apply, and say so.

## Template

```markdown
# (The change) (planned | agreed on (date) | built in (version))

## Problem
What goes wrong today, for whom, with one real case. No solution here.

## Approach
What will change, in a few sentences.

## Limits
What it will not do. What must stay as it is.

## Options considered
| Option | What it gives | What it costs |
Choice, and why. Include "do nothing".

## Behaviour
| State | Command or action | What happens |
Rules that hold in every state.

## Interfaces and data
Command or call, what it prints, its errors.
Fields: name, form, what changes. One record before and after.
Where old values go.

## Build notes
Goal · Files that may change · Files that may not · Checks · Ask first

## Open questions
| Question | Who decides | By | Answer |
```

## Filled example

```markdown
# Remove a wrong payment (planned, not built)

## Problem
Ines marked the wrong bill as paid. Heronbill then treated it as paid and
left it out of the reminders. Tomas had to change data/bills.json by hand.

## Approach
A command unpay <id> removes the paid date from one bill and logs it.

## Behaviour
| State of the bill | unpay |
|---|---|
| Open, not reminded | E34, no change |
| Overdue, not reminded | E34, no change |
| Reminded, not paid | E34, no change |
| Paid | Removes paid; open or overdue by due date; reminded stays |

## Open questions
| Question | Who decides | By | Answer |
|---|---|---|---|
| Should unpay work on a bill paid months ago? | Ines | (date) | |
| Is the log line a must or a should? | Ines | (date) | |
```

## Done when

- [ ] A reader knows from the first line whether it exists yet.
- [ ] Somebody who did not write it can say what happens in each state.
- [ ] The checks can be run by somebody else.
- [ ] No open question is without a name.
