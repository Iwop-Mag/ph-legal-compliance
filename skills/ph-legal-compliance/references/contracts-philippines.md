# Contracts and terms under Philippine law

Load this file when the repository holds terms of service, a licence, a client agreement or an NDA, or when the user asks about one.

**Most terms on Philippine sites were copied from American templates.** Parts of them do nothing here, and some parts work against the person who pasted them. This file replaces the American assumptions with Philippine rules.

**Last checked:** 26 December 2026. Older section numbers were not each compared with the official text, so when a finding depends on one, say that it was not confirmed and link the source.

## Contents

- [Copied clauses that do not travel](#copied-clauses-that-do-not-travel)
- [How to test each clause](#how-to-test-each-clause)
- [Client work and freelancing](#client-work-and-freelancing)
- [Confidentiality agreements](#confidentiality-agreements)
- [Software licences and technology transfer](#software-licences-and-technology-transfer)
- [Taking payments for others](#taking-payments-for-others)
- [Buying, selling or funding the business](#buying-selling-or-funding-the-business)
- [When the other side is abroad](#when-the-other-side-is-abroad)
- [Watch list](#watch-list)

---

## Copied clauses that do not travel

Search the terms for these. Each one is a sign that nobody adapted the template.

| The clause says | In the Philippines | Do this |
| --- | --- | --- |
| "You waive your right to a jury trial" | There are no jury trials to waive | Delete it |
| "Governed by the laws of Delaware" | A Filipino consumer keeps the protection of Philippine consumer law. A foreign seller who serves this market is under it as well (Internet Transactions Act, Sec. 5) | Name Philippine law |
| "We may change these terms at any time without notice" | A contract must bind both sides. Its validity and performance cannot depend on what one of them wants (Civil Code, Art. 1308) | Give notice, a start date and a way to leave |
| "PROVIDED AS IS, WITHOUT ANY WARRANTY" | Capital letters change nothing. Consumer warranties stay (Consumer Act, Art. 68), and a seller answers for hidden defects even without knowing of them (Civil Code, Art. 1561 and 1566) | Describe honestly what is and is not promised |
| "We are not liable for any damage whatsoever" | Nobody can be excused in advance from fraud (Art. 1171), and courts decide how far negligence can be excused (Art. 1172) | Cap ordinary loss, and exclude fraud and gross negligence from the cap |
| "You waive any class action" | No Philippine rule clearly approves this. Class suits exist only in a narrow form (Rules of Court, Rule 3, Sec. 12) | Delete it, or do not rely on it |
| "Send copyright notices to our DMCA agent" | The DMCA is an American law. The Intellectual Property Code applies here | Give a plain contact for copyright complaints. Keep the DMCA text only if US users post content |

---

## How to test each clause

The check IDs are the ones used in `LEGAL-ISSUES.md`.

| ID | Question | Philippine rule | It holds when |
| --- | --- | --- | --- |
| **CTR-01** | Did they really agree? | Consent, object and cause are needed (Civil Code, Art. 1318). Electronic acceptance is valid (E-Commerce Act, Sec. 16) | The terms are linked beside the button, accepted by a clear action, and the version and date are stored |
| **CTR-02** | Does one side hold all the control? | Mutuality (Art. 1308). Unclear wording is read against whoever wrote it (Art. 1377) | Price changes, suspension and new terms need a stated reason and notice. "In our sole discretion" is rare |
| **CTR-03** | Is the liability limit lawful? | Arts. 1170 to 1174. Terms nobody can negotiate are valid but read strictly, and the Supreme Court has struck down an unfair limit in one (*RCPI v. Verchez*, G.R. No. 164349, 2006) | It has a reasonable cap, does not cover fraud, bad faith or gross negligence, and was easy to see |
| **CTR-04** | Are buyers' rights intact? | Consumer Act, Arts. 50, 52, 68 and 97 to 100 | Repair, replacement and refund are not signed away |
| **CTR-05** | Who owns the work? | IP Code, Sec. 178 and 180. See [client work](#client-work-and-freelancing) | Ownership is in writing, with the moment it passes |
| **CTR-06** | Is a restriction reasonable? | A ban on competing can stand if it is limited in time, trade and place (Art. 1306, *Tiu v. Platinum Plans*, G.R. No. 163512, 2007, where two years was accepted). A blanket ban does not. Exclusive deals by dominant firms also fall under the Competition Act (RA 10667) | It is short, narrow and protects something real |
| **CTR-07** | Where are disputes settled? | Parties can fix the court in writing before a dispute, and it is exclusive only if they say so (Rules of Court, Rule 4, Sec. 4). Arbitration is valid under RA 9285 and RA 876 | A consumer does not have to travel far or pay more than the claim is worth |
| **CTR-08** | Are the money terms fair? | Interest must be in writing (Art. 1956). Courts reduce excessive penalties (Arts. 1229 and 2227) | Late fees are stated in advance and in proportion. Renewals are announced before they are charged |
| **CTR-09** | What happens at the end? | Good faith (Art. 1159), and data rights under the Data Privacy Act | Notice period, refund of unused time, return of data and what survives are all written down |

**Rate them like any other issue.** A clause that takes away consumer rights (CTR-03, CTR-04) stops a release. A useless clause, such as a jury waiver, is "fix next".

---

## Client work and freelancing

**The surprise in Philippine law:** when a client orders a website, the client owns the delivered *work*, and the **copyright stays with the developer** unless a written agreement says otherwise (IP Code, Sec. 178.4). For employees it is the reverse. Work made as part of their regular duties belongs to the employer (Sec. 178.3). A transfer of copyright needs writing (Sec. 180).

Neither side usually knows this. Settle it before the first commit.

| Settle this | Why | A fair starting point |
| --- | --- | --- |
| Ownership | Silence leaves the copyright with the developer | It passes to the client on full payment. The developer keeps general tools and libraries |
| Payment steps | Court is slower than a deposit | Deposit, one or two milestones, balance before handover |
| Late payment | Interest that is not written down cannot be charged | A stated monthly rate that a court would not call excessive |
| What "done" means | Endless changes are the usual dispute | A list of features, and a number of revisions |
| Personal data | The developer who touches live data is a processor | Written instructions, security duties, deletion at the end (Data Privacy Act, Sec. 14) |
| Third-party parts | The client carries licences and fees after launch | A list of packages, fonts, photos and services |
| Contractor or employee | The label does not decide it. Courts look at who hires, pays, dismisses and above all **controls how** the work is done | Results are agreed, not hours and methods |

**If a client does not pay:** small claims court handles money claims up to **₱1,000,000**, without a lawyer (A.M. No. 08-8-7-SC). A written contract can be enforced for ten years, and an oral one for six (Civil Code, Arts. 1144 and 1145). Keep the contract, the messages and proof of delivery.

---

## Confidentiality agreements

There is no single Philippine law on trade secrets. Protection comes from the contract, the IP Code (Sec. 4.1, "undisclosed information") and the Revised Penal Code (Arts. 291 and 292).

- [ ] **What is secret** is described. "Everything we ever tell you" is hard to enforce
- [ ] **What is not** is listed: already public, already known, found independently, or demanded by law
- [ ] **How long.** Two to five years suits most projects, longer for real trade secrets
- [ ] **Both directions**, if both sides share
- [ ] **Return or deletion** at the end
- [ ] **No hidden extras**, such as a non-compete inside an NDA
- [ ] **Personal data** is handled under the Data Privacy Act. An NDA is not consent from the people concerned

---

## Software licences and technology transfer

Custom software licensing counts as a **technology transfer arrangement**. Mass-market software does not (IP Code, Sec. 4.2). This catches many foreign licence templates.

| Rule | Effect |
| --- | --- |
| Clauses that must not appear (Sec. 87) | Among others: fixing the licensee's resale price, forcing free transfer of the licensee's improvements, banning a challenge to a patent, charging after expiry, and freeing the licensor from liability for not performing |
| Clauses that must appear (Sec. 88) | Philippine law governs, with the court where the licensee has its main office. The licensee keeps access to improvements. Arbitration follows Philippine, UNCITRAL or ICC rules in the Philippines or a neutral country. The licensor bears the Philippine tax on its payments |
| If the contract ignores this (Sec. 92) | It is **unenforceable**, unless the Intellectual Property Office approved it as an exceptional case |

**Open source:** a missing `LICENSE` file means nobody may use the code. It does not mean that everybody may.

---

## Taking payments for others

| Topic | Philippine source | Check |
| --- | --- | --- |
| Moving money between other people | National Payment Systems Act (RA 11127). Operators of payment systems must register with the Bangko Sentral | Does the project hold or forward money, or does a licensed provider do it? Prefer the provider |
| Cards and access devices | RA 8484, strengthened by RA 11449. Credit card issuers: RA 10870 | No card data stored, and no shared logins to wallets |
| Money laundering | RA 9160, as amended | Applies to covered businesses. Ask for a lawyer if the project handles funds |
| Merchant agreement | Contract with PayMongo, Xendit, Maya, GCash or a bank | Read the reserve, chargeback, payout time, suspension and exit terms. Card network rules come with it and are not negotiable |

---

## Buying, selling or funding the business

Flag these and send the user to a lawyer. The amounts are large and the rules change.

| Step | Philippine source |
| --- | --- |
| Company form, shares, mergers | Revised Corporation Code (RA 11232) |
| Large mergers and joint ventures | Competition Act (RA 10667). Since 1 March 2026, notice is required when the party size is over ₱9.1 billion **and** the deal is over ₱3.8 billion |
| Raising money from the public, selling tokens or shares | Securities Regulation Code (RA 8799). Paid finders of investors may need a licence |
| Foreign owners | Foreign Investments Act (RA 7042, amended by RA 11647), Retail Trade Liberalization Act (RA 8762, amended by RA 11595), Anti-Dummy Law (CA 108) |
| Selling a website with its users | The buyer needs a legal basis for the personal data. Tell the users first (Data Privacy Act) |
| Moving a contract to the buyer | Replacing the party who owes something needs the other side's consent (Civil Code, Art. 1293) |

---

## When the other side is abroad

| Topic | What to know from here |
| --- | --- |
| Arbitration in Singapore, Hong Kong or London | Awards can be enforced here. The Philippines joined the New York Convention in 1967. A Philippine court must still confirm the award, and foreign arbitration is expensive for small amounts |
| A foreign court judgment | Not enforced automatically. It needs its own case here |
| An American non-compete | Several states, such as California and Minnesota, refuse to enforce most of them. A US client's template may ban what its own state would not |
| A company in the British Virgin Islands or Cayman Islands | Find out who is behind it and where the assets are before accepting its courts |
| US or EU consumers | Their local consumer law follows them, just as Philippine law follows a Filipino buyer |

---

## Watch list

| Topic | Status on 26 December 2026 |
| --- | --- |
| **Freelance Workers Protection Act** | Filed again in the House. No signed law was found. The bills would require written contracts and an advance payment |
| **Platform and delivery workers** | No special law was found. Courts decide case by case |
| **Merger thresholds** | Changed every year on 1 March |
