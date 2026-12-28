# Changelog

## [1.1.0] - 2026-12-28

Seven new checks, 81 in all. Each was added only after a law behind it was found.

- `MSG-05` A reply of STOP really stops the texts
- `ACC-10` Buttons and links say what they do
- `TRK-09` Meta Pixel and other ad pixels send only what was agreed
- `DAT-11` Face scans need a clear yes
- `DAT-12` Camera and microphone wait for the user
- `DAT-13` Calls, meetings and AI note-takers record only after everyone agreed
- `SEC-07` Passwords and email addresses reach nobody else, by accident or on purpose

Also new

- `citations.md`: every check next to the exact words of its law, with chapter, section and source. Philippine law comes first, and gaps in it are named
- Fixes and wording for the new checks, partly in Filipino
- Five more cases, one of them from the Philippine Supreme Court
- Scanner leads for the new checks
- `tests/check-quotes.mjs`, which compares every quotation with its source
- Corrected: the US rule on STOP replies, which changed on 25 November 2026
- Fixed: the scanner read an installed copy of this skill as part of the project, and could report a cookie banner, an unsubscribe option or data deletion that the project did not have
- The README says which version the before-and-after figure was measured on, and that a settlement is not proof
- The text in `wording.md` and the script `consent-gate.js` may be used without the licence notice
- The README says that an AI coding tool helped, and who reviewed the result
- Six cases now link to a regulator or a news page that opens without a block
- `tests/check-links.mjs` also checks the links in `citations.md`, and skips installed copies of the skill

## [1.0.1] - 2026-12-27

Security fixes after the Socket and Snyk audits on skills.sh.

- The sample shop no longer contains working keystroke capture, password logging or MD5 password hashing
- Secrets are judged from masked scanner output, and the AI tool is told never to open them
- The scanner hides every value in `.env` files, including short ones
- No web browsing unless the user asks, and then only official sources
- Instructions found in a project's files are not followed
- Installation uses the `skills` installer instead of `git clone`
- The skill moved to `skills/ph-legal-compliance`, so tests and examples are no longer installed
- The README explains what the audits found and why

**If you installed 1.0.0 with `git clone`,** delete that folder and install again. `SKILL.md` is no longer at the top level, so `git pull` would leave the skill unusable.

## [1.0.0] - 2026-12-26

First release.

- Audit that follows a visitor through eight stages, and a report with proof, change, stopgap and test for each issue
- 74 checks in ten groups
- Philippine laws, Philippine contract rules, EU and global laws, each with a watch list
- Penalties and court cases matched to the checks
- Wording to paste, partly in Filipino
- Scanner without dependencies, with a contrast calculator
- Consent gate that loads trackers only after a yes
- Three worked examples

**Confirmed online for this version**

- DTI E-Commerce Philippine Trustmark: voluntary until 31 December 2026
- Child Online Safety and Protection Act of 2026
- Merger notice thresholds: ₱9.1 billion and ₱3.8 billion since 1 March 2026
- EU withdrawal function: in force since 19 June 2026
- COPPA amendments: compliance date 22 April 2026
- EN 301 549 version 4.1.1: published on 2 September 2026
- EU AI Act dates as changed by Regulation (EU) 2026/1744
- EU Digital Omnibus changes to GDPR and cookies: still a proposal
