# Changelog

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
