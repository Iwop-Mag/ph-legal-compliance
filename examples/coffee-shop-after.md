# Example 2: the same shop, after the safe fixes

The [coffee shop](coffee-shop.md) again, this time with permission to change files. Only what changed is shown.

> **Asked:** "Fix what you safely can, then update LEGAL-ISSUES.md."

## What the browser showed

The shop was opened in Chrome before and after. Requests to other companies were recorded and blocked.

| Moment | Before | After |
| --- | --- | --- |
| First visit, nothing pressed | **6** other servers: Google Fonts, jsDelivr, Unsplash, Google Maps, Google Tag Manager, Hotjar | **2**: Unsplash, Google Maps |
| Typing a password | Each key is sent to `/log` | Nothing is sent |
| Reject, then reload | The same 6 | The same 2 |
| Accept | Nothing changes, they were already running | Google Tag Manager and Hotjar start |

The last two companies wait for a decision by the owner, because replacing the map and the photo changes how the page looks.

---

# Legal Issues: Kape Lokal

**⛔ Do not release yet.** Four issues are closed. Ten still stop the release, most of them because they need a decision or a fact from you.

## Changed for you

Nothing was committed. Please review each change.

| Change | Files | Issue |
| --- | --- | --- |
| Key recording deleted | `public/consent.js` | LI-001 |
| Passwords no longer written to the log | `public/register.php` | LI-002 |
| Analytics and Hotjar start only after Accept, and stop after Reject | `public/consent.js`, `public/consent-gate.js`, `public/analytics.js` | LI-003 |
| Poppins is served by the shop. Every link to `fonts.googleapis.com` and `fonts.gstatic.com` is gone | `public/index.html`, `public/style.css`, `public/fonts/` | LI-004 |
| jQuery is served by the shop | `public/index.html`, `public/js/` | LI-004 |
| Invented reviews and visitor number removed | `src/Checkout.jsx` | LI-006 |
| Offer box starts empty | `public/index.html` | LI-008 |
| Privacy, Cookie and Refund pages drafted, with `[FILL IN]` where facts are missing | `public/privacy.html`, `public/cookies.html`, `public/refunds.html` | LI-009, LI-010 |
| "Buy now" is a button, focus is visible, price contrast is 7:1 | `public/index.html`, `public/style.css` | LI-013 |
| Two equal buttons, both companies named, "Cookie settings" in the footer | `public/index.html` | LI-014 |
| Page language, zoom and the "Full name" label | `public/index.html` | LI-017 |

## Still open

| Issue | What is left | Who |
| --- | --- | --- |
| ⛔ LI-001 | Delete what `/log` has already stored | Only you |
| ⛔ LI-002 | Replace MD5, reset passwords, delete old logs | Needs your yes |
| ⛔ LI-004 | Host the photo, load the map after a click | Needs your yes |
| ⛔ LI-005 | Put the ₱25 into the price | Needs your yes |
| ⛔ LI-007 | Remove both fields, add the age box and the server check | Needs your yes |
| ⛔ LI-008 | Send offers only to people who agreed, add unsubscribe | Needs your yes |
| ⛔ LI-009, LI-010 | Fill in the drafts, delete "No return, no exchange" | Only you |
| ⛔ LI-011 | Business name, address, contact | Only you |
| ⛔ LI-012 | Account deletion | Needs your yes |
| 🔧 LI-015 to LI-019 | Terms, claims, photo descriptions, retention, photo record | Mostly only you |

The two photos have no description yet. They could not be opened here, and guessing from a file name would be worse than leaving it open.

## Resolved

| Issue | How it was confirmed |
| --- | --- |
| LI-003 | Browser: nothing sent to Google Tag Manager or Hotjar after Reject and a reload |
| LI-006 | Neither text is left in the code |
| LI-013 | Browser: the first Tab press reaches "Buy now". Contrast measured |
| LI-014 | Browser: Reject works with the keyboard, and the banner can be opened again |

*This is a developer checklist and not legal advice. Have a qualified lawyer review important matters.*
