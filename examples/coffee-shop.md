# Example 1: a coffee shop, report only

A small Philippine shop with sign-up, checkout, analytics and a cookie banner. The code is in [`tests/fixtures/sample-shop`](../tests/fixtures/sample-shop). It was written for this example, so every problem in it is there on purpose.

The report describes the original shop. In the published copy, the code behind LI-001 and LI-002 was made harmless, so that nobody runs or copies it by accident: typing is no longer sent, and passwords are no longer logged or hashed with MD5.

> **Asked:** "Check this shop before I deploy. Report only, don't change my files."

Everything below is the report.

---

# Legal Issues: Kape Lokal

**⛔ Do not release yet.** 14 issues stop the release and 5 can follow. The three below expose passwords and personal data from the first visit.

| | |
| --- | --- |
| Checked on | 26 December 2026 |
| Role | Owner of the shop |
| Countries | Philippines. EU rules are marked "if you serve the EU" |

## Start here

1. **LI-001**, because every password typed on the page is sent to a log.
2. **LI-002**, because the log on the server holds the same passwords in plain text.
3. **LI-003**, because people who say no are tracked anyway.

## Says and does

| The shop says | The code does | Issue |
| --- | --- | --- |
| "Reject" | Loads Google Analytics and Hotjar all the same | LI-003 |
| "We use cookies for analytics" | Also sends IP addresses to Google Fonts, Google Maps, Unsplash and jsDelivr | LI-004 |
| "₱350" | Charges ₱375 | LI-005 |
| "Best coffee ever!", John Doe | Reads the review from a list in the code | LI-006 |
| "… people are viewing this" | Fills in a random number | LI-006 |
| ☑ "Send me offers" | Ignores the box and emails everyone | LI-008 |

---

## Stops release

### LI-001 · Everything people type is recorded

`TRK-06` · Observed · `public/consent.js:19` · Done for you, and only you for the stored log

**What happens:** Someone types a password. Each key is sent to `/log` as it is pressed. The same is true for every other field on the page.

**Why it counts:** Nobody was told, and no purpose could justify it (DPA Sec. 11 and 20). A consent banner cannot repair this.

```diff
- document.addEventListener('keydown', (e) => navigator.sendBeacon('/log', e.key));
```

**If it has to wait:** It cannot. Delete the line now, then delete what `/log` has stored.

**Proof it is fixed:** With the network panel open, typing in any field sends nothing.

- [ ] Fixed

### LI-002 · Passwords are stored and logged unsafely

`SEC-03` `SEC-06` · Traced · `public/register.php:3` and `:6` · Done for you (log), needs your yes (hash)

**What happens:** The password is hashed with MD5, which can be guessed at high speed. The whole form, with the plain password, is also written to the error log.

**Why it counts:** The law asks for reasonable security (DPA Sec. 20, NPC Circular 2023-06). France fined the power company EDF €600,000 in 2022, partly for keeping passwords as MD5.

```diff
- $hash = md5($_POST['password']);
+ $hash = password_hash($_POST['password'], PASSWORD_DEFAULT);
- error_log('New user ' . print_r($_POST, true));
+ error_log('New user registered');
```

The `password` column must grow from `CHAR(32)` to `VARCHAR(255)`, and existing users need a reset.

**If it has to wait:** Change the log line today and delete the old logs. That part breaks nothing.

**Proof it is fixed:** New passwords in the database start with `$2y$` or `$argon2id$`.

- [ ] Fixed

### LI-003 · "Reject" changes nothing

`TRK-03` `TRK-04` · Observed · `public/consent.js:18` · Done for you

**What happens:** The visitor presses Reject. The banner closes and the answer is saved, but no code ever reads it. Google Analytics and Hotjar load on this page and on every page after it. They also load before the visitor has answered.

**Why it counts:** Consent must be given first, and it must be possible to refuse (DPA Sec. 12, NPC Circular 2023-04; if you serve the EU, ePrivacy Directive Art. 5(3)). Healthline paid $1.55 million in California in 2025. It also had an opt-out that nobody had tested.

```diff
- startAnalytics();
+ whenAllowed('analytics', () => import('./analytics.js'));
```

**If it has to wait:** Delete the call. The shop works without analytics.

**Proof it is fixed:** After Reject and a reload, the network panel shows no request to Google Tag Manager or Hotjar.

- [ ] Fixed

### LI-004 · Four more companies learn about every visit

`TRK-01` `TRK-02` · Observed · `public/index.html:7`, `:8`, `:10`, `:15`, `:34` · Done for you (fonts, jQuery), needs your yes (photo, map)

**What happens:** Before the visitor presses anything, the page asks Google for a font and a map, jsDelivr for jQuery and Unsplash for a photo. Each of them receives the visitor's IP address. The shop does not even use jQuery.

**Why it counts:** An IP address can identify a person, and the purpose can be reached without sharing it (DPA Sec. 11). A court in Munich ordered €100 for one visitor over a Google font in 2022.

```diff
- <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
+ <!-- fonts/poppins-latin-400-normal.woff2 and 600, loaded by @font-face in style.css -->
```

