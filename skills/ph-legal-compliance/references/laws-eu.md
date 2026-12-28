# European Union laws

Load this file when people in the EU can use the project or buy from it. These laws reach operators outside the EU, including those in the Philippines, when they offer goods or services to people in the EU or track their behaviour.

**Last checked:** 26 December 2026. Recent changes were confirmed online. Older section numbers were not each compared with the official text, so when a finding depends on one, say that it was not confirmed and link the source.

## Contents

- [Privacy and tracking](#privacy-and-tracking)
- [Consumers and online selling](#consumers-and-online-selling)
- [Platforms and user content](#platforms-and-user-content)
- [Accessibility](#accessibility)
- [Artificial intelligence](#artificial-intelligence)
- [Security and data products](#security-and-data-products)
- [Outdated advice to remove](#outdated-advice-to-remove)
- [Watch list](#watch-list)

---

## Privacy and tracking

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**GDPR**, Regulation (EU) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj) | Any personal data of people in the EU. IP addresses count | See the table below | `DAT` `TRK` `SEC` `DOC-01` |
| [**ePrivacy Directive** 2002/58/EC](https://eur-lex.europa.eu/eli/dir/2002/58/oj) | Anything is stored on or read from a device: cookies, local storage, fingerprinting, SDK identifiers | Opt-in consent **before** storing or reading, unless strictly necessary for what the user asked (Art. 5(3)). Opt-in for marketing email, with a narrow exception for existing customers (Art. 13) | `TRK-01` `TRK-03` `TRK-04` `MSG-01` |
| [**EU-US Data Privacy Framework**, Decision (EU) 2023/1795](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj) | Data goes to a US company | Check that the company is on the framework list | `DAT-06` |
| [**Standard Contractual Clauses**, Decision (EU) 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj) | Data goes to a country with no adequacy decision. The Philippines has none | Sign the clauses and assess the transfer | `DAT-06` |

**GDPR articles you will use most**

| Article | Topic | Article | Topic |
| --- | --- | --- | --- |
| 5 | Principles, including data minimisation and confidentiality | 25 | Privacy by design and by default |
| 6, 9 | Legal basis, special categories | 27 | Representative in the EU for operators outside it |
| 7 | Conditions for consent | 28 | Contracts with processors |
| 8 | Children's consent, age 13 to 16 by country | 30 | Record of processing |
| 12 to 14 | Transparency and privacy notice | 32 | Security |
| 15 to 21 | Access, correction, erasure, export, objection | 33, 34 | Breach notice within 72 hours |
| 22 | Automated decisions | 35 | Data protection impact assessment |

**Fines:** up to €20 million or 4% of worldwide annual turnover (Art. 83).

**Two articles that are easy to miss.** Art. 9 covers biometric data used to identify someone, so face recognition normally needs explicit consent. Art. 21(3) says that after an objection, data may no longer be used for direct marketing. That includes texts.

> [!NOTE]
> **Google Fonts.** On 20 January 2022 the Regional Court of Munich (LG München I, case 3 O 17493/20) awarded a visitor €100 because a website sent his IP address to Google by loading a font. The court rejected "legitimate interest" because the font could have been self-hosted. This is a German ruling and not a rule for the whole EU, but the same reasoning fits every embedded resource that could be hosted locally.

---

## Consumers and online selling

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**Consumer Rights Directive** 2011/83/EU (CRD)](https://eur-lex.europa.eu/eli/dir/2011/83/oj) | Sales to EU consumers | Total price before ordering, a button that says payment is due (Art. 8(2)), 14 days to withdraw (Art. 9), no pre-ticked extras (Art. 22) | `PAY-01` to `PAY-05` |
| [**Withdrawal function**, Directive (EU) 2023/2673](https://eur-lex.europa.eu/eli/dir/2023/2673/oj), adding Art. 11a to the CRD | Contracts made online that have a right of withdrawal. **In force since 19 June 2026** | A clearly visible "withdraw from contract here" function that stays available for the whole period, then a confirm step, then an acknowledgement by email | `PAY-04` |
| [**Unfair Commercial Practices Directive** 2005/29/EC (UCPD)](https://eur-lex.europa.eu/eli/dir/2005/29/oj) | Any marketing to EU consumers | No misleading claims, no false scarcity, no fake reviews. If reviews are shown, say whether and how they are checked | `CON-01` `CON-02` `CON-03` |
| [**Omnibus Directive** (EU) 2019/2161](https://eur-lex.europa.eu/eli/dir/2019/2161/oj) | Discounts, rankings, personalised prices | "Was" prices use the lowest price of the last 30 days, and personalised pricing is disclosed | `PAY-01` `CON-02` |
| [**Empowering Consumers Directive** (EU) 2024/825](https://eur-lex.europa.eu/eli/dir/2024/825/oj) | Environmental claims. **Applies since 27 September 2026** | No vague "eco-friendly" or "climate neutral" claims without recognised proof, and no self-made labels | `CON-02` |
| [**E-Commerce Directive** 2000/31/EC](https://eur-lex.europa.eu/eli/dir/2000/31/oj) | Any online service | Name, address, email, registration and VAT number easy to find (Art. 5) | `DOC-07` `MSG-03` |
| [**Digital Content Directive** (EU) 2019/770](https://eur-lex.europa.eu/eli/dir/2019/770/oj) | Digital content or services, also when "paid" with personal data | Must work as described, updates provided, remedies if it does not | `PAY-03` |
| [**PSD2**, Directive (EU) 2015/2366](https://eur-lex.europa.eu/eli/dir/2015/2366/oj) | Card or account payments | Strong customer authentication, normally handled by the payment provider | `PAY-06` |

---

## Platforms and user content

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**Digital Services Act**, Regulation (EU) 2022/2065 (DSA)](https://eur-lex.europa.eu/eli/reg/2022/2065/oj) | Hosting, user posts, marketplaces | Contact point, clear terms, a way to report illegal content (Art. 16), reasons for removals (Art. 17). Online platforms also: no dark patterns (Art. 25), no profiling-based ads to minors (Art. 28), verified traders (Art. 30) | `CON-03` `CON-08` `AGE-03` |
| [**Copyright Directive** (EU) 2019/790](https://eur-lex.europa.eu/eli/dir/2019/790/oj) | User uploads, text and data mining | Licences for protected works, and respect for opt-outs from data mining | `CON-04` |

Micro and small businesses are exempt from most of the extra duties for online **platforms** in the DSA. They are not exempt from Art. 16, and other laws still ban dark patterns.

---

## Accessibility

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**European Accessibility Act**, Directive (EU) 2019/882 (EAA)](https://eur-lex.europa.eu/eli/dir/2019/882/oj) | Online shops and other listed consumer services in the EU. **Applies since 28 June 2025** | Accessible website, app, checkout and support, plus an explanation of how the service meets the rules | `ACC` |
| [**Web Accessibility Directive** (EU) 2016/2102](https://eur-lex.europa.eu/eli/dir/2016/2102/oj) | Public sector bodies | WCAG 2.1 AA through EN 301 549, and an accessibility statement | `ACC` |

- **Exempt from the EAA for services:** businesses with fewer than 10 staff **and** no more than €2 million in turnover or balance sheet total.
- **Technical standard:** EN 301 549. Version 4.1.1, published on 2 September 2026, uses **WCAG 2.2**. Version 3.2.1, which uses WCAG 2.1, stays the legal reference until the new one is cited in the Official Journal. Meeting WCAG 2.2 AA covers the web part of both.

---

## Artificial intelligence

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**AI Act**, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), amended by [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) | The project offers or uses AI in the EU | See the dates below | `CON-07` `DAT-10` |

| Date | What applies |
| --- | --- |
| 2 February 2025 | Banned uses, such as manipulation, social scoring and emotion recognition at work or school |
| 2 August 2026 | Transparency (Art. 50): tell people they are talking to AI, and label deepfakes |
| 2 August 2026 | Emotion recognition and sorting people by body or face features: tell the people exposed to it (Art. 50(3)) |
| 2 December 2026 | Generative systems already on the market must also mark their output in a machine-readable way. Bans on "nudify" tools and AI child abuse material |
| 2 December 2027 | High-risk uses, such as hiring, education, credit and access to services |
| 2 August 2028 | High-risk AI inside regulated products |

---

## Security and data products

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**Cyber Resilience Act**, Regulation (EU) 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj) | Software or connected devices sold in the EU. A pure web service is normally outside | Report actively exploited vulnerabilities **since 11 September 2026**. Full duties, including a software bill of materials, from 11 December 2027 | `SEC` |
| [**NIS2**, Directive (EU) 2022/2555](https://eur-lex.europa.eu/eli/dir/2022/2555/oj) | Medium and large companies in listed sectors, and their suppliers | Risk management and incident reporting | `SEC` `DAT-08` |
| [**Data Act**, Regulation (EU) 2023/2854](https://eur-lex.europa.eu/eli/reg/2023/2854/oj) | Connected products and cloud services. **Applies since 12 September 2025** | Users can get their device data and switch cloud provider | `DAT-04` |

**Open source:** free software that its maker does not earn money from is outside the Cyber Resilience Act. Selling it or charging for it can bring it in.

---

## Outdated advice to remove

| If the project has this | Do this |
| --- | --- |
| A link to the EU Online Dispute Resolution platform (`ec.europa.eu/consumers/odr`) | Remove it. The platform closed on 20 July 2025 under [Regulation (EU) 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228/oj) |
| Text that relies on the "Privacy Shield" | Replace it. The court struck it down in July 2020 |
| A banner that says "By continuing to browse you accept cookies" | Replace it. This is not valid consent |

---

## Watch list

| Topic | Status on 26 December 2026 |
| --- | --- |
| **Digital Omnibus: GDPR and cookie changes** (COM(2025) 837) | Still a proposal. The Council agreed its position on 21 October 2026. Parliament had not. **The current GDPR and cookie rules apply in full**, so ignore articles that say banners are no longer needed |
| **EN 301 549 version 4.1.1** | Published. Citation in the Official Journal not confirmed |
| **Digital Fairness Act** (dark patterns, subscriptions, addictive design) | Planned. Not law |
| **EU-US Data Privacy Framework** | In force, but it has been challenged in court. Check that it still stands |
