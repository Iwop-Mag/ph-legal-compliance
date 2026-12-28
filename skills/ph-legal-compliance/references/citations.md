# Citations

What each check claims, next to the exact words of the law it rests on. Use it to quote a law in a report, and to see where Philippine law is silent.

**Compared with the sources on 28 December 2026.** Every quotation was matched word for word with the linked page. Three dots (…) mark words that were left out. Laws change, so open the link before relying on a quotation.

## How to read it

| Basis | Meaning |
| --- | --- |
| **PH** | A Philippine law or rule that deals with this subject |
| **PH, general** | A Philippine law that covers the subject through a general duty. It does not name the technology. How it applies to a website is this skill's reading |
| **Abroad** | A foreign law. It counts only when the project serves people there |
| **Standard** | A technical standard. It binds only where a law or contract refers to it |
| **None found** | No Philippine law that says this was found. Do not present the check as a Philippine duty |

**In a report**, quote the PH row first. Never use an "Abroad" row as if it were Philippine law.

## Contents

- [TRK: Tracking](#trk-tracking)
- [DAT: Personal data](#dat-personal-data)
- [SEC: Security](#sec-security)
- [DOC: Required pages](#doc-required-pages)
- [AGE: Minors](#age-minors)
- [PAY: Payments and selling](#pay-payments-and-selling)
- [CON: Content and honesty](#con-content-and-honesty)
- [ACC: Accessibility](#acc-accessibility)
- [MSG: Email, SMS and push](#msg-email-sms-and-push)
- [CTR: Contracts and terms](#ctr-contracts-and-terms)
- [Sources](#sources)
- [What is not quoted here](#what-is-not-quoted-here)

---

## TRK: Tracking

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **TRK-01** No IP address leak | PH, general | "The processing of personal information shall be permitted only if not otherwise prohibited by law, and when at least one of the following conditions exists" | [Data Privacy Act, Chapter III, Sec. 12][dpa] |
| | Abroad | "an identifiable natural person is one who can be identified, directly or indirectly, in particular by reference to an identifier such as a name, an identification number, location data, an online identifier" | [GDPR, Chapter I, Art. 4(1)][gdpr4] |
| **TRK-02** Fonts are self-hosted | PH, general | Same as `TRK-01`. No Philippine ruling on fonts was found | |
| | Abroad | "Eine Verletzung des Rechts auf informationelle Selbstbestimmung und des Persönlichkeitsrechts stellt es dar, wenn der Inhaber einer Webseite bei Aufruf dieser Webseite durch einen Dritten dessen dynamische IP-Adresse automatisiert und ohne Zustimmung des Dritten an Google weiterleitet." In English: passing a visitor's IP address to Google without consent violates their rights | [Munich Regional Court I, 3 O 17493/20, summary 1][fonts] |
| **TRK-03** Consent comes first | PH, general | "Consent is required prior to the collection and processing of personal data, subject to exemptions provided by the Act and other applicable laws and regulations." | [DPA rules, Rule IV, Sec. 19(a)(1)][irr] |
| | Abroad | "the storing of information, or the gaining of access to information already stored, in the terminal equipment of a subscriber or user is only allowed on condition that the subscriber or user concerned has given his or her consent" | [ePrivacy Directive, Art. 5(3)][eprivacy5] |
| **TRK-04** "No" is respected | PH | "When a data subject objects or withholds consent, the personal information controller shall no longer process the personal data, unless" followed by three exceptions: a subpoena, an obvious purpose such as a contract, or a legal duty | [DPA rules, Rule VIII, Sec. 34(b)][irr] |
| **TRK-05** Stored consent is valid | PH | "Consent shall be evidenced by written, electronic or recorded means." | [Data Privacy Act, Chapter I, Sec. 3(b)][dpa] |
| | PH | "When consent is required, it must be time-bound in relation to the declared, specified and legitimate purpose." The 12 months are this skill's own line, not a legal number | [DPA rules, Rule IV, Sec. 19(a)(1)][irr] |
| **TRK-06** No keystroke capture | PH, general | "The interception made by technical means without right of any non-public transmission of computer data to, from, or within a computer system" | [Cybercrime Prevention Act, Chapter II, Sec. 4(a)(2)][ra10175] |
| **TRK-07** SDKs are audited | PH | "the personal information controller shall be responsible for ensuring that proper safeguards are in place to ensure the confidentiality of the personal information processed, prevent its use for unauthorized purposes" | [Data Privacy Act, Chapter III, Sec. 14][dpa] |
| **TRK-08** Browser opt-out is honoured | None found | | |
| | Abroad | "opt-out preference signal sent with the consumer’s consent by a platform, technology, or mechanism … indicating the consumer’s intent to opt out of the business’ sale or sharing of the consumer’s personal information" | [California Civil Code, Sec. 1798.135(b)(1)][ccpa135] |
| **TRK-09** Meta Pixel and other ad pixels | PH, general | "Be furnished the information indicated hereunder before the entry of his or her personal information into the processing system of the personal information controller … The recipients or classes of recipients to whom they are or may be disclosed" | [Data Privacy Act, Chapter IV, Sec. 16(b)(4)][dpa] |
| | PH, general | "Data sharing for commercial purposes, including direct marketing, shall be covered by a data sharing agreement." | [DPA rules, Rule IV, Sec. 20(b)(2)][irr] |
| | Abroad | "the companies used the so-called Meta Pixel on their websites and transferred sensitive personal data to Meta" | [Swedish data protection authority, 3 July 2025][imy] |

---

## DAT: Personal data

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **DAT-01** Only needed data | PH | "Adequate and not excessive in relation to the purposes for which they are collected and processed" | [Data Privacy Act, Chapter III, Sec. 11(d)][dpa] |
| **DAT-02** Legal basis is known | PH | "Collected for specified and legitimate purposes determined and declared before, or as soon as reasonably practicable after collection" | [Data Privacy Act, Chapter III, Sec. 11(a)][dpa] |
| **DAT-03** Sensitive data has its own consent | PH | "The data subject has given his or her consent, specific to the purpose prior to the processing" | [Data Privacy Act, Chapter III, Sec. 13(a)][dpa] |
| | PH | "About an individual’s race, ethnic origin, marital status, age, color, and religious, philosophical or political affiliations" | [Data Privacy Act, Chapter I, Sec. 3(l)(1)][dpa] |
| **DAT-04** Users can use their rights | PH | "The data subject shall have the right to suspend, withdraw or order the blocking, removal or destruction of his or her personal data from the personal information controller’s filing system." | [DPA rules, Rule VIII, Sec. 34(e)][irr] |
| **DAT-05** Data has an end date | PH | "Retained only for as long as necessary for the fulfillment of the purposes for which the data was obtained" | [Data Privacy Act, Chapter III, Sec. 11(e)][dpa] |
| **DAT-06** Transfers are covered | PH | "Each personal information controller is responsible for personal information under its control or custody, including information that have been transferred to a third party for processing, whether domestically or internationally" | [Data Privacy Act, Chapter VI, Sec. 21][dpa] |
| **DAT-07** Risk was assessed | PH, general | "The determination of the appropriate level of security under this section must take into account the nature of the personal information to be protected, the risks represented by the processing" | [Data Privacy Act, Chapter V, Sec. 20(c)][dpa] |
| | Abroad | "the controller shall, prior to the processing, carry out an assessment of the impact of the envisaged processing operations on the protection of personal data" | [GDPR, Chapter IV, Art. 35(1)][gdpr35] |
| **DAT-08** Ready for a breach | PH | "The Commission and affected data subjects shall be notified by the personal information controller within seventy-two (72) hours upon knowledge of" | [DPA rules, Rule IX, Sec. 38(a)][irr] |
| **DAT-09** Officer and registration | PH | "The personal information controller shall designate an individual or individuals who are accountable for the organization’s compliance with this Act." | [Data Privacy Act, Chapter VI, Sec. 21(b)][dpa] |
| | PH | "employs fewer than two hundred fifty (250) persons shall not be required to register unless the processing it carries out is likely to pose a risk to the rights and freedoms of data subjects, the processing is not occasional, or the processing includes sensitive personal information of at least one thousand (1,000) individuals" | [DPA rules, Rule XI, Sec. 47][irr] |
| **DAT-10** Automated decisions are fair | PH | "Information on automated processes where the data will or likely to be made as the sole basis for any decision significantly affecting or will affect the data subject" | [Data Privacy Act, Chapter IV, Sec. 16(c)(6)][dpa] |
| **DAT-11** Face scans need a clear yes | PH, general | "any information whether recorded in a material form or not, from which the identity of an individual is apparent or can be reasonably and directly ascertained by the entity holding the information" | [Data Privacy Act, Chapter I, Sec. 3(g)][dpa] |
| | PH, general | "Consent is required prior to the collection and processing of personal data" | [DPA rules, Rule IV, Sec. 19(a)(1)][irr] |
| | Abroad | "biometric data for the purpose of uniquely identifying a natural person" | [GDPR, Chapter II, Art. 9(1)][gdpr9] |
| **DAT-12** Camera and microphone wait for the user | PH, general | "Be informed whether personal information pertaining to him or her shall be, are being or have been processed" | [Data Privacy Act, Chapter IV, Sec. 16(a)][dpa] |
| | PH, for sound | "It shall be unlawful for any person, not being authorized by all the parties to any private communication or spoken word … to secretly overhear, intercept, or record such communication or spoken word" | [Anti-Wiretapping Law, Sec. 1][ra4200] |
| | PH, for intimate images | "capture an image of the private area of a person/s … without the consent of the person/s involved and under circumstances in which the person/s has/have a reasonable expectation of privacy" | [Anti-Photo and Video Voyeurism Act, Sec. 4(a)][ra9995] |
| **DAT-13** Nobody is recorded without knowing | PH | "It shall be unlawful for any person, not being authorized by all the parties to any private communication or spoken word … to secretly overhear, intercept, or record such communication or spoken word" | [Anti-Wiretapping Law, Sec. 1][ra4200] |
| | PH | "or to communicate the contents thereof, either verbally or in writing, or to furnish transcriptions thereof, whether complete or partial, to any other person" | [Anti-Wiretapping Law, Sec. 1][ra4200] |
| | PH | "The law makes no distinction as to whether the party sought to be penalized by the statute ought to be a party other than or different from those involved in the private communication." | [Ramirez v. Court of Appeals, G.R. No. 93833, 28 September 1995][ramirez] |
| | Abroad | "without the consent of all parties to a confidential communication, uses an electronic amplifying or recording device to eavesdrop upon or record the confidential communication" | [California Penal Code, Sec. 632(a)][cal632] |

> [!NOTE]
> **Faces.** The list of sensitive data in Sec. 3(l) does not name faces or biometrics. A face is still personal information when it identifies someone. Do not write that the Act lists it as sensitive.

---

## SEC: Security

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **SEC-01** No secrets in the code | PH, general | "The personal information controller must implement reasonable and appropriate organizational, physical and technical measures intended for the protection of personal information against any accidental or unlawful destruction, alteration and disclosure" | [Data Privacy Act, Chapter V, Sec. 20(a)][dpa] |
| **SEC-02** Encrypted in transit and at rest | PH | "Encryption of personal data during storage and while in transit, authentication process, and other technical security measures that control and limit access." | [DPA rules, Rule VI, Sec. 28(g)][irr] |
| **SEC-03** Passwords are hashed properly | PH, general | "current data privacy best practices" are part of what decides the right level of security. No Philippine law names a hashing method | [Data Privacy Act, Chapter V, Sec. 20(c)][dpa] |
| **SEC-04** Users see only their own data | PH | "human dangers such as unlawful access, fraudulent misuse, unlawful destruction, alteration and contamination" | [Data Privacy Act, Chapter V, Sec. 20(b)][dpa] |
| **SEC-05** Safe cookies and headers | PH, general | "Safeguards to protect its computer network against accidental, unlawful or unauthorized usage or interference" | [Data Privacy Act, Chapter V, Sec. 20(c)(1)][dpa] |
| **SEC-06** Logs hold no personal data | PH, general | "shall operate and hold personal information under strict confidentiality if the personal information are not intended for public disclosure" | [Data Privacy Act, Chapter V, Sec. 20(e)][dpa] |
| **SEC-07** Passwords and emails stay private | PH, on purpose | "who discloses to a third party personal information not covered by the immediately preceding section without the consent of the data subject" | [Data Privacy Act, Chapter VIII, Sec. 32(a)][dpa] |
| | PH, by accident | "persons who, due to negligence, provided access to personal information without being authorized under this Act or any existing law" | [Data Privacy Act, Chapter VIII, Sec. 26(a)][dpa] |
| | PH, for passwords | "A computer password, access code, or similar data by which the whole or any part of a computer system is capable of being accessed with intent that it be used for the purpose of committing any of the offenses under this Act." | [Cybercrime Prevention Act, Chapter II, Sec. 4(a)(5)(i)(bb)][ra10175] |

**Penalties for SEC-07:** Sec. 26(a) sets one to three years in prison and a fine of ₱500,000 to ₱2 million. Sec. 32(a) sets one to three years and ₱500,000 to ₱1 million. Both are higher for sensitive data.

---

## DOC: Required pages

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **DOC-01** Privacy Policy | PH | "Be furnished the information indicated hereunder before the entry of his or her personal information into the processing system of the personal information controller, or at the next practical opportunity" | [Data Privacy Act, Chapter IV, Sec. 16(b)][dpa] |
| **DOC-02** Terms of Service | PH, general | "no contract shall be denied validity or enforceability on the sole ground that it is in the form of an electronic data message or electronic document". It makes online terms valid. It does not order a site to have them | [E-Commerce Act, Chapter III, Sec. 16(1)][ra8792] |
| **DOC-03** Refund Policy | PH | "the online consumer shall have the right to pursue repair, replacement, refund or other remedies provided under Republic Act No. 7394 or any existing relevant laws" | [Internet Transactions Act, Chapter IV, Sec. 20][ra11967] |
| **DOC-04** Cookie Policy | PH, general | Same as `DOC-01`. No Philippine law names cookies | |
| | Abroad | "having been provided with clear and comprehensive information, in accordance with Directive 95/46/EC, inter alia, about the purposes of the processing" | [ePrivacy Directive, Art. 5(3)][eprivacy5] |
| **DOC-05** Cookie Consent Banner | PH, general | "any freely given, specific, informed indication of will, whereby the data subject agrees to the collection and processing of personal information" | [Data Privacy Act, Chapter I, Sec. 3(b)][dpa] |
| | Abroad | "It shall be as easy to withdraw as to give consent." | [GDPR, Chapter II, Art. 7(3)][gdpr7] |
| **DOC-06** Form consents | PH | "any freely given, specific, informed indication of will, whereby the data subject agrees to the collection and processing of personal information" | [Data Privacy Act, Chapter I, Sec. 3(b)][dpa] |
| **DOC-07** Business identity | PH | "Publish on its homepage the following: (i) Its corporate and trade or business name, as may be appropriate; (ii) Address of the physical shop or place of business; (iii) Contact details of the e-retailer, which must include a mobile or landline number and a valid e-mail address" | [Internet Transactions Act, Chapter IV, Sec. 23(f)(1)][ra11967] |

---

## AGE: Minors

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **AGE-01** Age check at sign-up | PH, general | "Unless otherwise provided, majority commences at the age of eighteen years." | [RA 6809, Sec. 1][ra6809] |
| | Abroad | "the processing of the personal data of a child shall be lawful where the child is at least 16 years old" | [GDPR, Chapter II, Art. 8(1)][gdpr8] |
| **AGE-02** Parental consent | PH, general | "The following cannot give consent to a contract: (1) Unemancipated minors" | [Civil Code, Book IV, Title II, Chapter 2, Art. 1327][ra386] |
| | Abroad | "An operator is required to obtain verifiable parental consent before any collection, use, or disclosure of personal information from children" | [COPPA Rule, 16 CFR 312.5(a)(1)][coppa] |
| **AGE-03** No profiling of children | None found | | |
| | Abroad | "shall not present advertisements on their interface based on profiling … when they are aware with reasonable certainty that the recipient of the service is a minor" | [Digital Services Act, Art. 28(2)][dsa28] |
| **AGE-04** Adults-only notice | PH, general | "The following cannot give consent to a contract: (1) Unemancipated minors" | [Civil Code, Book IV, Title II, Chapter 2, Art. 1327][ra386] |
| **AGE-05** Child safety | PH | "within twenty-four (24) hours from receipt of notice from a competent authority or notice containing sufficient information to identify the content and its source" | [Anti-OSAEC Act, RA 11930, Sec. 9(a)(3)][ra11930] |

---

## PAY: Payments and selling

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **PAY-01** No hidden fees | PH | "said products shall not be sold at a price higher than that stated therein and without discrimination to all buyers" | [Consumer Act, Title III, Chapter IV, Art. 81][ra7394] |
| | PH | "Indicate the price of goods and services offered consistent with Article 81 of Republic Act No. 7394" | [Internet Transactions Act, Chapter IV, Sec. 23(a)][ra11967] |
| **PAY-02** Clear order step | None found | | |
| | Abroad | "the button or similar function shall be labelled in an easily legible manner only with the words ‘order with obligation to pay’ or a corresponding unambiguous formulation" | [Consumer Rights Directive, Art. 8(2)][crd8] |
| **PAY-03** Refunds and returns work | PH | "If the imperfection is not corrected within thirty (30) days, the consumer may alternatively demand at his option: a) the replacement of the product by another of the same kind, in a perfect state of use; b) the immediate reimbursement of the amount paid" | [Consumer Act, Title III, Chapter V, Art. 100][ra7394] |
| **PAY-04** EU withdrawal function | None found | | |
| | Abroad | "the consumer shall have a period of 14 days to withdraw from a distance or off-premises contract, without giving any reason". The button itself was added by Directive (EU) 2023/2673, which is not quoted here | [Consumer Rights Directive, Art. 9(1)][crd9] |
| **PAY-05** Subscriptions are honest | PH, general | "A deceptive act or practice by a seller or supplier in connection with a consumer transaction violates this Act whether it occurs before, during or after the transaction." | [Consumer Act, Title III, Chapter I, Art. 50][ra7394] |
| | Abroad | "provides simple mechanisms for a consumer to stop recurring charges" | [ROSCA, 15 U.S.C. 8403(3)][rosca] |
| **PAY-06** Card data is not touched | PH, general | Same as `SEC-01`. The detailed rules are PCI DSS, a private standard of the card companies that is not quoted here | |
| **PAY-07** Receipts and tax | PH | "E-retailers or online merchants shall issue paper or electronic invoices or receipts for all sales." | [Internet Transactions Act, Chapter IV, Sec. 23(h)][ra11967] |
| | PH | "shall be liable for the remittance of value-added tax on the digital services that are consumed in the Philippines" | [VAT on Digital Services Act, RA 12023, inserting Tax Code Sec. 108-B][ra12023] |
| **PAY-08** Complaints channel | PH | "E-retailers shall have in place an accessible and efficient redress mechanism for handling complaints from their clients." | [Internet Transactions Act, Chapter IV, Sec. 23(i)][ra11967] |

---

## CON: Content and honesty

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **CON-01** No fake reviews | PH, general | "It shall be unlawful for any person to disseminate or to cause the dissemination of any false, deceptive or misleading advertisement" | [Consumer Act, Title III, Chapter VI, Art. 110][ra7394] |
| | Abroad | "materially misrepresents, expressly or by implication: (1) That the reviewer or testimonialist exists" | [Fake Reviews Rule, 16 CFR 465.2(a)][ftc465] |
| **CON-02** No unproven claims | PH | "a consumer product or service has the sponsorship, approval, performance, characteristics, ingredients, accessories, uses, or benefits it does not have" | [Consumer Act, Title III, Chapter I, Art. 50(a)][ra7394] |
| **CON-03** No dark patterns | PH, general | "through concealment, false representation of fraudulent manipulation, induces a consumer to enter into a sales or lease transaction of any consumer product or service" | [Consumer Act, Title III, Chapter I, Art. 50][ra7394] |
| | Abroad | "shall not design, organise or operate their online interfaces in a way that deceives or manipulates the recipients of their service" | [Digital Services Act, Art. 25(1)][dsa25] |
| **CON-04** Images and media are licensed | PH | "copyright or economic rights shall consist of the exclusive right to carry out, authorize or prevent the following acts: 177.1. Reproduction of the work or substantial portion of the work" | [IP Code, Part IV, Chapter V, Sec. 177][ra8293] |
| **CON-05** Code and font licences | PH | Same as `CON-04`. Computer programs are protected works under Sec. 172.1(n) | |
| **CON-06** Real people agreed | PH | "Every person shall respect the dignity, personality, privacy and peace of mind of his neighbors and other persons." | [Civil Code, Preliminary Title, Chapter 2, Art. 26][ra386] |
| **CON-07** AI is labelled | None found | | |
| | Abroad | "the natural persons concerned are informed that they are interacting with an AI system" | [EU AI Act, Chapter IV, Art. 50(1)][aia50] |
| **CON-08** Report and remove | PH | "provide an effective and responsive redress mechanism for online consumers and online merchants to report a user or information posted on the platform that are deemed in violation of relevant laws" | [Internet Transactions Act, Chapter IV, Sec. 22(d)][ra11967] |

---

## ACC: Accessibility

**Who must follow this in the Philippines.** The web standard is a duty for government sites and the private companies that serve them. For other private sites there is only the general ban on discrimination, and no ruling was found that applies it to websites. The European Accessibility Act and the US ADA go further. The WCAG quotations below are the standard, not the law.

| Rule | Basis | Exact words | Where |
| --- | --- | --- | --- |
| Services to the public | PH, general | "No disabled person shall be discriminated on the basis of disability in the full and equal enjoyment of the goods, services facilities, privileges, advantages or accommodations of any place of public accommodation" | [Magna Carta for Disabled Persons, RA 7277, Sec. 36(a)][ra7277] |
| Government sites | PH | "Web Content Accessibility Guidelines (WCAG) 2.0 is hereby adopted as the Philippine standard for making web content more accessible and usable to users." | [DICT Memorandum Circular 2017-004, Sec. 5.2][dict] |
| Their private suppliers | PH | "The implementation of this Circular shall also cover private entities that will participate as web service providers." | [DICT Memorandum Circular 2017-004, Sec. 3.2][dict] |
| Shops and services in the EU | Abroad | "economic operators only place on the market products and only provide services that comply with the accessibility requirements set out in Annex I" | [European Accessibility Act, Art. 4(1)][eaa4] |
| Businesses open to the US public | Abroad | "No individual shall be discriminated against on the basis of disability in the full and equal enjoyment of the goods, services, facilities, privileges, advantages, or accommodations of any place of public accommodation" | [ADA, 42 U.S.C. 12182(a)][ada] |

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **ACC-01** Alternative text | Standard | "All non-text content that is presented to the user has a text alternative that serves the equivalent purpose" | [WCAG 2.2, 1.1.1, level A][wcag] |
| **ACC-02** Contrast | Standard | "The visual presentation of text and images of text has a contrast ratio of at least 4.5:1" | [WCAG 2.2, 1.4.3, level AA][wcag] |
| **ACC-03** Keyboard | Standard | "All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes" | [WCAG 2.2, 2.1.1, level A][wcag] |
| **ACC-04** Visible focus | Standard | "Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible." | [WCAG 2.2, 2.4.7, level AA][wcag] |
| **ACC-05** Forms | Standard | "Labels or instructions are provided when content requires user input." | [WCAG 2.2, 3.3.2, level A][wcag] |
| **ACC-06** Structure | Standard | "The default human language of each web page can be programmatically determined" | [WCAG 2.2, 3.1.1, level A][wcag] |
| **ACC-07** Media and motion | Standard | "Captions are provided for all prerecorded audio content in synchronized media" | [WCAG 2.2, 1.2.2, level A][wcag] |
| **ACC-08** Zoom and touch | Standard | "The size of the target for pointer inputs is at least 24 by 24 CSS pixels" | [WCAG 2.2, 2.5.8, level AA][wcag] |
| **ACC-09** Accessibility statement | None found | | |
| | Abroad | "provide and regularly update a detailed, comprehensive and clear accessibility statement on the compliance of their websites and mobile applications with this Directive". For public bodies in the EU | [Web Accessibility Directive, Art. 7(1)][wad7] |
| **ACC-10** Buttons and links say what they do | Standard | "If non-text content is a control or accepts user input, then it has a name that describes its purpose." | [WCAG 2.2, 1.1.1, level A][wcag] |
| | Standard | "For all user interface components (including but not limited to: form elements, links and components generated by scripts), the name and role can be programmatically determined" | [WCAG 2.2, 4.1.2, level A][wcag] |
| | Standard | "The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context" | [WCAG 2.2, 2.4.4, level A][wcag] |

---

## MSG: Email, SMS and push

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **MSG-01** Opt-in first | PH, general | "Consent is required prior to the collection and processing of personal data, subject to exemptions provided by the Act and other applicable laws and regulations." | [DPA rules, Rule IV, Sec. 19(a)(1)][irr] |
| | Abroad | "electronic mail for the purposes of direct marketing may be allowed only in respect of subscribers or users who have given their prior consent" | [ePrivacy Directive, Art. 13(1)][eprivacy13] |
| **MSG-02** Unsubscribe works | PH | "The data subject shall have the right to object to the processing of his or her personal data, including processing for direct marketing, automated processing or profiling." | [DPA rules, Rule VIII, Sec. 34(b)][irr] |
| | Abroad | "a functioning return electronic mail address or other Internet-based mechanism, clearly and conspicuously displayed" | [CAN-SPAM Act, 15 U.S.C. 7704(a)(3)(A)][canspam] |
| **MSG-03** Honest sender | PH, general | "It shall be unlawful for any person to disseminate or to cause the dissemination of any false, deceptive or misleading advertisement" | [Consumer Act, Title III, Chapter VI, Art. 110][ra7394] |
| | Abroad | "a valid physical postal address of the sender" | [CAN-SPAM Act, 15 U.S.C. 7704(a)(5)(A)(iii)][canspam] |
| **MSG-04** SMS, calls and push | PH | "commercial and promotional broadcast/push messages — including advertisements and surveys — may only be sent to subscribers who have given prior consent or specifically opted in" | [NTC Region 7 on Memorandum Circular 03-03-2005, as amended][ntc] |
| | PH | "Broadcast/push messages may not be sent between 9:00 PM and 7:00 AM, except for paid subscription services." | [NTC Region 7 on Memorandum Circular 03-03-2005, as amended][ntc] |
| **MSG-05** STOP stops the texts | PH | "The data subject shall have the right to object to the processing of his or her personal data, including processing for direct marketing" | [DPA rules, Rule VIII, Sec. 34(b)][irr] |
| | PH | "When a data subject objects or withholds consent, the personal information controller shall no longer process the personal data" | [DPA rules, Rule VIII, Sec. 34(b)][irr] |
| | Abroad | "Where the data subject objects to processing for direct marketing purposes, the personal data shall no longer be processed for such purposes." | [GDPR, Chapter III, Art. 21(3)][gdpr21] |
| | Abroad | "must be honored within a reasonable time not to exceed ten business days from receipt of such request" | [US, 47 CFR 64.1200(a)(10), as amended on 25 November 2026][fcc] |

> [!NOTE]
> **The word STOP.** No Philippine rule was found that names the keyword. The right to object covers it, because a reply of STOP is an objection to direct marketing. The NTC circular speaks to telephone companies and content providers. The US rule does name the words: stop, quit, end, revoke, opt out, cancel and unsubscribe.

---

## CTR: Contracts and terms

| Check | Basis | Exact words | Where |
| --- | --- | --- | --- |
| **CTR-01** Real agreement | PH | "There is no contract unless the following requisites concur: (1) Consent of the contracting parties" | [Civil Code, Book IV, Title II, Chapter 2, Art. 1318][ra386] |
| **CTR-02** Both sides are bound | PH | "The contract must bind both contracting parties; its validity or compliance cannot be left to the will of one of them." | [Civil Code, Book IV, Title II, Chapter 1, Art. 1308][ra386] |
| **CTR-03** Lawful liability limit | PH | "Any waiver of an action for future fraud is void." | [Civil Code, Book IV, Title I, Chapter 2, Art. 1171][ra386] |
| | PH | "such liability may be regulated by the courts, according to the circumstances" | [Civil Code, Book IV, Title I, Chapter 2, Art. 1172][ra386] |
| **CTR-04** Consumer rights intact | PH | "The vendor shall be responsible for warranty against the hidden defects which the thing sold may have" | [Civil Code, Book IV, Art. 1561][ra386] |
| **CTR-05** Ownership in writing | PH | "the person who so commissioned the work shall have ownership of the work, but the copyright thereto shall remain with the creator, unless there is a written stipulation to the contrary" | [IP Code, Part IV, Chapter VI, Sec. 178.4][ra8293] |
| **CTR-06** Reasonable restrictions | PH, general | "provided they are not contrary to law, morals, good customs, public order, or public policy" | [Civil Code, Book IV, Title II, Chapter 1, Art. 1306][ra386] |
| **CTR-07** Fits the country | PH | "shall be subject to applicable Philippine laws and regulations and cannot evade legal liability in the Philippines despite lack of legal presence in the country" | [Internet Transactions Act, Chapter I, Sec. 5][ra11967] |
| **CTR-08** Fair money terms | PH | "No interest shall be due unless it has been expressly stipulated in writing." | [Civil Code, Book IV, Art. 1956][ra386] |
| | PH | "the penalty may also be reduced by the courts if it is iniquitous or unconscionable" | [Civil Code, Book IV, Title I, Art. 1229][ra386] |
| **CTR-09** A clean ending | PH, general | "Obligations arising from contracts have the force of law between the contracting parties and should be complied with in good faith." | [Civil Code, Book IV, Title I, Chapter 1, Art. 1159][ra386] |

---

## Sources

All of these opened without an account, a payment or a robot check on 28 December 2026.

| Source | Publisher | Kind |
| --- | --- | --- |
| [Official Gazette](https://www.officialgazette.gov.ph/images/uploads/20160825-IRR-RA-10173-data-privacy.pdf) | Philippine government | Official. Used for the rules of the Data Privacy Act, as issued in 2016 |
| [National Telecommunications Commission, Region 7](https://region7.ntc.gov.ph/faqs/) | Philippine government | Official summary of the circular, not the circular itself |
| [National Council on Disability Affairs](https://ncda.gov.ph/) | Philippine government | Official |
| [Lawphil](https://lawphil.net/) | Arellano Law Foundation | Private law library, widely used. It is not the official publisher, and a few pages have typing errors. The quotations were also compared with a second copy, see below |
| [govinfo](https://www.govinfo.gov/), [W3C](https://www.w3.org/), [legislation.gov.uk](https://www.legislation.gov.uk/), [EU AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), [IMY](https://www.imy.se/en/), [Bavarian state law portal](https://www.gesetze-bayern.de/) | Governments and standards bodies | Official. legislation.gov.uk holds EU directives as they stood when the UK left |
| [Cornell Legal Information Institute](https://www.law.cornell.edu/), [gdpr-info.eu](https://gdpr-info.eu/), [public.law](https://california.public.law/), [eu-digital-services-act.com](https://www.eu-digital-services-act.com/) | Universities and private publishers | Unofficial copies of foreign law |

**Second copy.** The 55 quotations from RA 10173, 7394, 4200, 10175, 8792, 8293, 386, 9995, 7277 and 6809 say the same in [The Corpus Juris](https://thecorpusjuris.com/) or [Chan Robles](https://www.chanrobles.com/). For RA 11967, 11930 and 12023, nine quotations in all, no second open copy with searchable text was found.

**Signed copies of the main acts**, as scanned pages without searchable text: [RA 10173](https://www.officialgazette.gov.ph/downloads/2012/08aug/20120815-RA-10173-BSA.pdf), [RA 10175](https://www.officialgazette.gov.ph/downloads/2012/09sep/20120912-RA-10175-BSA.pdf), [RA 11967](https://www.officialgazette.gov.ph/downloads/2023/12dec/20231205-RA-11967-FRM.pdf), [RA 12023](https://www.officialgazette.gov.ph/downloads/2024/10oct/20241002-RA-12023-FRM.pdf). Use these for a court or a formal letter.

---

## What is not quoted here

| Left out | Why |
| --- | --- |
| Circulars, advisories and decisions of the National Privacy Commission | Its website stops automated reading, so the wording could not be compared. They still apply and are named in [`laws-philippines.md`](laws-philippines.md) |
| Later changes to the rules of the Data Privacy Act | The Commission amended parts of them, including the rules on data sharing. Read its current copy before relying on Rule IV, Sec. 20 |
| Directive (EU) 2023/2673, Illinois BIPA, PCI DSS | No copy was found that opens plainly |

[dpa]: https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html
[irr]: https://www.officialgazette.gov.ph/images/uploads/20160825-IRR-RA-10173-data-privacy.pdf
[ra10175]: https://lawphil.net/statutes/repacts/ra2012/ra_10175_2012.html
[ra4200]: https://lawphil.net/statutes/repacts/ra1965/ra_4200_1965.html
[ra9995]: https://lawphil.net/statutes/repacts/ra2010/ra_9995_2010.html
[ra8792]: https://lawphil.net/statutes/repacts/ra2000/ra_8792_2000.html
[ra11967]: https://lawphil.net/statutes/repacts/ra2023/ra_11967_2023.html
[ra7394]: https://lawphil.net/statutes/repacts/ra1992/ra_7394_1992.html
[ra12023]: https://lawphil.net/statutes/repacts/ra2024/ra_12023_2024.html
[ra386]: https://lawphil.net/statutes/repacts/ra1949/ra_386_1949.html
[ra6809]: https://lawphil.net/statutes/repacts/ra1989/ra_6809_1989.html
[ra7277]: https://lawphil.net/statutes/repacts/ra1992/ra_7277_1992.html
[ra8293]: https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html
[ra11930]: https://lawphil.net/statutes/repacts/ra2022/ra_11930_2022.html
[ramirez]: https://lawphil.net/judjuris/juri1995/sep1995/gr_93833_1995.html
[ntc]: https://region7.ntc.gov.ph/faqs/
[dict]: https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/
[gdpr4]: https://gdpr-info.eu/art-4-gdpr/
[gdpr7]: https://gdpr-info.eu/art-7-gdpr/
[gdpr8]: https://gdpr-info.eu/art-8-gdpr/
[gdpr9]: https://gdpr-info.eu/art-9-gdpr/
[gdpr21]: https://gdpr-info.eu/art-21-gdpr/
[gdpr35]: https://gdpr-info.eu/art-35-gdpr/
[eprivacy5]: https://www.legislation.gov.uk/eudr/2002/58/article/5
[eprivacy13]: https://www.legislation.gov.uk/eudr/2002/58/article/13
[crd8]: https://www.legislation.gov.uk/eudr/2011/83/article/8
[crd9]: https://www.legislation.gov.uk/eudr/2011/83/article/9
[eaa4]: https://www.legislation.gov.uk/eudr/2019/882/article/4
[wad7]: https://www.legislation.gov.uk/eudr/2016/2102/article/7
[dsa25]: https://www.eu-digital-services-act.com/Digital_Services_Act_Article_25.html
[dsa28]: https://www.eu-digital-services-act.com/Digital_Services_Act_Article_28.html
[aia50]: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
[imy]: https://www.imy.se/en/news/administrative-fines-against-apoteket-and-apohem-for-transferring-personal-data-to-meta/
[fonts]: https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612?hl=true
[cal632]: https://california.public.law/codes/penal_code_section_632
[ccpa135]: https://california.public.law/codes/civil_code_section_1798.135
[coppa]: https://www.law.cornell.edu/cfr/text/16/312.5
[ftc465]: https://www.law.cornell.edu/cfr/text/16/465.2
[rosca]: https://www.law.cornell.edu/uscode/text/15/8403
[canspam]: https://www.law.cornell.edu/uscode/text/15/7704
[ada]: https://www.law.cornell.edu/uscode/text/42/12182
[fcc]: https://www.govinfo.gov/content/pkg/FR-2026-10-26/pdf/2026-21821.pdf
[wcag]: https://www.w3.org/TR/WCAG22/
