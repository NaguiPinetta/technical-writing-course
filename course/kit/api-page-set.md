# API page set

**Question it answers:** can a developer get in, do their job and recover from a refusal without asking you? Module [11](../modules/m11-api-documents/README.md) builds it. Keep the pages next to the definition file or in your documentation folder.

## The pages

| Page | It answers | Heronbill example |
|---|---|---|
| Overview | What can it do, where does it run? | Bills, on your own computer, `/v1` |
| First call | How do I see it work once? | `serve`, then `GET /v1/bills?limit=1` |
| Keys | How am I let in? | `Authorization: Bearer YOUR_KEY` |
| Guides | How do I do a job? | All overdue bills, page by page |
| Reference | What exactly does each call take and give? | One block per endpoint |
| Errors | What went wrong, what now? | 429, `E40`, wait for `Retry-After` |
| Changes | What will stop working? | `limit` is at most 50 since 1.4.0 |

## One endpoint

```markdown
## (What it does)

`METHOD /path`

(What it changes. Which key. Whether it can be undone.)

| Name | In | What it does | Allowed | Left out | Wrong value |
|---|---|---|---|---|---|

Request: (a command that was run)
Reply: (the real reply)

| Status | Code | When | What to do |
|---|---|---|---|

Side effects: (what is saved, sent or written)
```

Heronbill example, the start of one block:

```markdown
## Mark a bill as paid

`POST /v1/bills/{id}/payment`

Sets the bill to paid with today's date. Needs the write key. There is no undo.
```

## Notice of a change

```markdown
# (What is different, old value and new)

From version (x.y.z), released (date).
Are you affected? (Which calls fail, and how.)
What to do: (steps)
```

## Before you publish

- [ ] The first call was run on a clean copy, with only what the pages say.
- [ ] No real key anywhere, also not in pictures.
- [ ] 401 and 403 are explained apart.
- [ ] Each parameter has its range, default and wrong-value answer.
- [ ] Each status the program can send is listed.
- [ ] A change that breaks calls says so in words.

## Done when

Somebody who has never seen the API makes a call, meets one refusal and recovers from it with your pages alone.