**If it has to wait:** Remove the font links. The page falls back to a system font.

**Proof it is fixed:** On a first visit, the network panel shows only the shop's own address.

- [ ] Fixed

### LI-005 · ₱25 appears at the last step

`PAY-01` `PAY-02` · Traced · `src/Checkout.jsx:7` and `:12` · Needs your yes

**What happens:** The product costs ₱350. At checkout it costs ₱375, and nothing on the page explains the difference. The button that starts the payment says "Continue".

**Why it counts:** Goods may not be sold above the price shown (Consumer Act Art. 81). The size does not matter: two British driving schools were fined £4.2 million in 2026 over a £3 booking fee.

```diff
-       <p>Total: {price + convenienceFee}</p>
+       <p>Total: ₱{price}, all fees included</p>
```

The ₱25 moves into the product price, and the button becomes "Pay ₱375".

**If it has to wait:** Set `convenienceFee` to 0 until the prices are updated.

**Proof it is fixed:** The first price a buyer sees equals the amount PayMongo charges.

- [ ] Fixed

### LI-006 · Reviews and visitor numbers are invented

`CON-01` `CON-03` · Traced · `src/Checkout.jsx:1` and `:8` · Done for you

**What happens:** "John Doe" and "Jane Doe" praise the coffee from a list in the code. The number of people viewing is a random number between 5 and 24.

**Why it counts:** This is a deceptive sales act (Consumer Act Art. 50). Online, the Internet Transactions Act adds fines from ₱20,000 up to ₱1 million (Sec. 29).

```diff
-   const viewers = Math.floor(Math.random() * 20) + 5;
-       <p>{viewers} people are viewing this</p>
```

The list of testimonials goes too. Show reviews once real orders have produced some.

**If it has to wait:** It is a deletion. There is nothing to wait for.

**Proof it is fixed:** Neither text is in the code any more.

- [ ] Fixed

### LI-007 · Birthdate and civil status are collected for nothing, and children can join

`DAT-01` `DAT-03` `AGE-01` · Traced · `public/index.html:25` and `:27`, `public/register.php:4` · Needs your yes

**What happens:** Both are saved at sign-up, and no code reads them again. A ten-year-old can register, because the birthdate is stored and never compared with anything.

**Why it counts:** Age and civil status are *sensitive* personal information in the Philippines (DPA Sec. 3(l) and 13), and only necessary data may be collected (Sec. 11). In 2025 the NPC ordered the World App to stop, partly for collecting too much.

```diff
-     <label for="civil_status">Civil status</label>
-     <input type="text" id="civil_status" name="civil_status">
+     <label><input type="checkbox" name="adult" value="yes" required> I am 18 years old or older</label>
```

`register.php` must refuse the form when `adult` is missing. A check in the browser alone can be skipped.

**If it has to wait:** Remove the two fields from the form and let the columns stay empty.

**Proof it is fixed:** Sending the form without the box is refused by the server.

- [ ] Fixed

### LI-008 · Everyone gets marketing email, with no way out

`MSG-01` `MSG-02` · Traced · `public/index.html:30`, `public/register.php:7` · Done for you (box), needs your yes (mail)

**What happens:** The box "Send me offers" is already ticked. Unticking it does not help, because the server never looks at it. Every new user receives "Get 10% off this week", without an unsubscribe link.

**Why it counts:** People can object to direct marketing (DPA Sec. 16), and a ticked box is not consent (NPC Advisory 2023-01). Experian paid $650,000 in 2023 for marketing emails without an opt-out.

```diff
- mail($_POST['email'], 'Welcome', 'Get 10% off this week.');
+ if (isset($_POST['newsletter'])) { send_offer($_POST['email']); } // with an unsubscribe link
```

**If it has to wait:** Send a plain welcome without the offer.

**Proof it is fixed:** Sign up without ticking the box. No offer arrives.

- [ ] Fixed

### LI-009 · The terms take away buyers' rights

`PAY-03` `DOC-03` `CTR-04` · Traced · `public/terms.html:6` · Only you

**What happens:** A customer who receives the wrong beans reads "No return, no exchange" and gives up.

**Why it counts:** Buyers can ask for repair, replacement or a refund (Consumer Act Art. 68 and 100, Internet Transactions Act Sec. 20). The sentence misleads them about that.

| Instead of | Write |
| --- | --- |
| "No return, no exchange." | "If an item is defective, wrong or not as described, we replace it or refund you. Send a photo to [contact] within [7] days." |

**If it has to wait:** Delete the sentence. No policy is better than an unlawful one, for a few days.

**Proof it is fixed:** A Refund Policy is linked at checkout, and someone in the shop can say how a refund is done.

- [ ] Fixed

### LI-010 · No Privacy Policy or Cookie Policy

`DOC-01` `DOC-04` · Traced: no page, route or link · Done for you (draft), only you (facts)

**What happens:** The sign-up form asks for five personal details, and nothing says who gets them, why, or for how long.

