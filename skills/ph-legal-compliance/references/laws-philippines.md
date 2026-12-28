# Philippine laws

Load this file when the operator, the users or the sales are in the Philippines. The Data Privacy Act and the Internet Transactions Act can both reach operators abroad who serve people in the Philippines.

**Last checked:** 26 December 2026. Recent changes were confirmed online. Older section numbers were not each compared with the official text, so when a finding depends on one, say that it was not confirmed and link the source.

## Contents

- [Privacy and data protection](#privacy-and-data-protection)
- [Online selling and payments](#online-selling-and-payments)
- [Cybercrime and online content](#cybercrime-and-online-content)
- [Children](#children)
- [Accessibility](#accessibility)
- [Intellectual property](#intellectual-property)
- [Special sectors](#special-sectors)
- [Watch list](#watch-list)

---

## Privacy and data protection

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**RA 10173**, Data Privacy Act of 2012 (DPA)](https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html) and its [IRR](https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/) | Any personal data is processed | Be open about it, collect only what is needed, have a legal basis, secure the data, respect user rights | `DAT` `TRK` `SEC` `DOC-01` |
| [**DPA rules**, Sec. 34(b), right to object](https://www.officialgazette.gov.ph/images/uploads/20160825-IRR-RA-10173-data-privacy.pdf) | Anyone says no to direct marketing, by link, by reply or in person | Stop processing their data for it. A text reply of STOP is such an objection | `MSG-02` `MSG-05` `TRK-04` |
| [**DPA**, Sec. 26 and 32](https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html) | Personal data reaches someone it should not | One to three years in prison and a fine from ₱500,000, through negligence (Sec. 26) or by disclosing without consent (Sec. 32). More for sensitive data | `SEC-07` |
| [**NTC Memorandum Circular 03-03-2005**, as amended](https://region7.ntc.gov.ph/faqs/) | Telephone companies and content providers send promotional texts in bulk | Prior consent, and no messages between 9 PM and 7 AM. For other senders, treat it as the safe standard | `MSG-04` |
| [**NPC Circular 2023-04**, Consent](https://privacy.gov.ph/wp-content/uploads/2024/05/2023-compendium-2.pdf) | Consent is the legal basis | Specific consent per purpose, a short notice at the moment of asking, withdrawal as easy as giving | `TRK-03` `TRK-05` `DOC-06` |
| [**NPC Advisory 2023-01**, Deceptive Design Patterns](https://privacy.gov.ph/wp-content/uploads/2024/05/2023-compendium-2.pdf) | Any consent screen or banner | No pre-ticked boxes, hidden "No", or guilt wording. Consent obtained this way is not valid | `CON-03` `DOC-05` |
| [**NPC Circular 2023-06**, Security of Personal Data](https://privacy.gov.ph/wp-content/uploads/2024/05/2023-compendium-2.pdf) | Any personal data is stored | Privacy impact assessment, access control, encryption, secure disposal | `SEC` `DAT-07` |
| [**NPC Circular 2023-07**, Legitimate Interest](https://privacy.gov.ph/wp-content/uploads/2024/05/2023-compendium-2.pdf) | The project relies on legitimate interest | Write down the balancing test. Not available for sensitive data | `DAT-02` |
| [**NPC Circular 16-03**, Breach Management](https://privacy.gov.ph/) and **NPC Advisory 2026-02** | A breach happens | Tell the NPC and the affected people within 72 hours when the breach is notifiable, using the NPC's online breach system | `DAT-08` |
| [**NPC Circular 2022-04**, Registration](https://privacy.gov.ph/) | 250 or more staff, **or** sensitive data of 1,000 or more people, **or** processing likely to put people at risk | Register the data protection officer and the data processing systems | `DAT-09` |
| [**NPC Advisory 2021-01**, Data Subject Rights](https://privacy.gov.ph/advisories/) | Any personal data is processed | Let people see, correct, object to, erase and move their data | `DAT-04` |
| [**NPC Advisory 2024-04**, AI Systems](https://privacy.gov.ph/advisories/) | AI is trained on or fed personal data | Tell people, limit the data, check for bias, allow a human review | `DAT-10` `CON-07` |
| [**NPC Advisory 2026-01**, Data Scraping](https://privacy.gov.ph/advisories/) | The project scrapes public pages or profiles | Public personal data is still protected. A legal basis and notice are needed | `DAT-02` `CON-06` |

**Facts that change what you report**

- **Sensitive personal information** (Sec. 3(l)) includes age, marital status, race, ethnic origin, colour, religion, philosophy, politics, health, education, genetics, sexual life, court cases, and government-issued numbers and records.
- **Faces and fingerprints** are not named in that list. They are still personal information when they identify someone, and the NPC stopped World App over iris scans in 2025. Ask for separate consent, and do not write that the Act lists them.
- **Cookies:** the NPC has no cookie-only circular. The normal rules on consent apply to cookies that identify people.
- **Penalties:** fines of up to 3% of annual gross income for grave infractions under NPC Circular 2022-01, capped at ₱5 million per act, plus prison terms and fines under the Act itself.

---

## Online selling and payments

Terms of service, liability limits and client contracts are in [`contracts-philippines.md`](contracts-philippines.md).

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**RA 11967**, Internet Transactions Act of 2023 (ITA)](https://lawphil.net/statutes/repacts/ra2023/ra_11967_2023.html) and its IRR (Joint Administrative Order 24-03) | Business-to-consumer or business-to-business sales online, where one side is in the Philippines or the site serves that market | See the table below | `PAY` `DOC-07` |
| [**RA 7394**, Consumer Act](https://lawphil.net/statutes/repacts/ra1992/ra_7394_1992.html) | Anything is sold to consumers | Show the true price, honour warranties, repair, replace or refund defective goods, no false advertising, no "no return, no exchange" notices | `PAY-01` `PAY-03` `CON-02` |
| [**RA 8792**, Electronic Commerce Act of 2000](https://lawphil.net/statutes/repacts/ra2000/ra_8792_2000.html) | Contracts, records or signatures are electronic | Keep records complete and retrievable, make acceptance of terms clear, keep electronic data confidential | `DOC-02` `SEC` |
| [**RA 12023**, VAT on Digital Services](https://lawphil.net/statutes/repacts/ra2024/ra_12023_2024.html) and BIR RR 3-2025 | Digital services are sold to customers in the Philippines, also from abroad | Check BIR registration, and charge and show 12% VAT where it applies | `PAY-07` |
| [**RA 11976**, Ease of Paying Taxes Act](https://lawphil.net/statutes/repacts/ra2024/ra_11976_2024.html) | The seller is registered in the Philippines | Issue proper BIR invoices | `PAY-07` |
| [**RA 11765**, Financial Products and Services Consumer Protection Act](https://lawphil.net/statutes/repacts/ra2022/ra_11765_2022.html) | Lending, wallets, investments, insurance | Clear fees and terms, fair treatment, a complaints process | `PAY-01` `PAY-08` |
| [**RA 12010**, Anti-Financial Account Scamming Act (AFASA)](https://lawphil.net/statutes/repacts/ra2024/ra_12010_2024.html) | Wallets, banks and their technology suppliers | Strong login, fraud detection, support for holding disputed funds | `SEC` |

**Duties under the Internet Transactions Act**

| Role | Main duties |
| --- | --- |
| **Online shop** that sells its own goods or services (Sec. 23) | Business name, address and contact details on the homepage. Goods match their description. Customer data is kept private. An invoice or receipt is issued. Complaints can be made in the shop. |
| **Marketplace** with many sellers (Sec. 21) | Collect and verify seller identity before listing. Show price, brand, condition and description. Block regulated goods without permits. Provide a complaints process. |
| **Other digital platforms** (Sec. 22) | Separate business accounts from private ones. Show seller details. Provide a complaints process. Protect data. |
| **Everyone** | Act on takedown orders from the trade department (DTI). A platform that ignores notice of unsafe or prohibited goods shares the liability (Sec. 26 and 27). |

Not covered: sales between private persons, and online media content (Sec. 3). Deceptive sales practices online carry fines from ₱20,000 up to ₱1 million (Sec. 29).

---

## Cybercrime and online content

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**RA 10175**, Cybercrime Prevention Act of 2012](https://lawphil.net/statutes/repacts/ra2012/ra_10175_2012.html) | Every online project | No feature that enables illegal access, interception, identity theft, computer fraud or cyber-squatting. Service providers must keep certain traffic and subscriber data for law enforcement (Sec. 13) | `SEC-04` `TRK-06` `CON-08` |
| [**RA 4200**, Anti-Wiretapping Law](https://lawphil.net/statutes/repacts/ra1965/ra_4200_1965.html) | Calls, meetings or private conversations are recorded or transcribed, also by an AI tool | Record only when **all** parties agreed. Passing on a transcript of a secret recording is also an offence. Taking part in the call is no excuse ([*Ramirez v. Court of Appeals*](https://lawphil.net/judjuris/juri1995/sep1995/gr_93833_1995.html), 1995). Whether silent consent is enough was not confirmed, so ask for a clear yes | `DAT-13` `DAT-12` `TRK-06` |
| [**RA 9995**, Anti-Photo and Video Voyeurism Act](https://lawphil.net/statutes/repacts/ra2010/ra_9995_2010.html) | Users can upload images or video, or the project opens a camera | No capture of intimate images without consent. Reporting and fast removal of those that are shared | `CON-08` `DAT-12` |
| [**RA 11313**, Safe Spaces Act](https://lawphil.net/statutes/repacts/ra2019/ra_11313_2019.html) | Users can message or comment | Tools to report and block online sexual harassment | `CON-08` |
| [**RA 386**, Civil Code, Art. 26](https://lawphil.net/statutes/repacts/ra1949/ra_386_1949.html) | Real people are named, shown or described | Respect for dignity and privacy, and a way to ask for removal | `CON-06` |

---

## Children

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**RA 11930**, Anti-OSAEC and Anti-CSAEM Act](https://lawphil.net/statutes/repacts/ra2022/ra_11930_2022.html) | Users can upload, message, stream or share files | Block and remove child sexual abuse material, keep the evidence, report it to the authorities. Read Sec. 9 for the exact time limits | `AGE-05` |
| [**RA 7610**, Special Protection of Children](https://lawphil.net/statutes/repacts/ra1992/ra_7610_1992.html) | Children use or appear in the project | No content or feature that exploits or harms children | `AGE-05` |
| [**NPC Advisory 2024-03**, Child-Oriented Transparency](https://privacy.gov.ph/advisories/) | Children are likely to use the project | Privacy notices that a child can understand, privacy-protecting defaults, parental involvement | `AGE-02` `AGE-03` |
| **NPC public advisory of September 2026** on age assurance | Social platforms, games and similar services | Effective age checks that protect privacy, and no profiling that pushes harmful content to children | `AGE-01` `AGE-03` |

A person under 18 cannot give valid consent alone. A parent or guardian must agree.

---

## Accessibility

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**RA 7277**, Magna Carta for Disabled Persons](https://lawphil.net/statutes/repacts/ra1992/ra_7277_1992.html), as amended | Services to the public | No discrimination against persons with disabilities | `ACC` |
| [**DICT Memorandum Circular 2017-004**, Philippine Web Accessibility Policy](https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/) | Government websites, and private companies that build or host them | WCAG 2.0. Meeting WCAG 2.2 AA covers this | `ACC` |

For a private Philippine site, report accessibility problems as risk and good practice unless EU or US users bring in stricter law.

---

## Intellectual property

Who owns commissioned work, and what software licences must contain, is in [`contracts-philippines.md`](contracts-philippines.md).

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**RA 8293**, Intellectual Property Code](https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html), as amended | Images, text, music, code, fonts, logos or brand names are used | Own it or have a licence, and credit the author when the licence asks | `CON-04` `CON-05` |

---

## Special sectors

Load the law itself when one of these applies. Tell the developer that a lawyer should look at it.

| Sector | Start with |
| --- | --- |
| Government websites and systems | RA 12254, E-Governance Act, and current DICT circulars |
| Health and medical data | DPA rules on sensitive data, RA 11036 (mental health), RA 11166 (HIV) |
| Lending apps | SEC and NPC rules on online lending. Contact-list harvesting is prohibited |
| Gambling, alcohol, tobacco, vapes, medicines | Permit and age rules of the responsible agency |

---

## Watch list

Confirm these before relying on them.

| Topic | Status on 26 December 2026 |
| --- | --- |
| **DTI E-Commerce Philippine Trustmark** | Voluntary until **31 December 2026**. The DTI planned a review of what follows, so check the rule that applies now |
| **Child online safety bills** | The House passed the Safe Kids Act (HB 11566) in October 2026. The Senate has a stricter version. No signed law was found. A minimum age for social platforms is likely |
| **Data subject rights circular** | The NPC published a draft in September 2026 that would set fixed answer times |
| **Web accessibility bill** (HB 10444) | Pending in the House. It could extend accessibility duties to private businesses |
| **Data Privacy Act amendments** | No amending law was found |
