# Key points · 17.4 Dates, numbers, money, names and units

## What this lesson covers
at: what to keep fixed for a program and what to adapt
Formats differ by place. Programs want fixed forms. Readers want their own.

## One text, two dates
at: In the United States, the same text is read as 3 October
10/03/2027 is 10 March in Brazil. 1.250,00 is one thousand two hundred and fifty.

## What Heronbill accepts
at: Both errors are loud. The next case is quiet
Dates as 2027-03-10, amounts as 1250.00. Typing 1.250 silently makes a bill of 1.25.

## Keep and adapt
at: keep what the program reads, adapt what the reader reads
Commands keep program forms. Sentences use the reader's forms. Unicode CLDR records them.

## Money, names, units
at: Money keeps its currency
Do not convert currency. Keep names as people write them. Decide about units.

## Why it matters
at: A wrong date looks right
Quiet errors cost money, and support has already seen these.

## On your own work
at: Mark which ones a reader types and which ones they read
Try local forms in your program. Warn about what it accepts silently.