**Why it counts:** People must be informed before their data is collected (DPA Sec. 16).

**If it has to wait:** Close the sign-up form. Buying as a guest needs less data and a shorter notice.

**Proof it is fixed:** Both pages are linked from every page, and no `[FILL IN]` is left.

- [ ] Fixed

### LI-011 · Buyers cannot tell who the seller is

`DOC-07` `PAY-08` · Traced: no name, address or contact · Only you

**Why it counts:** An online shop must show its business name, address and contact details on the homepage, and offer a way to complain (Internet Transactions Act Sec. 23).

**Proof it is fixed:** All of these can be seen on the homepage without searching.

- [ ] Fixed

### LI-012 · Accounts cannot be deleted

`DAT-04` · Traced: no route or page · Needs your yes

**Why it counts:** People can have their data erased (DPA Sec. 16).

**If it has to wait:** Publish an email address for deletion requests, and answer it.

**Proof it is fixed:** A user can delete the account from the settings page.

- [ ] Fixed

### LI-013 · "Buy now" does not work with a keyboard

`ACC-02` `ACC-03` `ACC-04` · Traced · `public/index.html:18`, `public/style.css:2` and `:4` · Done for you

**What happens:** Someone who cannot use a mouse presses Tab and never reaches the button. On the parts they do reach, nothing shows where they are. The price is pale grey, with a contrast of 2.84:1 where 4.5:1 is needed.

**Why it counts:** For a private Philippine shop this is good practice under RA 7277. If you serve the EU and are not a micro business, it is required by the European Accessibility Act.

```diff
-   <div class="buy" onclick="addToCart(1)">Buy now</div>
+   <button type="button" class="buy" onclick="addToCart(1)">Buy now</button>
- a:focus, button:focus { outline: none; }
+ :focus-visible { outline: 3px solid #1b5e20; outline-offset: 2px; }
```

**Proof it is fixed:** Tab reaches the button, a green ring shows it, and Enter adds the coffee to the cart.

- [ ] Fixed

### LI-014 · The banner makes "no" harder than "yes"

`DOC-05` · Traced · `public/index.html:36` to `:40` · Done for you

**What happens:** "Accept" is a button and "Reject" is a small link. The text does not name Google or Hotjar, and the choice cannot be changed later.

**Why it counts:** Design that pushes people towards yes counts as deceptive, and consent collected that way is not valid (NPC Advisory 2023-01).

**Proof it is fixed:** Two equal buttons, both companies named, and "Cookie settings" in the footer.

- [ ] Fixed

---

## Fix next

| Issue | Check | Where | What to do | Who |
| --- | --- | --- | --- | --- |
| **LI-015** Terms copied from the US | `CTR-02` `CTR-07` | `public/terms.html:7`, `:8` | Delete the jury waiver, because the Philippines has no jury trials. Replace "at any time without notice" with 30 days' notice (Civil Code Art. 1308) | Only you |
| **LI-016** Claims without proof | `CON-02` | `public/index.html:16` | Prove "best coffee" and "10,000 customers", or write something true, such as where the beans come from | Only you |
| **LI-017** Smaller barriers | `ACC-01` `ACC-05` `ACC-06` `ACC-08` | `public/index.html:2`, `:5`, `:15`, `:21`, `src/Checkout.jsx:13` | Set the page language, allow zoom, label "Full name", describe both photos | Done for you, photos only you |
| **LI-018** No end date for data | `DAT-05` `DAT-01` | `db/schema.sql:8`, `public/register.php:2` | Stop saving the IP address, which nothing uses. Delete inactive accounts after a set time | Needs your yes |
| **LI-019** Photo without a record | `CON-04` | `public/index.html:15` | Note the photographer, source, licence and date | Only you |

## Who receives visitor data

| Company | Gets | Before a choice? |
| --- | --- | --- |
| Google (Analytics, Fonts, Maps) | IP address, pages visited | Yes |
| Hotjar | IP address, recordings of the visit | Yes |
| jsDelivr | IP address | Yes |
| Unsplash | IP address | Yes |
| PayMongo | The order | Only when paying, which is necessary |

## Data you hold

| Data | Used for | Needed? | Kept |
| --- | --- | --- | --- |
| Name, email, password | The account | Yes | No end date |
| Birthdate, civil status | Nothing found | No | No end date |
| IP address | Nothing found | No | No end date |
| Every key pressed | Nothing found | No | Unknown |

## Checked and fine

- No secret keys in the files. Git history was not checked.
- The database insert uses a prepared statement.
- No card numbers pass through the shop's code.
- No AI service is used.

## Questions

1. Do you ship to the EU? If yes, buyers also need an online "withdraw from contract" function.
2. Can you prove "10,000 customers"?
3. How many people are in the database? From 1,000 with birthdate or civil status, registration with the NPC is required.

## Not checked

- The live server, HTTPS, and what `/log` and `/cart` do. Their code is not here.
- Settings inside the Google Analytics and Hotjar dashboards.

*This is a developer checklist and not legal advice. Have a qualified lawyer review important matters.*
