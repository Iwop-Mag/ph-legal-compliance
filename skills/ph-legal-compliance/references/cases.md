# Cases

What has actually been penalised, matched to the checks. Use it to explain why an issue matters, and to judge how serious it is.

**How to use it**

- Cite a case only when the facts are close to what you found. Say what is different, such as size or country.
- Large companies get large fines. For a small project the lesson is the **behaviour**, not the amount.
- Many of these are settlements. The company paid without admitting that it broke the law. Write "paid" or "was fined", not "was guilty", and read the middle column of a settlement as what the regulator said.

**Last checked:** 28 December 2026

---

## Stage 1: Arrive

| Case | What the site did | Result | Checks |
| --- | --- | --- | --- |
| [**Shein**, CNIL, France, 2025](https://cnil.fr/en/node/167511) | Placed ad cookies as soon as people arrived, gave incomplete information, and kept placing and reading cookies after they refused | €150 million fine. Shein announced an appeal | `TRK-03` `TRK-04` |
| [**Google**, CNIL, France, 2025](https://www.cnil.fr/en/node/167505) | Made it harder to refuse ad cookies than to accept them when creating an account, and showed ads between emails | €325 million fine | `DOC-05` `CON-03` |
| [**Healthline**, California, 2025](https://oag.ca.gov/news/press-releases/attorney-general-bonta-announces-largest-ccpa-settlement-date-secures-155) | Offered three ways to opt out. One was set up wrongly, and nobody had tested it. Data kept going to advertisers | $1.55 million settlement | `TRK-04` `TRK-08` |
| [**Todd Snyder**, California, 2025](https://cppa.ca.gov/announcements/2025/20250506.html) | The cookie settings window closed by itself, so nobody could opt out for 40 days. The shop had relied on its consent tool without checking it | $345,178 fine | `TRK-04` `TRK-07` |
| [**Planet49**, EU Court of Justice, 2019](https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf) | Used a pre-ticked box as consent for cookies | Not valid consent, in every EU country | `DOC-06` `TRK-03` |
| [**Google Fonts**, Munich Regional Court, 2022](https://www.gesetze-bayern.de/Content/Pdf/Y-300-Z-GRURRS-B-2022-N-612?all=False) | Loaded a font from Google, which sent the visitor's IP address there | €100 to one visitor, and an order to stop. A German ruling, not EU-wide | `TRK-02` |
| [**Apoteket and Apohem**, IMY, Sweden](https://www.imy.se/en/news/administrative-fines-against-apoteket-and-apohem-for-transferring-personal-data-to-meta/) | Two pharmacies switched on an extra function of Meta Pixel. Purchases such as treatments for sexually transmitted infections went to Meta, and nobody noticed until outsiders told them | SEK 37 million and SEK 8 million | `TRK-09` `TRK-07` |

**Lesson for code:** a consent tool is not proof. The Healthline and Todd Snyder cases are about banners that existed and did not work. Test "Reject" in the network panel, and test it again after every deploy.

## Stage 2: Join

| Case | What the product did | Result | Checks |
| --- | --- | --- | --- |
| [**World App**, NPC, Philippines, 2025](https://www.gmanetwork.com/news/topstories/nation/961830/npc-orders-tools-for-humanity-to-stop-operations-over-data-privacy-concerns/story) ([NPC notice](https://privacy.gov.ph/npc-issues-cease-and-desist-order-against-tools-for-humanity/)) | Collected iris scans in return for money. The NPC found invalid consent, poor transparency and excessive collection | Ordered to stop all processing in the Philippines. The company [said it would ask the NPC to reconsider](https://tribune.net.ph/2025/10/09/tech-firm-to-appeal-npc-privacy-order). The outcome was not confirmed | `DAT-01` `DAT-03` `DAT-11` |
| [**Clearview AI**, Dutch data protection authority, 2024](https://www.edpb.europa.eu/news/national-news/2024/dutch-supervisory-authority-imposes-fine-clearview-because-illegal-data_en) | Built a face recognition database from photos on the internet, without properly telling the people in them | €30.5 million fine | `DAT-11` |
| [**BetterHelp**, FTC, US, 2023](https://www.ftc.gov/news-events/news/press-releases/2023/07/ftc-gives-final-approval-order-banning-betterhelp-sharing-sensitive-health-data-advertising) | Promised privacy, then sent email addresses, IP addresses and answers from a health questionnaire to ad platforms | $7.8 million for users, and a ban on sharing health data for ads | `TRK-07` `DAT-03` `DOC-01` |
| [**Disney**, FTC, US, 2025](https://www.justice.gov/opa/pr/disney-agrees-10m-civil-penalty-and-injunction-alleged-violations-childrens-privacy-laws) | Did not mark children's videos as made for children, so their data was used for targeted ads without parents' consent | $10 million penalty | `AGE-02` `AGE-03` |
| [**EDF**, CNIL, France, 2022](https://cnil.fr/en/node/8802) | Kept over 25,000 passwords as MD5 hashes, and could not prove consent for marketing emails | €600,000 fine | `SEC-03` `MSG-01` |

**Lesson for code:** the event name and the page address can be sensitive. A pixel on `/quiz/depression` tells an ad network more than any form field.

## Stage 3: Use

| Case | What the site did | Result | Checks |
| --- | --- | --- | --- |
| [**Fashion Nova**, FTC, US, 2022](https://www.ftc.gov/news-events/news/press-releases/2022/03/ftc-finalizes-order-fashion-nova-over-allegations-it-blocked-negative-reviews) | Posted good reviews automatically and held back hundreds of thousands with fewer than four stars | $4.2 million | `CON-01` |
| [**accessiBe**, FTC, US, 2025](https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million) | Claimed that its overlay widget could make any website meet WCAG | $1 million | `CON-02` `ACC` |
| [**Carrefour**, Caen court, France, 2026](https://pilotmain.com/blog/eaa-partial-accessibility-carrefour-ruling) | Argued that a site that met 71% of the national accessibility standard was good enough | Ordered to make the site and app fully accessible | `ACC` |
| [**Ramirez v. Court of Appeals**, Supreme Court, Philippines, 1995](https://lawphil.net/judjuris/juri1995/sep1995/gr_93833_1995.html) | A woman secretly taped her own talk with another person and used the transcript in court | The Anti-Wiretapping Law also covers someone who takes part in the conversation | `DAT-13` |

**Lesson for code:** a moderation rule such as `if (stars >= 4) publish()` is a legal problem in one line. And never add an accessibility overlay as a fix.

## Stage 4: Pay

| Case | What the site did | Result | Checks |
| --- | --- | --- | --- |
| [**AA Driving School and BSM**, CMA, UK, 2026](https://www.gov.uk/government/news/cma-orders-the-aa-and-bsm-driving-schools-to-refund-learner-drivers-over-drip-pricing) | Left a mandatory £3 booking fee out of the first price | £4.2 million fine, and over £760,000 in refunds | `PAY-01` |
| [**Marks Electrical**, CMA, UK, 2026](https://www.gov.uk/cma-cases/marks-electrical-consumer-protection-enforcement-case) | Added paid services to the basket automatically | £720,000 fine | `PAY-01` `CON-03` |
| [**StubHub UK**, CMA, UK, 2026](https://www.gov.uk/government/news/cma-orders-stubhub-uk-to-refund-customers-over-hidden-fees) | Did not show mandatory fees while people browsed tickets | £889,200 fine, and over £590,000 in refunds | `PAY-01` |

**Lesson for code:** the size of the fee does not matter. If it cannot be avoided, it belongs in the first number the buyer sees, including on cards, search results and ads.

## Stage 5: Hear from you

| Case | What the sender did | Result | Checks |
| --- | --- | --- | --- |
| [**Experian**, FTC, US, 2023](https://www.justice.gov/opa/pr/permanent-injunction-and-650000-civil-penalty-imposed-experian-consumer-services-allegedly) | Sent marketing dressed up as account messages, with no way to opt out | $650,000 penalty | `MSG-02` |
| [**Verkada**, FTC, US, 2024](https://www.justice.gov/opa/pr/295m-penalty-and-permanent-injunction-resolves-lawsuit-against-verkada-inc-alleged-unlawful) | Did not honour opt-out requests within ten business days, and gave no postal address | $2.95 million penalty | `MSG-02` `MSG-03` |
| [**Kaiser Permanente**, class action, US, 2025](https://www.classaction.org/news/10.5m-settlement-ends-kaiser-permanente-class-action-over-telemarketing-texts) | Said to have gone on sending marketing texts to people who had replied STOP | $10.5 million settlement. Final approval was not confirmed | `MSG-05` |
| [**Palm Beach Tan**, class action, US, 2026](https://tcpaworld.com/2026/09/02/what-is-a-stop-request-palm-beach-tan-to-pay-2-5mm-to-settle-tcpa-suit-for-text-messages-sent-after-stop-requests-and-they-provide-a-handy-list-of-stop-requests/) | Same. The settlement counts many ways of saying stop, not only the word itself | $2.5 million settlement. Final approval was not confirmed | `MSG-05` |

**Lesson for code:** receiving STOP is not the same as obeying it. Text STOP to your own number, then run every campaign and look at what still arrives.

## Stage 6: Leave

| Case | What the product did | Result | Checks |
| --- | --- | --- | --- |
| [**Amazon Prime**, FTC, US, 2025](https://www.pbs.org/newshour/economy/amazon-to-pay-2-5-billion-to-settle-ftc-allegations-it-duped-customers-into-enrolling-in-prime) | Led people into a subscription without clear consent, and made cancelling long and confusing | $2.5 billion settlement: $1 billion penalty and $1.5 billion for customers | `PAY-05` `CON-03` |

**Lesson for code:** count the steps to join and the steps to leave. If the second number is larger, change it.
