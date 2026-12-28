# Global laws and standards

Load this file when people outside the Philippines and the EU can use the project, when it is a mobile app, or when you need a technical standard.

**Last checked:** 26 December 2026. Recent changes were confirmed online. Older section numbers were not each compared with the official text, so when a finding depends on one, say that it was not confirmed and link the source.

## Contents

- [United States](#united-states)
- [United Kingdom](#united-kingdom)
- [Other countries](#other-countries)
- [App store and platform rules](#app-store-and-platform-rules)
- [Technical standards](#technical-standards)
- [Watch list](#watch-list)

---

## United States

### Privacy

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**COPPA** Rule, 16 CFR Part 312](https://www.ecfr.gov/current/title-16/part-312) | The service is directed at children under 13, or the operator knows it has them. Foreign operators are covered too | See the list below | `AGE-01` to `AGE-03` |
| [**CCPA / CPRA**, California](https://oag.ca.gov/privacy/ccpa) | Businesses above the size thresholds with California users | "Do Not Sell or Share" link, honour Global Privacy Control, show the user that the opt-out was applied (since January 2026), answer access and deletion requests | `TRK-08` `DAT-04` |
| **Other state privacy laws** | Businesses above each state's thresholds. About 20 states have a law in force | Opt-out of sale and targeted ads, opt-in for sensitive data. 12 states require honouring browser opt-out signals | `TRK-08` `DAT-03` |
| [**FTC Act**, Section 5](https://www.law.cornell.edu/uscode/text/15/45) | Any business with US users | Do what the privacy policy says. Breaking your own policy is a deceptive practice | `DOC-01` |
| [**California Invasion of Privacy Act**](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=631) and similar wiretap laws | Session recording, chat widgets, pixels | Consent before recording. Many lawsuits are based on this law | `TRK-06` |
| [**California Penal Code**, Sec. 632](https://california.public.law/codes/penal_code_section_632) | Confidential calls or meetings with people in California are recorded | Consent of **all** parties. US federal law accepts one party, and several states are stricter | `DAT-13` |
| [**Illinois BIPA**](https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004) | Face, fingerprint or voice recognition | Written consent and a published retention policy before collecting | `DAT-11` `DAT-03` |
| [**HIPAA**](https://www.hhs.gov/hipaa/index.html) | Health providers, insurers and their suppliers | Special contracts and security. Ask for a lawyer | `DAT-03` |

**COPPA: what changed on 22 April 2026**

The amended rule is now fully in force. Check for all of these:

- [ ] Verifiable parental consent before collecting a child's data
- [ ] A **separate** parental consent before sharing it with third parties, unless the sharing is integral to the service
- [ ] A notice that names the third parties, or their specific categories, and the purpose
- [ ] A written retention policy, published online, with no indefinite storage
- [ ] A written information security programme
- [ ] Biometric and government identifiers treated as personal information

### Consumers, messages and content

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**CAN-SPAM** Rule, 16 CFR Part 316](https://www.ecfr.gov/current/title-16/part-316) | Commercial email to the US | Honest subject and sender, postal address, working unsubscribe, honoured within 10 business days | `MSG-02` `MSG-03` |
| [**TCPA**, 47 U.S.C. 227](https://www.law.cornell.edu/uscode/text/47/227), with [47 CFR 64.1200(a)(10) as changed on 25 November 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-26/pdf/2026-21821.pdf) | Automated calls and texts | Prior express consent. If replies are the way to stop, accept each of these words: stop, quit, end, revoke, opt out, cancel, unsubscribe. Finish within 10 business days. One confirmation within five minutes, without marketing | `MSG-04` `MSG-05` |
| [**ROSCA**, 15 U.S.C. 8403](https://www.law.cornell.edu/uscode/text/15/8403) | Free trials and auto-renewal | Clear terms before taking card details, express consent, simple cancellation. Several states are stricter | `PAY-05` |
| [**Fake Reviews Rule**, 16 CFR Part 465](https://www.ecfr.gov/current/title-16/part-465) | Reviews or testimonials | No fake, bought or AI-invented reviews, and no hiding of negative ones | `CON-01` |
| [**Endorsement Guides**, 16 CFR Part 255](https://www.ecfr.gov/current/title-16/part-255) | Influencers, affiliate links | Disclose the relationship clearly | `CON-02` |
| [**Unfair or Deceptive Fees Rule**, 16 CFR Part 464](https://www.ecfr.gov/current/title-16/part-464) | Live-event tickets and short-term lodging | Show the total price first. California and other states apply similar rules more widely | `PAY-01` |
| [**DMCA**, 17 U.S.C. 512](https://www.law.cornell.edu/uscode/text/17/512) | User uploads | Takedown process and a registered agent | `CON-04` `CON-08` |
| [**Take It Down Act**](https://www.congress.gov/bill/119th-congress/senate-bill/146) | Platforms with user content | Remove intimate images shared without consent, including AI fakes, within 48 hours of a valid request | `CON-08` |

### Accessibility

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**ADA Title III**](https://www.ada.gov/resources/web-guidance/) | Businesses open to the public | Accessible website. No technical standard is written in the law, and courts often look at WCAG | `ACC` |
| [**ADA Title II** web rule](https://www.federalregister.gov/documents/2026/04/20/2026-07663/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web) | State and local government, and vendors who build for them | WCAG 2.1 AA by 26 April 2027 (population of 50,000 or more) or 26 April 2028 (smaller bodies and special districts) | `ACC` |
| [**Section 508**](https://www.section508.gov/) | Federal agencies and their suppliers | WCAG 2.0 AA | `ACC` |

---

## United Kingdom

| Law | Applies when | What the project must do | Checks |
| --- | --- | --- | --- |
| [**UK GDPR and Data Protection Act 2018**](https://www.legislation.gov.uk/ukpga/2018/12) | Personal data of people in the UK | Close to the EU GDPR, but separate. A UK representative may be needed | `DAT` |
| [**PECR 2003**](https://www.legislation.gov.uk/uksi/2003/2426) as changed by the [**Data (Use and Access) Act 2025**](https://www.legislation.gov.uk/ukpga/2025/18) | Cookies and marketing messages | Consent for non-essential cookies. Since 5 February 2026, simple usage statistics can run without consent if users are told and can opt out. Fines now reach £17.5 million or 4% of turnover | `TRK-03` `MSG` |
| [**Children's Code**](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/) | Services children are likely to use | High privacy by default, no nudging, no profiling by default | `AGE` |
| [**Online Safety Act 2023**](https://www.legislation.gov.uk/ukpga/2023/50) | User content, search, adult content | Risk assessments, reporting, strong age checks for adult content | `AGE` `CON-08` |
| [**Digital Markets, Competition and Consumers Act 2024**](https://www.legislation.gov.uk/ukpga/2024/13) | Sales to UK consumers | No fake reviews, no hidden mandatory fees | `CON-01` `PAY-01` |
| [**Equality Act 2010**](https://www.legislation.gov.uk/ukpga/2010/15) | Services to the public | Reasonable adjustments, which includes accessible websites | `ACC` |

> [!NOTE]
> The UK exception for simple statistics does **not** apply in the EU. If both can visit, use the stricter EU rule for everyone, or the project needs a reliable way to tell visitors apart.

---

## Other countries

The core rules are much the same: tell people, collect little, get consent, secure it, delete it, report breaches. Check the details when a country is a real target market.

| Country | Main law | Worth knowing |
| --- | --- | --- |
| Australia | Privacy Act 1988, Spam Act 2003 | Social media minimum age of 16 since December 2025. Privacy policies must explain automated decisions since 10 December 2026 |
| Brazil | LGPD (Law 13.709/2018), ECA Digital (Law 15.211/2025) | Child protection law in force since March 2026: age checks, and no ads based on profiling minors |
| Canada | PIPEDA, Quebec Law 25, CASL | Strict opt-in for commercial email. Quebec requires the most private settings by default |
| China | PIPL | Strict transfer and local storage rules. Ask for a lawyer |
| India | DPDP Act 2023 and DPDP Rules 2025 | Main duties start on 13 May 2027. Parental consent under 18 |
| Indonesia | PDP Law (Law 27/2022) | Similar to the GDPR. Social media limits under 16 |
| Japan | APPI | Amended in July 2026. Start date still to be set |
| Malaysia | PDPA 2010, amended 2024 | Breach notice and data protection officer now required |
| Singapore | PDPA 2012 | Do Not Call registry for marketing calls and texts |
| South Korea | PIPA | Separate consent per purpose, strictly enforced |
| Switzerland | FADP (revised 2023) | Similar to the GDPR |
| Thailand | PDPA 2019 | Similar to the GDPR |
| Vietnam | Personal Data Protection Law (91/2025) | In force since 1 January 2026 |

---

## App store and platform rules

These are contracts, not laws. Breaking them can still remove an app from the store or send mail to spam.

| Rule | What the project must do | Checks |
| --- | --- | --- |
| [**Apple App Review Guidelines**](https://developer.apple.com/app-store/review/guidelines/) | Account deletion inside the app, correct privacy label, privacy manifest, permission prompt before tracking | `DAT-04` `TRK-03` `TRK-07` |
| [**Google Play policies**](https://support.google.com/googleplay/android-developer/topic/9877466) | Correct Data safety form, account deletion in the app **and** on a web page, extra rules for children's apps | `DAT-04` `AGE` |
| [**Gmail sender guidelines**](https://support.google.com/a/answer/81126) | Authenticated mail, and one-click unsubscribe for bulk senders | `MSG-02` |

The privacy label and Data safety form must match what every SDK in the app collects.

---

## Technical standards

| Standard | Use it for |
| --- | --- |
| [**WCAG 2.2**](https://www.w3.org/TR/WCAG22/) level AA | All `ACC` checks |
| [**WAI-ARIA Authoring Practices**](https://www.w3.org/WAI/ARIA/apg/) | Keyboard behaviour of menus, dialogs, tabs and other widgets |
| [**Global Privacy Control**](https://globalprivacycontrol.org/) | `TRK-08`: the `Sec-GPC` header and `navigator.globalPrivacyControl` |
| [**OWASP ASVS**](https://owasp.org/www-project-application-security-verification-standard/) and [**OWASP Top 10**](https://owasp.org/www-project-top-ten/) | All `SEC` checks |
| [**PCI DSS 4.0.1**](https://www.pcisecuritystandards.org/) | `PAY-06`. Payment pages must also control which scripts run on them |
| [**RFC 8058**](https://www.rfc-editor.org/rfc/rfc8058) | One-click unsubscribe headers |
| **ISO/IEC 27001** and **27701** | Security and privacy management, when a client asks for certification |

---

## Watch list

| Topic | Status on 26 December 2026 |
| --- | --- |
| **US "click to cancel" rule** | The 2024 federal rule was struck down in July 2025. The FTC started again in March 2026 and has proposed nothing yet. ROSCA and state laws still apply |
| **New US state privacy laws** | Oklahoma and Louisiana start on 1 January 2027, Alabama on 1 May 2027, Vermont on 1 January 2028 |
| **Australia, Children's Online Privacy Code** | Was due to be registered by 10 December 2026. Confirm the final text |
| **India, DPDP Rules** | Main duties due on 13 May 2027 |
| **US ADA Title II deadlines** | Already moved once, by one year |
| **Minimum age for social media** | More countries are adding one. Check each target country |
| **AI note-takers in US courts** | In *In re Otter.AI Privacy Litigation* (N.D. California), wiretap and voiceprint claims were allowed to go on in August 2026. That is not a finding that the company broke the law |
