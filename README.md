# PH Legal Compliance

### Disclaimer
**This is not legal advice.** No lawyer has reviewed this skill yet. It is based on publicly available laws and may contain mistakes or be out of date. It can point out possible problems, but it cannot confirm that your project is lawful. Ask a qualified lawyer before relying on it. Use it at your own risk.

**Finds the gap between what your site says and what its code does, before a customer or the NPC does.**

[![skills.sh](https://skills.sh/b/Iwop-Mag/ph-legal-compliance)](https://skills.sh/Iwop-Mag/ph-legal-compliance)
[![Tests](https://github.com/Iwop-Mag/ph-legal-compliance/actions/workflows/test.yml/badge.svg)](https://github.com/Iwop-Mag/ph-legal-compliance/actions/workflows/test.yml)
[![Laws checked](https://img.shields.io/badge/laws%20checked-26%20Dec%202026-1e5bb8)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-17202b)](LICENSE)

![A visit to the sample shop, before and after. On opening the page, six other servers are contacted before and two after. After pressing Reject and reloading, the same six and the same two. While typing a password, every key is sent before and nothing after.](examples/before-after.png)

*Measured on the sample shop as it was in version 1.0.0. The copy in this repository no longer sends what is typed. [Why](#security-audits).*

An open-source skill for Claude Code and other AI coding tools. It reads your repository against Philippine law, fixes what is safe to fix, and writes `LEGAL-ISSUES.md`: what stops the release, why, and the exact change to make. When people abroad use your product, it adds the EU, US and UK rules that reach you.

## Install

```bash
npx skills add Iwop-Mag/ph-legal-compliance
```

This works on Windows, macOS and Linux, and needs Node.js. Add `-g` to install it for all your projects. The installer asks which AI tools to set up, and supports others that read the [Agent Skills format](https://agentskills.io).

A skill is a set of instructions your AI tool will follow, so read [`SKILL.md`](skills/ph-legal-compliance/SKILL.md) before you install it. Security scanners have flagged this one, and [the reasons are explained below](#security-audits).

The installer belongs to skills.sh and sends it anonymous usage data. Set `DISABLE_TELEMETRY=1` first if you do not want that.

Then open a project and ask in your own words:

> Is this ready to deploy? Check the legal side.
>
> Audit this shop, but report only.
>
> Puwede na ba itong i-launch? Pa-check ng privacy at terms.
>
> A client asked me to build this. What do we need in writing?

## It follows your visitor

Most checklists start with documents. This one starts with a person opening your site, and asks what is true at each step.

| Stage | The question | Typical find |
| --- | --- | --- |
| **1. Arrive** | Who else learns that I am here? | A Google Fonts link sends every IP address away |
| **2. Join** | Why do you need this about me? | Civil status is saved, and nothing ever reads it |
| **3. Use** | Is this true, can everyone use it, and who is listening? | An AI note-taker records before anyone agreed |
| **4. Pay** | Is the first price the last price? | ₱25 is added at checkout |
| **5. Hear from you** | Did I agree to this, and does STOP work? | A customer replies STOP, and the texts go on |
| **6. Leave** | Is going as easy as coming? | No way to delete an account |
| **7. Small print** | Does this text fit the Philippines? | A jury waiver, in a country without juries |
| **8. Backstage** | Could you prove it to the NPC? | No end date for any data |

## What you get

Every issue has the same shape, so you can act on it without asking anything back. This one is from the [sample report](examples/coffee-shop.md):

> ### LI-005 · ₱25 appears at the last step
>
> `PAY-01` · Traced · `src/Checkout.jsx:12` · Needs your yes
>
> **What happens:** The product costs ₱350. At checkout it costs ₱375, and nothing on the page explains the difference.
>
> **Why it counts:** Goods may not be sold above the price shown (Consumer Act Art. 81). The size does not matter: two British driving schools were fined £4.2 million in 2026 over a £3 booking fee.
>
> ```diff
> - <p>Total: {price + convenienceFee}</p>
> + <p>Total: ₱{price}, all fees included</p>
> ```
>
> **If it has to wait:** Set `convenienceFee` to 0 until the prices are updated.
>
> **Proof it is fixed:** The first price a buyer sees equals the amount charged.

Full examples: [a shop with 19 issues](examples/coffee-shop.md), [the same shop after the safe fixes](examples/coffee-shop-after.md), and [a site that passes](examples/notes-site.md).

## Checks with consequences

The checks are tied to cases where somebody paid for the same mistake.

| The mistake | What happened |
| --- | --- |
| "Reject" did not work, and nobody had tested it | Healthline, $1.55 million, 2025 |
| Too much sensitive data, and consent that was not free | World App, ordered by the NPC to stop in the Philippines, 2025 |
| A small fee left out of the first price | AA Driving School and BSM, £4.2 million, 2026 |
| Passwords kept as MD5 | EDF, €600,000, 2022, among other failings |
| Marketing email without a way out | Experian, $650,000, 2023 |

Healthline and Experian settled. A settlement ends a case and does not prove what was alleged.

Every source, and more cases: [`cases.md`](skills/ph-legal-compliance/references/cases.md).

## What it knows

81 checks, and more than 100 laws, rules and standards.

| File | Inside |
| --- | --- |
| [Philippine laws](skills/ph-legal-compliance/references/laws-philippines.md) | Data Privacy Act and NPC issuances, Internet Transactions Act, Cybercrime Prevention Act, E-Commerce Act, Consumer Act, Anti-OSAEC Act, AFASA, VAT on digital services, accessibility |
| [Contracts in the Philippines](skills/ph-legal-compliance/references/contracts-philippines.md) | Terms copied from the US that do not work here, liability limits, who owns commissioned code, non-competes, NDAs, software licences, unpaid clients |
| [EU laws](skills/ph-legal-compliance/references/laws-eu.md) | GDPR, ePrivacy, Accessibility Act, Digital Services Act, AI Act, the withdrawal function of 2026 |
| [Global laws](skills/ph-legal-compliance/references/laws-global.md) | COPPA, CCPA, UK GDPR, 13 more countries, app stores, WCAG, PCI DSS |
| [Citations](skills/ph-legal-compliance/references/citations.md) | Every check next to the exact words of its law, with chapter, section and a link that opens without an account. It says so where no Philippine law was found |
| [Wording](skills/ph-legal-compliance/references/wording.md) | Banner, consent, refund, deletion and contract text to paste, partly in Filipino |
| [Fixes](skills/ph-legal-compliance/references/fixes.md) | Self-hosted fonts, consent gate, unsubscribe, STOP for texts, Meta Pixel, camera, recording, age check and more |

## How far you can trust it

- **Findings carry a grade.** *Observed* means it was run and seen. *Traced* means the whole path was read. *Suspected* means a pattern matched, and that alone never stops a release.
- **It is tested on its own examples.** The banner and the before-and-after figure were checked in Chrome. The scanner was also run on larger open-source projects to reduce false alarms.
- **It is not legal advice, and not a certificate.** It can show a problem. It cannot prove that none is left. Ask a lawyer about anything important.
- **It sees code only.** Contracts, dashboards and daily practice are invisible to it.
- **Laws move.** Changes from 2025 and 2026 were confirmed online on 26 December 2026. The quotations in [`citations.md`](skills/ph-legal-compliance/references/citations.md) were compared with their sources word for word on 28 December 2026. Section numbers that are not quoted there were not all compared. Every law file ends with a watch list.
- **`LEGAL-ISSUES.md` lists open weaknesses.** In a public repository, consider keeping it out of Git until they are closed.

## Security audits

Skills listed on skills.sh are scanned by outside security companies. Version 1.0.0 **failed** two of those audits on 26 December 2026: [Socket](https://www.skills.sh/iwop-mag/ph-legal-compliance/ph-legal-compliance/security/socket) and [Snyk](https://www.skills.sh/iwop-mag/ph-legal-compliance/ph-legal-compliance/security/snyk). The scanners described real code and real instructions, so version 1.0.1 changed them.

**Why a legal checker sets off a security scanner.** This skill helps developers find keystroke recording, leaked keys and badly stored passwords in their own projects. To test that, it came with a small fake shop that had those problems on purpose. A scanner sees the code and cannot know why it is there. The skill reads the shop's files only in its tests and never runs them, and the shop has no server that could receive anything.

| What they flagged | Why it was there | What changed in 1.0.1 |
| --- | --- | --- |
| **Socket, high: malware.** The fake shop's `consent.js` sent every key press to `/log` | To test that the skill finds keystroke recording | The code no longer reads or sends anything |
| **Socket, low: anomaly.** The fake shop's `register.php` logged passwords and hashed them with MD5 | To test that the skill finds unsafe password handling | Passwords are hashed properly and never logged |
| **Snyk, high: credentials.** The AI tool opened files that may hold keys, to confirm a finding | To avoid false alarms | The AI tool is told not to open them. It works from output with the values hidden, and asks you |
| **Snyk, medium: outside content.** The AI tool could search the web, where a page may carry hidden instructions | To check whether a law had changed | No browsing unless you ask, and then only the official sources linked in the law files |
| **Snyk, medium: outside dependency.** This README told you to `git clone` from a personal account | It was the simplest way to install | The `skills` installer is used, and you are asked to read the skill first |

The fake shop and the examples have also moved out of the folder that gets installed. You receive only [`skills/ph-legal-compliance`](skills/ph-legal-compliance/).

**What the skill does on your computer**

- It reads the files of the project you point it at, and writes `LEGAL-ISSUES.md`. It edits other files only for small, safe fixes, and not at all if you ask for a report only.
- Its scanner makes no network requests and has no dependencies. You can [read it](skills/ph-legal-compliance/scripts/scan.mjs) in one file.
- It sends nothing to its authors. Your AI tool still sends what it reads to its own provider, as it does with any task.

**What may still be flagged.** The skill has to read a whole project, and it comes from a small publisher and not a large company. The rules for the AI tool are instructions, not a technical barrier. The links above show the latest results. If they report something that is not explained here, please [open an issue](https://github.com/Iwop-Mag/ph-legal-compliance/issues).

## Tech stack

| Layer | Tool and pinned version |
| --- | --- |
| Skill format | Agent Skills, `SKILL.md` |
| Runtime | Node.js 22.24.0, also tested on 18.20.8. Needed for the installer and the scanner |
| Dependencies | None |
| Scripts | JavaScript modules (`.mjs`), no build step |
| Accessibility target | WCAG 2.2 level AA |
| Tests | `node:test`, part of Node.js 22.24.0 |
| CI | GitHub Actions on `ubuntu-24.04`, `actions/checkout` 7.0.1, `actions/setup-node` 7.2.0 |

You can run the scanner on its own. It reads files, uses no network and hides secrets.

```bash
node skills/ph-legal-compliance/scripts/scan.mjs /path/to/project
node skills/ph-legal-compliance/scripts/scan.mjs --contrast "#767676" "#ffffff"
```

## Help improve it

The most useful contribution is a correction to a law. Give the law, the section and a link to an official source, and update the "Last checked" date. Lawyers and law students are especially welcome.

```bash
node --test tests/*.test.mjs    # must pass
node tests/check-links.mjs      # lists links that no longer open
node tests/check-quotes.mjs     # compares every quotation with its source. Needs pdftotext for two PDF files
```

[Open an issue](https://github.com/Iwop-Mag/ph-legal-compliance/issues) if it missed something or raised a false alarm.

## Credits

Inspired by the depth of [claude-legal-skill](https://github.com/evolsb/claude-legal-skill), which reviews contracts under mostly US practice. The text, checks and code here were written separately, for the Philippines and for codebases, with the help of an AI coding tool. The author reviewed them. No lawyer has. Font packages come from [Fontsource](https://fontsource.org/).

[MIT License](LICENSE). The text in [`wording.md`](skills/ph-legal-compliance/references/wording.md) and the script [`consent-gate.js`](skills/ph-legal-compliance/assets/consent-gate.js) may be used in any project without the licence notice.
