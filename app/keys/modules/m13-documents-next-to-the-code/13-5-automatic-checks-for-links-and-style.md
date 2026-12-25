# Key points · 13.5 Automatic checks for links and style

## What this lesson covers
at: what a program can check in a page
What programs catch, the two checks of this course, other tools, and automation.

## The smoke alarm
at: An **automatic check** is a program that reads your pages
It reports what breaks a rule. The course checks links and the commands in a guide.

## What passes is not proven
at: the link check reports that all 4 links work
The poor pages pass. Form and style linters catch other faults, not wrong facts.

## On every change
at: A check can run by itself on each pull request
A workflow file in your repository runs your own check command.

## What the file needs
at: The file expects two things in that repository
A `docs/` folder and your check script. It only reads, and holds no key. A full commit number pins an exact copy.

## Know what a check reads
at: Read a check before you trust it
Know what it skips. Let certain faults block and judgements warn.

## Why it matters
at: A noisy check gets switched off
Machines check every link; reviewers read for meaning. Start with few rules.

## On your own work
at: Pick the fault that a reader reported last
Run one check by hand until its report is understood, then automate.
