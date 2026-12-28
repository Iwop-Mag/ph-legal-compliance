# Checks

Every check has an ID. Use the same ID in `LEGAL-ISSUES.md` so that the developer can find the rule behind each issue.

**How to read the tables:** a check passes only if the "Passes when" cell is true. Law names are short here. The full names, numbers and links are in the law files. The exact words of the law behind each check are in [`citations.md`](citations.md).

## Contents

- [TRK: Tracking and IP address leaks](#trk-tracking-and-ip-address-leaks)
- [DAT: Personal data](#dat-personal-data)
- [SEC: Security](#sec-security)
- [DOC: Required pages](#doc-required-pages)
- [AGE: Minors](#age-minors)
- [PAY: Payments and selling](#pay-payments-and-selling)
- [CON: Content and honesty](#con-content-and-honesty)
- [ACC: Accessibility](#acc-accessibility)
- [MSG: Email, SMS and push](#msg-email-sms-and-push)
- [CTR: Contracts and terms](#ctr-contracts-and-terms)

---

## TRK: Tracking and IP address leaks

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **TRK-01** | No IP address leak | No request goes to another company's server before consent, unless the user asked for that feature or the site cannot work without it | DPA, GDPR, ePrivacy |
| **TRK-02** | Fonts are self-hosted | No request to `fonts.googleapis.com`, `fonts.gstatic.com`, `fonts.google.com`, Adobe Fonts or another font host | GDPR (LG München I, 3 O 17493/20) |
| **TRK-03** | Consent comes first | Non-essential cookies, storage and scripts wait for a clear yes | ePrivacy Art. 5(3), GDPR Art. 7, NPC Circular 2023-04 |
| **TRK-04** | "No" is respected | After a refusal or withdrawal, nothing is sent and non-essential cookies are removed | Same as TRK-03, CCPA |
| **TRK-05** | Stored consent is valid | The saved choice has a date and version, expires within 12 months, and is asked again when a tracker or purpose is added | GDPR Art. 7(1), NPC Circular 2023-04 |
| **TRK-06** | No keystroke capture | Session recording and analytics never record what people type | DPA, GDPR Art. 5 and 25, wiretap laws |
| **TRK-07** | SDKs are audited | Every third-party SDK is listed with what it collects, and unused ones are removed | GDPR Art. 28, DPA Sec. 14 and 21 |
| **TRK-08** | Browser opt-out is honoured | A Global Privacy Control signal turns off sale, sharing and ad targeting, and the user can see that it did | CCPA and other US state laws |
| **TRK-09** | Ad pixels send only what was agreed | Meta Pixel and its server version (Conversions API) start only after a yes to advertising, never receive form contents or sensitive pages, and the Privacy Policy names Meta | DPA Sec. 13 and 16(b), DPA rules Sec. 20(b), ePrivacy Art. 5(3), GDPR Art. 9 |

**Where to look**

- `<script>`, `<link>`, `<iframe>`, `<img>`, CSS `@import` and `url()` that point to another domain.
- Embeds that people forget: YouTube, Google Maps, reCAPTCHA, Gravatar, social buttons, chat widgets, CDN copies of jQuery or Bootstrap.
- `preconnect` and `dns-prefetch` tags. These contact the other server too.
- Server-side forwarding: conversion APIs, webhooks, log services that receive the visitor's IP address.
- Mobile SDKs that start in `AppDelegate`, `MainApplication` or `App.tsx` before any choice is shown.
- For `TRK-04`, read the code path for "Reject". Many banners save the choice and never check it again.
- For `TRK-06`, look for `maskAllInputs: false`, `data-hj-allow`, `inputSanitizer: false`, and custom `keydown` or `input` listeners that send data.
- For `TRK-09`, look at the third argument of `fbq('init', ...)`. An email address or phone number there is "advanced matching". It can also be switched on in the Meta dashboard, where the code does not show it, so ask. Then read every `fbq('track', ...)`: a product name, a page address or a search term can reveal health, religion or sexual life. Check that the server version reads the same consent.

> [!NOTE]
> `next/font/google` and `@fontsource/*` packages pass `TRK-02`. They download the font at build or install time and serve it from the project's own domain. Flutter's `google_fonts` package fails unless runtime fetching is turned off and the files are bundled.

---

## DAT: Personal data

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **DAT-01** | Only needed data | Every field has a purpose the feature cannot work without | DPA Sec. 11(d), GDPR Art. 5(1)(c) |
| **DAT-02** | Legal basis is known | Each purpose has a stated basis: consent, contract, legal duty, legitimate interest | DPA Sec. 12, GDPR Art. 6 |
| **DAT-03** | Sensitive data has its own consent | Sensitive data is avoided, or collected with separate, specific consent and extra protection | DPA Sec. 13, GDPR Art. 9 |
| **DAT-04** | Users can use their rights | A working way to see, correct, export, object to and delete data | DPA Sec. 16, GDPR Art. 12 to 22, CCPA |
| **DAT-05** | Data has an end date | Each data type has a retention period and something that deletes it | DPA Sec. 11(e), GDPR Art. 5(1)(e), COPPA |
| **DAT-06** | Transfers are covered | Each processor and country is listed, with a data processing agreement and a transfer basis | GDPR Art. 28 and 44 to 49, DPA Sec. 21 |
| **DAT-07** | Risk was assessed | A privacy impact assessment exists for risky processing: children, health, tracking at scale, profiling | GDPR Art. 35, NPC Circular 2023-06 |
| **DAT-08** | Ready for a breach | A named person and written steps that can meet a 72-hour deadline | DPA Sec. 20(f), NPC Circular 16-03, GDPR Art. 33 and 34 |
| **DAT-09** | Officer and registration | A data protection officer is named, and NPC registration was checked against the thresholds | NPC Circular 2022-04, GDPR Art. 37 |
| **DAT-10** | Automated decisions are fair | People are told about profiling or automated decisions and can ask for a human | DPA Sec. 16, GDPR Art. 22, EU AI Act |
| **DAT-11** | Face scans need a clear yes | No face is detected, matched or analysed before the person was told why and agreed. There is another way for people who refuse, and face data is deleted when the purpose ends | DPA Sec. 3(g), 12 and 16, GDPR Art. 9, Illinois BIPA |
| **DAT-12** | Camera and microphone wait for the user | They start only after the user presses something that says what will happen and why, only what is needed is opened, it is visible while on, and it stops when the user leaves | DPA Sec. 12 and 16, RA 4200, RA 9995 |
| **DAT-13** | Nobody is recorded without knowing | Calls, meetings and AI note-takers record or transcribe only after **everyone** taking part agreed. An AI that answers a call says so first. Someone who refuses can go on without being recorded | RA 4200 Sec. 1, *Ramirez v. Court of Appeals*, DPA, California Penal Code Sec. 632 |

**Where to look**

- Database schema, migrations, models, form fields, API payloads, analytics event properties.
- Android permissions, `Info.plist` usage texts, `navigator.geolocation`, camera, microphone, contacts.
- Logs. Printing a whole request object usually prints passwords and tokens as well.
- `SELECT *` results sent to the browser. The page shows three fields and the network panel shows thirty.
- For `DAT-04`, "delete" must reach backups, search indexes, file storage and third parties, not only hide the account.
- For `DAT-12`, a request on page load fails, even though the browser shows its own prompt. That prompt does not say why. Look for `getUserMedia` outside a click handler, `audio: true` when only a picture is needed, and streams whose tracks are never stopped.
- For `DAT-13`, look for settings that start by themselves: `record: true` or `record-from-answer` on a call, a bot that joins every meeting in the calendar, a transcription service opened when the call connects. Then find where the yes of **each** person is asked and stored, including those who join late.

> [!WARNING]
> **Philippine law has a longer list of sensitive data than the GDPR.** Under DPA Sec. 3(l) it includes **age, marital status, education, race, religion, health** and **government-issued numbers** such as SSS, TIN and licence numbers. A birthdate field therefore falls under both `DAT-03` and `AGE-01`. Ask for the least that works: "I am 18 or older" is better than a birthdate, and a birth year is better than a full date.

---

## SEC: Security

Privacy laws require "appropriate" security, so weak security is a legal issue as well as a technical one.

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **SEC-01** | No secrets in the code | No keys, passwords or tokens in files, Git history or the browser bundle | DPA Sec. 20, GDPR Art. 32 |
| **SEC-02** | Encrypted in transit and at rest | HTTPS everywhere, and sensitive fields and backups are encrypted | NPC Circular 2023-06, GDPR Art. 32 |
| **SEC-03** | Passwords are hashed properly | Argon2id, bcrypt or scrypt. Never MD5, SHA-1 or plain text | GDPR Art. 32, OWASP ASVS |
| **SEC-04** | Users see only their own data | Every endpoint checks who is asking, and input is validated and queries are parameterised | DPA Sec. 20, GDPR Art. 32, RA 10175 |
| **SEC-05** | Safe cookies and headers | Session cookies use `Secure`, `HttpOnly` and `SameSite`, and basic security headers are set | OWASP ASVS |
| **SEC-06** | Logs hold no personal data | No passwords, tokens, card data or full personal records in logs or error reports | DPA Sec. 11, GDPR Art. 5 |
| **SEC-07** | Passwords and emails stay private | A password is never shown, emailed, put in a link or returned by the server. An email address reaches nobody the owner did not agree to: no open lists, no shared "To" line, no extra fields in an API answer, no "this email is registered" message | DPA Sec. 20, 26 and 32, RA 10175 Sec. 4(a)(5), GDPR Art. 5(1)(f) |

If a real secret is found, tell the developer right away: **revoke it first, then remove it**. Deleting the line does not help because Git keeps the history. Never read or print the value: work from the scanner's masked output and let the developer check it.

**For `SEC-07`, both kinds count.** The Data Privacy Act punishes giving access through negligence (Sec. 26) as well as disclosing on purpose without consent (Sec. 32). Follow the `password` and `email` fields to every place that sends or shows them: emails, links, API answers, exports, admin pages, error messages, webhooks and public files. If data has already leaked, go to `DAT-08` at once, because the 72 hours may be running.

---

## DOC: Required pages

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **DOC-01** | Privacy Policy | Reachable from every page and at every point of collection, and it matches what the code does | DPA Sec. 16, NPC Circular 2023-04, GDPR Art. 13 and 14 |
| **DOC-02** | Terms of Service | Reachable from every page and accepted at sign-up or purchase | E-Commerce Act, CRD |
| **DOC-03** | Refund Policy | Shown before payment and not weaker than the law | Consumer Act, ITA Sec. 20, CRD |
| **DOC-04** | Cookie Policy | Lists each cookie or storage key with its owner, purpose and lifetime | ePrivacy, GDPR |
| **DOC-05** | Cookie Consent Banner | Every row of Stage 1 in `SKILL.md` is true | ePrivacy, GDPR, NPC Advisory 2023-01 |
| **DOC-06** | Form consents | Separate, unticked box per purpose, with a link to the Privacy Policy and a stored record | GDPR Art. 7, NPC Circular 2023-04 |
| **DOC-07** | Business identity | Legal name, address and working contact details on the site | ITA Sec. 23(f), E-Commerce Directive Art. 5 |

**Compare each page with the code.** A policy that says "we do not share data" on a site that loads Meta Pixel is worse than no policy. An empty page, "Lorem ipsum" or an unfilled `[Company Name]` counts as missing.

The contents of each page are listed in [`page-contents.md`](page-contents.md).

---

## AGE: Minors

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **AGE-01** | Age check at sign-up | Every sign-up asks for age in the least intrusive way that works, and the server enforces it | COPPA, GDPR Art. 8, DPA |
| **AGE-02** | Parental consent | No child's data is collected or shared before a parent gives verifiable consent, with a **separate** consent for sharing with third parties | COPPA (amended rule), GDPR Art. 8, NPC guidance |
| **AGE-03** | No profiling of children | No behavioural ads, no ad SDKs, no public-by-default profiles for minors | DSA Art. 28, COPPA |
| **AGE-04** | Adults-only notice | If minors are not allowed, the terms **and** the first-visit banner say so and ask the visitor to confirm | COPPA, contract law |
| **AGE-05** | Child safety | Services with messages or uploads can report, remove and preserve child abuse material | RA 11930, RA 7610 |

**Ages to use**

| Place | Below this age, a parent must consent |
| --- | --- |
| Philippines | 18, the age of legal capacity |
| United States | 13 (COPPA) |
| European Union | 13 to 16, set by each country. Use 16 if in doubt |

> [!WARNING]
> A checkbox that says "I am 18" is the minimum, not proof. If the product is clearly attractive to children (cartoon style, games, school topics), or is only lawful for adults (gambling, alcohol, adult content), a checkbox is not enough. Rate it ⛔ and recommend a stronger check that does not store ID documents.

---

## PAY: Payments and selling

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **PAY-01** | No hidden fees | The first price shown includes every unavoidable fee and tax, and extras are not pre-ticked | Consumer Act Art. 81, UCPD, CRD Art. 22 |
| **PAY-02** | Clear order step | Item, total, delivery and seller are shown right before a button that says it costs money, such as "Buy now" | CRD Art. 8(2) |
| **PAY-03** | Refunds and returns work | The policy is matched by a real process, with no "no return, no exchange" wording | Consumer Act, ITA Sec. 20 |
| **PAY-04** | EU withdrawal function | EU buyers have an always-visible "withdraw from contract here" function, a confirm step and an emailed receipt | CRD Art. 11a |
| **PAY-05** | Subscriptions are honest | Price, period and renewal are shown before payment, and cancelling is as easy as joining | ROSCA, CRD, US state renewal laws |
| **PAY-06** | Card data is not touched | A payment provider's hosted fields are used, and card number and CVV never reach the project's server | PCI DSS 4.0.1 |
| **PAY-07** | Receipts and tax | Buyers get an invoice or receipt, and VAT on digital services was checked | ITA Sec. 23(h), RA 12023 |
| **PAY-08** | Complaints channel | Buyers can complain inside the product and get an answer | ITA Sec. 21, 23(i) and 24 |

**Where to look:** follow one purchase through the code and add up every line item. Compare the total with the first price on the product page. Search for words like "convenience fee", "service fee" and "handling fee".

---

## CON: Content and honesty

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **CON-01** | No fake reviews | Every review, rating and testimonial comes from a real customer, and its source can be shown | UCPD Annex I, FTC 16 CFR 465, Consumer Act |
| **CON-02** | No unproven claims | Every number, award, comparison, health claim and "eco-friendly" has proof | Consumer Act Art. 110, UCPD, FTC Act |
| **CON-03** | No dark patterns | No fake timers, false scarcity, guilt wording, hidden opt-outs or repeated nagging | NPC Advisory 2023-01, DSA Art. 25, UCPD |
| **CON-04** | Images and media are licensed | Each image, video, icon and sound has a known source, licence and credit, and all licence conditions are met | IP Code, EU copyright rules, DMCA |
| **CON-05** | Code and font licences | Dependencies are compatible with how the project is released, and required notices are included | IP Code, licence terms |
| **CON-06** | Real people agreed | Use of someone's name, image, story or data has permission, and they can ask for removal | DPA, GDPR Art. 17, Civil Code Art. 26 |
| **CON-07** | AI is labelled | Chatbots say they are AI, and realistic AI images, audio, video and public-interest text are marked | EU AI Act Art. 50 |
| **CON-08** | Report and remove | Users can report illegal content, and the operator can take it down and keep evidence | DSA Art. 16, ITA Sec. 15, RA 11930, US Take It Down Act |

**Signs of fake reviews:** names and texts hard-coded in a component, stock photos as avatars, Faker or seed scripts, a star rating in structured data with no review system behind it.

**Signs of dark patterns:** a countdown that restarts on refresh, "12 people are viewing this" from `Math.random()`, "No thanks, I don't like saving money", a grey "Reject" link beside a bright "Accept" button.

**Stock images:** "free" still has conditions. Read the licence of each site and record source, author, licence and date in a credits page. Common limits: no resale of the unchanged photo, no implied endorsement by the people shown, no use as a logo.

---

## ACC: Accessibility

**Target: WCAG 2.2 level AA.** It covers the older versions that Philippine, EU and US rules refer to.

| ID | Check | Passes when |
| --- | --- | --- |
| **ACC-01** | Alternative text | Every meaningful image, chart and `<svg>` has a text alternative, and decorative ones use `alt=""` |
| **ACC-02** | Contrast | Text is at least 4.5:1, large text 3:1, and buttons, borders and focus rings 3:1, in every theme |
| **ACC-03** | Keyboard | Everything works with Tab, Shift+Tab, Enter, Space, Esc and arrow keys, in a logical order, with no trap |
| **ACC-04** | Visible focus | The focused element is always clearly visible and not covered by a sticky header |
| **ACC-05** | Forms | Every field has a real label, errors are explained in text, and login does not depend on a memory or puzzle test |
| **ACC-06** | Structure | Page language, unique titles, one main heading, ordered headings, landmarks and a skip link |
| **ACC-07** | Media and motion | Captions for video, no autoplay sound, no flashing, and reduced motion is respected |
| **ACC-08** | Zoom and touch | Zoom is not blocked, 400% zoom works, targets are at least 24×24 CSS pixels, and dragging has an alternative |
| **ACC-09** | Accessibility statement | A page states the level reached, known gaps and a contact |
| **ACC-10** | Buttons and links say what they do | Each one has a name that tells its purpose without the surrounding picture, such as "Remove Barako beans from cart". Not empty, and not "button" or "icon". A link that says "here" passes only when its own sentence explains it |

**Laws:** EU Accessibility Act, Magna Carta for Disabled Persons (RA 7277), DICT MC 2017-004, ADA, UK Equality Act. The law files say who each one covers.

**How to check**

- Contrast: `node scripts/scan.mjs --contrast "#767676" "#ffffff"`
- Keyboard: a `<div>` or `<span>` with a click handler fails unless it has a role, a tab stop and key handling. Use a `<button>` instead.
- Names: read only the names of all buttons and links, as a screen reader lists them. "Button, button, button" fails. Where a list repeats a button, the name includes the item. If there is visible text, the name must contain it.
- Focus: `outline: none` without a replacement style fails.
- React Native: check `accessibilityLabel`, `accessibilityRole` and touch target size.
- Do not add an accessibility overlay widget as a fix. It does not repair the code and it loads another third-party script.

**Writing alt text:** say what the image tells the user in this place. Look at the image first. If you cannot open it, report it instead of guessing from the file name.

---

## MSG: Email, SMS and push

| ID | Check | Passes when | Laws |
| --- | --- | --- | --- |
| **MSG-01** | Opt-in first | Marketing messages go only to people who agreed, with a record of when and how | ePrivacy Art. 13, DPA, CASL |
| **MSG-02** | Unsubscribe works | Every automated or marketing email has a visible link that works in one step without login, plus `List-Unsubscribe` headers | CAN-SPAM, ePrivacy Art. 13, RFC 8058 |
| **MSG-03** | Honest sender | Real sender name, postal address where required, and a subject line that matches the content | CAN-SPAM, E-Commerce Directive Art. 6 |
| **MSG-04** | SMS, calls and push | Separate consent for each, and every message names the sender and says how to stop. In the Philippines, no broadcast texts between 9 PM and 7 AM | NTC MC 03-03-2005, DPA, TCPA, ePrivacy |
| **MSG-05** | STOP stops the texts | A reply of STOP is received, stored, and checked right before **every** later marketing text, from every number, campaign and provider. At most one confirmation follows, without marketing | DPA rules Sec. 34(b), GDPR Art. 21(3), US 47 CFR 64.1200(a)(10) |

Messages the user needs, such as receipts and password resets, do not need an unsubscribe link. Adding marketing to them does.

**Where to look:** the mail library, templates, queues and cron jobs. Then check that the unsubscribe link changes a field that the sending code reads.

**For `MSG-05`, follow one STOP through the code:** the webhook for incoming texts, the field it sets, and the send function. It fails when nothing listens to replies, when only the current campaign ends, when messages already waiting in the queue still go out, when an import or a new sign-up form switches the person on again, or when only the exact word `STOP` in capitals counts. It is the customer's decision, so no "Are you sure?" and no reason is asked.

---

## CTR: Contracts and terms

The Philippine rule behind each check, with sources, is in [`contracts-philippines.md`](contracts-philippines.md).

| ID | Check | Passes when |
| --- | --- | --- |
| **CTR-01** | Real agreement | Terms are linked beside the button, accepted by a clear action, and the version and date are stored |
| **CTR-02** | Both sides are bound | Changes, suspension and prices need a reason and notice |
| **CTR-03** | Lawful liability limit | The cap is reasonable and does not cover fraud, bad faith or gross negligence |
| **CTR-04** | Consumer rights intact | Warranty, repair, replacement and refund are not waived |
| **CTR-05** | Ownership in writing | Client and contractor work says who owns the copyright, and from when |
| **CTR-06** | Reasonable restrictions | A non-compete or exclusive deal is limited in time, trade and place |
| **CTR-07** | Fits the country | Governing law, court and arbitration make sense for a Philippine user, with no clauses that exist only in US law |
| **CTR-08** | Fair money terms | Interest, penalties and renewals are written, in proportion and announced |
| **CTR-09** | A clean ending | Notice, unused time, return of data and surviving duties are stated |

**Where to look:** `terms`, `tos`, `eula`, `agreement`, `contract` and `LICENSE` files, the sign-up handler (does it store the accepted version?), and text inside checkout and account components.
