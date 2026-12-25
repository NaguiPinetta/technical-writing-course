// Module 11 · API documents. Interfaces: see ../README.md.
export const dir = 'm11-api-documents';
export const lessons = {
	"11.1": {
		kind: "answers", slug: "the-set-overview-first-call-guides-reference", title: "Which page holds it",
		prompt: "For each piece of content, name the page it belongs on: overview, first call, guide or reference.",
		fields: [
			{ label: "A, what the API can do and where it runs", accept: ["overview"], hint: "The reader is still deciding." },
			{ label: "B, one complete request with its answer", accept: ["first call"], hint: "The reader wants to see it work once." },
			{ label: "C, the lowest and highest value of limit", accept: ["reference"], hint: "The reader looks one fact up." },
			{ label: "D, collecting every overdue bill, page by page", accept: ["guide"], hint: "The reader has a job that takes several steps." },
			{ label: "E, what the code E32 means", accept: ["reference"], hint: "The reader looks one fact up." }
		],
		why: "Each reader finds one page that fits what they are doing.",
		sample: `A, what the API can do and where it runs: overview
B, one complete request with its answer: first call
C, the lowest and highest value of limit: reference
D, collecting every overdue bill, page by page: guide
E, what the code E32 means: reference`,
		wrongs: [
			`A, what the API can do and where it runs: reference
B, one complete request with its answer: reference
C, the lowest and highest value of limit: reference
D, collecting every overdue bill, page by page: reference
E, what the code E32 means: reference`,
			`A, what the API can do and where it runs: overview
B, one complete request with its answer: guide
C, the lowest and highest value of limit: overview
D, collecting every overdue bill, page by page: first call
E, what the code E32 means: guide`
		]
	},
	"11.2": {
		kind: "page", slug: "keys-and-sign-in-the-page-everyone-needs-first", title: "The page about keys",
		prompt: "Write the keys page of the Heronbill API: where the key goes, what each key may do and what the two refusals mean. Show no real key.",
		start: `# Authentication

The API is REST. Authentication is required. Use your key, for example practice-write.`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "has", name: "The exact header, with a placeholder", hint: "Write \"Authorization: Bearer\" followed by a placeholder such as $HERONBILL_KEY or YOUR_KEY.", re: "Authorization:\\s*Bearer\\s+[\"']?(\\$\\{?[A-Z_]+\\}?|<[^>\\n]+>|\\{[^}\\n]+\\}|YOUR[ _-][A-Z_-]+)" },
			{ rule: "not", name: "No real key on the page", hint: "Replace the key with a placeholder, even a practice key.", re: "practice-(read|write)" },
			{ rule: "codeBlock", name: "A call to copy", hint: "Put a curl call in a code block.", re: "curl" },
			{ rule: "has", name: "Both keys by their setting names", hint: "Name READ_KEY and say what it may do.", re: "READ_KEY" },
			{ rule: "has", name: "The write key", hint: "Name WRITE_KEY and say what it adds.", re: "WRITE_KEY" },
			{ rule: "has", name: "401 and its code", hint: "Say when 401 with E02 comes back and what to do.", re: "401[\\s\\S]*E02|E02[\\s\\S]*401" },
			{ rule: "has", name: "403 and its code", hint: "Say when 403 with E05 comes back and what to do.", re: "403[\\s\\S]*E05|E05[\\s\\S]*403" },
			{ rule: "has", name: "A changed key needs a restart", hint: "Say that the running API reads its settings when it starts.", re: "restart" },
			{ rule: "sentence", name: "No sentence over 25 words", hint: "Split it where a second idea begins.", max: 25 }
		],
		why: "A developer can make a first call that is let in, and knows which refusal means what.",
		sample: `# Keys

Every call needs a key in the \`Authorization\` header, after the word \`Bearer\`:

\`\`\`bash
curl -H "Authorization: Bearer $HERONBILL_KEY" http://localhost:4180/v1/bills
\`\`\`

## Two keys

The keys are in \`settings.txt\`.

- \`READ_KEY\` may read bills.
- \`WRITE_KEY\` may read bills, and also add, pay and remind.

Use the read key unless the program has to change something. After you change a key, restart the API.

## When you are refused

| Status | Code | What happened | What to do |
|---|---|---|---|
| 401 | E02 | No key, or a key the API does not know | Check the header and the value |
| 403 | E05 | The read key tried to change something | Use the write key |

Keep keys out of code, tickets and screenshots. If a key is seen, change it in \`settings.txt\` and restart.`,
		wrongs: [
			`# Keys

Send your key with each request:

\`\`\`bash
curl -H "Authorization: Bearer practice-write" http://localhost:4180/v1/bills
\`\`\`

READ_KEY reads and WRITE_KEY writes. 401 E02 and 403 E05 mean that you have no access. Restart after changes.`,
			`# Authentication

Authentication is required. Add your API key to the URL, for example \`?key=YOUR_KEY\`.`
		]
	},
	"11.3": {
		kind: "page", slug: "from-api-definition-to-reference-page", title: "Add what only a person knows",
		prompt: "Complete the definition of GET one bill. Describe the call, its parameter and every answer you can get from it with a valid key or without one.",
		start: `openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}:
    get:
      operationId: getBill
      summary: Get
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: OK
        "404":
          description: Not found
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
		rules: [
			{ rule: "openapi", name: "Valid, and the call is described", hint: "Keep the YAML valid. Give getBill a description, and describe the parameter and each response in at least four words.", ops: ["getBill"] },
			{ rule: "has", name: "A refused key is listed", hint: "Call it without a key and add that status.", re: "[\"']?401[\"']?\\s*:" },
			{ rule: "has", name: "An unknown bill has its code", hint: "Ask for B-999 and write the code that comes back.", re: "E21" },
			{ rule: "has", name: "Too many calls are listed", hint: "The API stops at 60 calls a minute. Add that status.", re: "[\"']?429[\"']?\\s*:" },
			{ rule: "has", name: "An example of a bill number", hint: "Show in a description what an id looks like.", re: "B-\\d{3}" }
		],
		why: "A generated page now says what the call gives, what to put in and what can come back.",
		sample: `openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}:
    get:
      operationId: getBill
      summary: Show one bill
      description: Returns one bill with its amount, due date, status and reminder date.
      parameters:
        - name: id
          in: path
          required: true
          description: The number of the bill, for example B-104.
          schema:
            type: string
      responses:
        "200":
          description: The bill, as it is stored now.
        "401":
          description: The key is missing or unknown (E02).
        "404":
          description: There is no bill with this number (E21).
        "429":
          description: Too many calls in one minute (E40).
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
		wrongs: [
			`openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}:
    get:
      operationId: getBill
      summary: Get
      description: Gets the bill.
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: OK
        "404":
          description: Not found
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
			`openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}:
    get:
      operationId: getBill
      summary: Show one bill
      description: Returns one bill with its amount, due date, status and reminder date.
      parameters:
        - name: id
          in: path
          required: true
          description: The number of the bill, for example B-104.
          schema:
            type: string
      responses:
        "200":
          description: The bill, as it is stored now.
        "404":
          description: There is no bill with this number (E21).
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`
		]
	},
	"11.4": {
		kind: "page", slug: "describing-one-endpoint", title: "Describe the payment call",
		prompt: "Describe the call that marks a bill as paid, so that nobody makes it by accident and every answer is explained.",
		start: `openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}/payment:
    post:
      operationId: payBill
      summary: Payment
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: OK
        "409":
          description: Conflict
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
		rules: [
			{ rule: "openapi", name: "Valid, and the call is described", hint: "Keep the YAML valid. Give payBill a description, and describe the parameter and each response in at least four words.", ops: ["payBill"] },
			{ rule: "has", name: "The warning comes with the call", hint: "Say that a payment cannot be taken back.", re: "no undo|(cannot|can not|can.t|not possible to|impossible to) (be )?(undo|undone|take|taken back|reverse|reversed)|no (way|command|call) (back|to (undo|take|reverse))|irreversible|(is|are) (final|permanent)" },
			{ rule: "has", name: "Which key it needs", hint: "Say that the call needs the write key.", re: "write key|WRITE_KEY" },
			{ rule: "has", name: "The read key answer", hint: "Add the status you get with the read key, with its code.", re: "[\"']?403[\"']?\\s*:[\\s\\S]{0,120}E05" },
			{ rule: "has", name: "The unknown bill", hint: "Add the status for a bill that does not exist, with its code.", re: "[\"']?404[\"']?\\s*:[\\s\\S]{0,120}E21" },
			{ rule: "has", name: "Paid twice", hint: "Say what the 409 means, with its code.", re: "E30" },
			{ rule: "has", name: "The other two refusals", hint: "Add 401 and 429.", re: "[\"']?401[\"']?\\s*:[\\s\\S]*[\"']?429[\"']?\\s*:|[\"']?429[\"']?\\s*:[\\s\\S]*[\"']?401[\"']?\\s*:" }
		],
		why: "Somebody can decide from the page alone whether to make the call.",
		sample: `openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}/payment:
    post:
      operationId: payBill
      summary: Mark a bill as paid
      description: >
        Sets the bill to paid, with today's date. It needs the write key and no body.
        There is no undo, so check the number first.
      parameters:
        - name: id
          in: path
          required: true
          description: The number of the bill, for example B-105.
          schema:
            type: string
      responses:
        "200":
          description: The bill, now with the status paid.
        "401":
          description: The key is missing or unknown (E02).
        "403":
          description: The read key was used (E05).
        "404":
          description: There is no bill with this number (E21).
        "409":
          description: The bill was already paid (E30).
        "429":
          description: Too many calls in one minute (E40).
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
		wrongs: [
			`openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}/payment:
    post:
      operationId: payBill
      summary: Mark a bill as paid
      description: >
        Sets the bill to paid, with today's date. It needs the write key and no body.
      parameters:
        - name: id
          in: path
          required: true
          description: The number of the bill, for example B-105.
          schema:
            type: string
      responses:
        "200":
          description: The bill, now with the status paid.
        "401":
          description: The key is missing or unknown (E02).
        "403":
          description: The read key was used (E05).
        "404":
          description: There is no bill with this number (E21).
        "409":
          description: The bill was already paid (E30).
        "429":
          description: Too many calls in one minute (E40).
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
			`openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills/{id}/payment:
    post:
      operationId: payBill
      summary: Payment
      description: Pays a bill. Please be careful, there is no undo.
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
      responses:
        "200":
          description: OK
        "409":
          description: Conflict
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`
		]
	},
	"11.5": {
		kind: "page", slug: "parameters-limits-and-defaults", title: "Limits and defaults in words",
		prompt: "Describe the three parameters of the list call: what each does, its range, what happens when you leave it out and what comes back when it is wrong.",
		start: `openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills:
    get:
      operationId: listBills
      summary: List
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [open, overdue, paid]
        - name: limit
          in: query
          description: The limit
          schema:
            type: integer
            minimum: 1
            maximum: 50
            default: 5
        - name: after
          in: query
          schema:
            type: string
      responses:
        "200":
          description: OK
        "400":
          description: Bad request
        "401":
          description: Unauthorized
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
		rules: [
			{ rule: "openapi", name: "Valid, and the parameters are described", hint: "Keep the YAML valid. Describe the call, each parameter and each response in full words.", ops: ["listBills"] },
			{ rule: "has", name: "The range in words", hint: "In the description of limit, write the range, for example \"from 1 to 50\".", re: "(1 to|1 and|1 ?[-–]|at most|up to|no more than|max(imum)?( is| of)?|highest( value)?( is)?)\\s*50\\b" },
			{ rule: "has", name: "The default in words", hint: "Say how many bills you get when limit is left out.", re: "(left out|leave (it|limit) out|without|default(?!:)|omit|not (set|sent|given))[^\\n]{0,50}\\b(5|five)\\b|\\b(5|five)\\b[^\\n]{0,50}(left out|leave (it|limit) out|without|default|omit|not (set|sent|given))" },
			{ rule: "has", name: "Where after comes from", hint: "Say that after takes the value of next.", re: "\\bnext\\b" },
			{ rule: "has", name: "The two 400 codes", hint: "Name E11 and E13 where the 400 is described.", re: "E11[\\s\\S]*E13|E13[\\s\\S]*E11" },
			{ rule: "has", name: "The 404 of after", hint: "Try after=B-999 and add the status.", re: "[\"']?404[\"']?\\s*:" },
			{ rule: "not", name: "No old limit", hint: "The highest value was 100 before version 1.4. It is not now.", re: "\\b100\\b" }
		],
		why: "A developer can choose values that work, without finding the edges by trial.",
		sample: `openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills:
    get:
      operationId: listBills
      summary: List bills
      description: Returns bills in the order they are stored, a few at a time.
      parameters:
        - name: status
          in: query
          description: Only bills with this status. Leave it out to get all of them.
          schema:
            type: string
            enum: [open, overdue, paid]
        - name: limit
          in: query
          description: How many bills to return, from 1 to 50. Left out, you get 5.
          schema:
            type: integer
            minimum: 1
            maximum: 50
            default: 5
        - name: after
          in: query
          description: The value of next from the answer before. Keep the same status.
          schema:
            type: string
      responses:
        "200":
          description: A list of bills and next, which is null at the end.
        "400":
          description: The status is unknown (E11) or the limit is wrong (E13).
        "401":
          description: The key is missing or unknown (E02).
        "404":
          description: The bill named in after is not in this list (E21).
        "429":
          description: Too many calls in one minute (E40).
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
		wrongs: [
			`openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills:
    get:
      operationId: listBills
      summary: List
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [open, overdue, paid]
        - name: limit
          in: query
          description: The limit
          schema:
            type: integer
            minimum: 1
            maximum: 50
            default: 5
        - name: after
          in: query
          schema:
            type: string
      responses:
        "200":
          description: OK
        "400":
          description: Bad request
        "401":
          description: Unauthorized
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`,
			`openapi: 3.1.0
info:
  title: Heronbill API
  version: 1.4.0
security:
  - key: []
paths:
  /bills:
    get:
      operationId: listBills
      summary: List bills
      description: Returns bills in the order they are stored, a few at a time.
      parameters:
        - name: status
          in: query
          description: Only bills with this status. Leave it out to get all of them.
          schema:
            type: string
            enum: [open, overdue, paid]
        - name: limit
          in: query
          description: How many bills to return, up to 100 at most.
          schema:
            type: integer
            minimum: 1
            maximum: 50
            default: 5
        - name: after
          in: query
          description: The value of next from the answer before. Keep the same status.
          schema:
            type: string
      responses:
        "200":
          description: A list of bills and next, which is null at the end.
        "400":
          description: The status is unknown (E11) or the limit is wrong (E13).
        "401":
          description: The key is missing or unknown (E02).
        "404":
          description: The bill named in after is not in this list (E21).
        "429":
          description: Too many calls in one minute (E40).
components:
  securitySchemes:
    key:
      type: http
      scheme: bearer
`
		]
	},
	"11.6": {
		kind: "page", slug: "errors-and-how-to-recover", title: "A table that gets a caller going again",
		prompt: "Write the error page of the Heronbill API as a table: status, code, cause and what to do. Include the answer for too many calls.",
		start: `# API errors

Standard HTTP codes are used. In case of an error, check your request.`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "table", name: "A table with the four columns", hint: "Columns Status, Code, Cause and What to do, at least twelve rows, no empty cell.", min: 12, cols: ["status", "code", "cause", "do"] },
			{ rule: "has", name: "Too many calls, with its code", hint: "Add the row for 429 and E40.", re: "429[^\\n]*E40" },
			{ rule: "has", name: "How long to wait", hint: "Name the Retry-After header and say what its number means.", re: "Retry-After" },
			{ rule: "has", name: "Key problems kept apart", hint: "Give 401 E02 and 403 E05 their own rows.", re: "401[^\\n]*E02[\\s\\S]*403[^\\n]*E05|403[^\\n]*E05[\\s\\S]*401[^\\n]*E02" },
			{ rule: "has", name: "The limit error", hint: "Add 400 E13 with the range.", re: "E13[^\\n]*\\b50\\b" },
			{ rule: "has", name: "The reminder conflicts", hint: "Add the three 409 codes, E30, E32 and E33.", re: "409[^\\n]*E3[023]", times: 3 },
			{ rule: "has", name: "The unexpected failure", hint: "Add 500 and E99, and say whom to tell.", re: "500[^\\n]*E99" },
			{ rule: "not", name: "No empty advice", hint: "Say what to change, not \"check your request\".", re: "check your request|try again later" }
		],
		why: "A caller can go from the code in the answer to the next move.",
		sample: `# API errors

A failed call returns a status and a short body such as \`{"error": {"code": "E13", "message": "Bad limit"}}\`. Look up the code here.

| Status | Code | Cause | What to do |
|---|---|---|---|
| 400 | E10 | The body is not JSON, or is too long | Send a short JSON object |
| 400 | E11 | Unknown status | Use open, overdue or paid |
| 400 | E13 | Wrong limit | Use a whole number from 1 to 50 |
| 401 | E02 | Missing or unknown key | Check the Authorization header |
| 403 | E05 | The read key tried to change something | Use the write key |
| 404 | E03 | No such address | Check the path, it starts with /v1/bills |
| 404 | E21 | No such bill | Check the number against the list |
| 405 | E04 | This method is not supported | Use GET or POST as the reference says |
| 409 | E30 | The bill is already paid | Read the bill, do not repeat the call |
| 409 | E32 | A reminder was already sent | Nothing, one reminder for each bill |
| 409 | E33 | The customer has no address | Ask the shop for the address; the API cannot add one |
| 422 | E12 | Invalid amount | Send a number above 0, with at most two decimals |
| 422 | E14 | Invalid date | Write the date as 2027-04-20 |
| 422 | E20 | No such customer | Use a customer number such as C-01 |
| 429 | E40 | More than 60 calls in a minute | Wait the seconds in Retry-After, then call again |
| 500 | E99 | The program failed | Do not repeat a change blindly, read the bill, tell Tomas |`,
		wrongs: [
			`# API errors

| Status | Code | Cause | What to do |
|---|---|---|---|
| 400 | E13 | Bad limit | Check your request |
| 401 | E02 | Bad key | Check your request |`,
			`# API errors

Errors use standard HTTP codes. 400 means a bad request, 401 means unauthorized, 429 means slow down. Try again later.`
		]
	},
	"11.7": {
		kind: "answers", slug: "examples-that-match-the-api", title: "Run the examples before you print them",
		prompt: "Start a fresh copy of the API, run the five examples of section 3 in order and write what you got.",
		fields: [
			{ label: "A, status when limit is 100", value: 400, hint: "Run example A and read the first line." },
			{ label: "B, status of a payment with the read key", value: 403, hint: "Run example B." },
			{ label: "C, status with the key but without Bearer", value: 401, hint: "Run example C. Copy the header as it is written there." },
			{ label: "D, first bill after B-105", accept: ["B-106"], hint: "Run example D and read the first id." },
			{ label: "D, value of next", accept: ["B-110"], hint: "It is at the end of the same answer." }
		],
		why: "An example that was run says what the reader will see.",
		sample: `A, status when limit is 100: 400
B, status of a payment with the read key: 403
C, status with the key but without Bearer: 401
D, first bill after B-105: B-106
D, value of next: B-110`,
		wrongs: [
			`A, status when limit is 100: 200
B, status of a payment with the read key: 401
C, status with the key but without Bearer: 200
D, first bill after B-105: B-105
D, value of next: null`,
			`A, status when limit is 100: 400
B, status of a payment with the read key: 401
C, status with the key but without Bearer: 401
D, first bill after B-105: B-106
D, value of next: B-111`
		]
	},
	"11.8": {
		kind: "page", slug: "versions-changes-and-switching-off", title: "Tell callers about the limit change",
		prompt: "Write the notice about the new highest limit for developers who call the API: what changed, in which version, who is affected, what breaks and what to do.",
		source: `| 67 | The highest limit in the API is 50. It was 100. A higher value now gives 400 with E13. | developers |`,
		start: `# API changes

- limit cap`,
		rules: [
			{ rule: "headings", name: "One title, no level skipped", hint: "Start with \"# \" and use \"## \" for the parts." },
			{ rule: "has", name: "The version", hint: "Name the version: 1.4.0.", re: "1\\.4(\\.0)?" },
			{ rule: "has", name: "The old and the new value", hint: "Write both numbers, 100 and 50.", re: "100[\\s\\S]*\\b50\\b|\\b50\\b[\\s\\S]*100" },
			{ rule: "has", name: "What a caller sees", hint: "Name the status and the code.", re: "400[\\s\\S]*E13|E13[\\s\\S]*400" },
			{ rule: "has", name: "Who is affected, and that it breaks", hint: "Say that calls that ask for more than 50 now fail.", re: "\\b(fail|fails|refused|rejected|break|breaks|breaking|stops? working)\\b" },
			{ rule: "has", name: "What to do", hint: "Say how to get the rest: next and after.", re: "\\bafter\\b[\\s\\S]*\\bnext\\b|\\bnext\\b[\\s\\S]*\\bafter\\b" },
			{ rule: "has", name: "When it applies", hint: "Give the release date, 8 March 2027.", re: "8(th)? March,? 2027|March 8(th)?,? 2027|2027-03-08" },
			{ rule: "sentence", name: "No sentence over 25 words", hint: "Split it where a second idea begins.", max: 25 }
		],
		why: "A developer can tell in a minute whether their code is affected and how to repair it.",
		sample: `# The highest limit is now 50

From version 1.4.0, released 8 March 2027, the list call accepts a \`limit\` of at most 50. Before, it accepted 100.

## Are you affected?

Yes, if your code asks for more than 50 bills at once. Such a call now fails with status 400 and code \`E13\`. You get no bills at all.

## What to do

1. Set \`limit\` to 50 or less.
2. Read \`next\` in the answer.
3. While \`next\` is not null, call again with \`after\` set to that value.`,
		wrongs: [
			`# API changes

In 1.4.0 we made some improvements to limits for better performance. Please check your integration.`,
			`# API changes

The limit is now 50 instead of 100.`
		]
	},
	"11.9": {
		kind: "answers", slug: "tools-that-generate-reference-pages", title: "Choose the kind of tool",
		prompt: "For each case, choose what fits: a definition viewer, a tool that reads code comments, a site generator, or writing by hand.",
		fields: [
			{ label: "A, one reference page from openapi.yaml alone", accept: ["viewer"], hint: "There is a definition file and nothing else to publish." },
			{ label: "B, a TypeScript library with notes above functions", accept: ["comments", "comment"], hint: "Where do the facts already live?" },
			{ label: "C, ten guides in Markdown with a menu and search", accept: ["site"], hint: "Most of this is not reference." },
			{ label: "D, the eight lines of Heronbill help text", accept: ["hand"], hint: "There is no definition file and the list is short." }
		],
		why: "The tool follows from where the facts are and what has to be published.",
		sample: `A, one reference page from openapi.yaml alone: viewer
B, a TypeScript library with notes above functions: comments
C, ten guides in Markdown with a menu and search: site
D, the eight lines of Heronbill help text: hand`,
		wrongs: [
			`A, one reference page from openapi.yaml alone: site
B, a TypeScript library with notes above functions: viewer
C, ten guides in Markdown with a menu and search: hand
D, the eight lines of Heronbill help text: comments`,
			`A, one reference page from openapi.yaml alone: viewer
B, a TypeScript library with notes above functions: comments
C, ten guides in Markdown with a menu and search: viewer
D, the eight lines of Heronbill help text: site`
		]
	},
};
