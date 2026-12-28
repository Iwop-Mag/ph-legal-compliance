# Fixes

Recipes for the changes this skill may make. Keep each change small, follow the project's own style, and list it under "Interventions done" in `LEGAL-ISSUES.md`.

## Contents

1. [Self-host Google Fonts](#1-self-host-google-fonts)
2. [Replace other remote files and embeds](#2-replace-other-remote-files-and-embeds)
3. [Add a consent gate and banner](#3-add-a-consent-gate-and-banner)
4. [Turn off keystroke capture](#4-turn-off-keystroke-capture)
5. [Add an age check to sign-up](#5-add-an-age-check-to-sign-up)
6. [Add unsubscribe](#6-add-unsubscribe)
7. [Add data deletion and content removal](#7-add-data-deletion-and-content-removal)
8. [Add the EU withdrawal function](#8-add-the-eu-withdrawal-function)
9. [Common accessibility repairs](#9-common-accessibility-repairs)
10. [Make STOP stop the texts](#10-make-stop-stop-the-texts)
11. [Tame Meta Pixel](#11-tame-meta-pixel)
12. [Ask before the camera, the microphone or a face scan](#12-ask-before-the-camera-the-microphone-or-a-face-scan)
13. [Ask everyone before recording or AI notes](#13-ask-everyone-before-recording-or-ai-notes)
14. [Keep passwords and emails private](#14-keep-passwords-and-emails-private)

---

## 1. Self-host Google Fonts

**Find** every family, weight and style in use before removing anything. Load only those.

| Stack | How |
| --- | --- |
| **Next.js** | Use `next/font/google` or `next/font/local`. Both serve the font from the project's own domain |
| **Vite, React, Vue, Svelte, Astro, Laravel with Vite** | `npm install @fontsource/poppins`, then import the weights in the entry file: `import '@fontsource/poppins/400.css';` |
| **Plain HTML or PHP** | Copy the font files into the project and add `@font-face` to the global CSS. Steps below |
| **WordPress** | Use the built-in Font Library or `theme.json`, which store the files on the site. Check themes and plugins too, because they often add their own Google Fonts link |
| **React Native, Expo** | Bundle the files with `expo-font` or `@expo-google-fonts/*` |
| **Flutter** | Bundle the files in `pubspec.yaml` and set `GoogleFonts.config.allowRuntimeFetching = false;` |

**Plain HTML or PHP**

```bash
# Run outside the project, then copy only what is needed.
npm pack @fontsource/poppins
tar -xzf fontsource-poppins-*.tgz
mkdir -p /path/to/project/public/fonts
cp package/files/poppins-latin-400-normal.woff2 package/files/poppins-latin-600-normal.woff2 /path/to/project/public/fonts/
cp package/LICENSE /path/to/project/public/fonts/POPPINS-LICENSE.txt
```

```css
/* Global CSS */
@font-face {
  font-family: 'Poppins';
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  src: url('fonts/poppins-latin-400-normal.woff2') format('woff2');
}
```

If the site uses languages outside basic Latin, copy those subsets as well (for example `latin-ext`). Filipino needs only `latin`.

**Then remove every trace:**

- [ ] `<link>` tags to `fonts.googleapis.com` and `fonts.gstatic.com`, including `preconnect` and `dns-prefetch`
- [ ] `@import url('https://fonts.googleapis.com/...')` in any stylesheet
- [ ] Script loaders such as WebFont Loader
- [ ] Those hosts in the Content Security Policy, service worker and offline cache lists
- [ ] Links to `fonts.google.com`

**Check:** run the scanner again. `TRK-02` must be empty. If the site runs locally, load a page and confirm in the network panel that every font comes from the site's own address.

**Licence:** most Google Fonts use the SIL Open Font License. Self-hosting is allowed. Keep the licence file next to the fonts.

**If the download is not possible** (no network), do not remove the link and leave the site without its font. Report `TRK-02` as open and give these steps.

---

## 2. Replace other remote files and embeds

| Found | Replace with |
| --- | --- |
| jQuery, Bootstrap, icons from a CDN | The npm package, or a copy in the project |
| YouTube or Vimeo embed | A local preview image and a "Play video" button that says who gets the data. Load the player only after the click |
| Google Maps embed | A static image or plain address with a link that opens the map |
| reCAPTCHA | Rate limits and a hidden honeypot field first. If a challenge is still needed, prefer one that is self-hosted |
| Gravatar | Uploaded avatars or initials |
| Social share buttons | Plain links |
| Chat widget | Load it only after the visitor presses "Chat with us" |
| Image from a stock site's server | A licensed copy in the project, listed in the credits page |

Removing an SDK that the business uses is the developer's decision. Report it and offer the change.

---

## 3. Add a consent gate and banner

Use the project's existing consent tool if it has one, and repair that. Otherwise copy [`consent-gate.js`](../assets/consent-gate.js) into the project.

```html
<section id="consent-banner" aria-labelledby="consent-title" hidden>
  <h2 id="consent-title">May we count visits?</h2>
  <p>
    We would like to use Google Analytics to see which pages people use. It stores cookies on your device and sends your
    IP address to Google. It is for analytics only, never for advertising. <a href="/cookie-policy">Cookie Policy</a>
  </p>
  <button type="button" id="consent-no">Reject</button>
  <button type="button" id="consent-yes">Accept</button>
</section>

<footer><button type="button" id="consent-settings">Cookie settings</button></footer>

<script type="module">
  import { readConsent, saveConsent, rejectAll, whenAllowed } from '/consent-gate.js';

  const banner = document.getElementById('consent-banner');
  banner.hidden = readConsent() !== null;

  document.getElementById('consent-yes').onclick = () => { saveConsent({ analytics: true }); banner.hidden = true; };
  document.getElementById('consent-no').onclick = () => { banner.hidden = true; rejectAll(); };
  document.getElementById('consent-settings').onclick = () => { banner.hidden = false; };

  whenAllowed('analytics', () => import('/analytics.js'));
</script>
```

- Give both buttons the same size, colour strength and position weight.
- Move the tracker's own snippet into `analytics.js`. Delete the original `<script>` tag, or it will still load for everyone.
- Raise `CONSENT_VERSION` when a tracker or purpose is added.
- If the project is for adults only, add the age statement to this first screen (`AGE-04`).
- Server code that forwards events must check the same choice.

**Check all four cases:** first visit, accept, reject, and accept then change to reject. After "reject", the network panel must show nothing going to the tracker, also after a page reload.

---

## 4. Turn off keystroke capture

Typed text can hold passwords, health details and private messages. Turn capture off completely. Do not rely on the tool's default settings.

| Tool | Setting |
| --- | --- |
| **rrweb** | `maskAllInputs: true` (off by default) |
| **LogRocket** | `dom: { inputSanitizer: true }` (off by default) |
| **PostHog** | `session_recording: { maskAllInputs: true }` |
| **Sentry Replay** | `replayIntegration({ maskAllText: true, maskAllInputs: true, blockAllMedia: true })` |
| **Datadog RUM** | `defaultPrivacyLevel: 'mask'` |
| **Hotjar** | Remove every `data-hj-allow` attribute |
| **Microsoft Clarity** | Set masking to "Strict" in the project settings, and remove `data-clarity-unmask` |
| **Own code** | Remove `keydown`, `keyup` or `input` listeners that send what was typed |

Option names change. Confirm them in the version the project has installed. Settings that live in a web dashboard cannot be changed from the code, so add them to the developer's to-do list.

---

## 5. Add an age check to sign-up

Collect the least that answers the question.

| Situation | Ask for |
| --- | --- |
| Adults only | A required, unticked box: "I am 18 years old or older" |
| Different rules by age | Birth year, or an age range |
| Children are allowed | Age first, before any other field. If under the limit, stop and ask for a parent's email only |

- Ask in a neutral way. "How old are you?" is better than "You must be 18 to continue", which tells children what to type.
- **Enforce it on the server.** A check only in the browser can be skipped.
- Store the result ("adult: yes", with a date), not the birthdate, unless the feature needs the date.
- Add the same condition to the terms and, for adults-only projects, to the first-visit banner.

---

## 6. Add unsubscribe

Each automated or marketing email needs:

- a visible unsubscribe link in the body
- these headers, so that mail apps show their own unsubscribe button:

```text
List-Unsubscribe: <https://example.com/unsubscribe?token=RANDOM_TOKEN>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
```

The address must accept a `POST` request without login and use a random token, not the email address. A normal visit to the link shows a page with one confirm button, because mail scanners open links automatically.

Before each send, the mailer must skip people who unsubscribed. Fix that part too, or the link does nothing.

---

## 7. Add data deletion and content removal

**For account holders:** a "Delete my account" button in settings that works without contacting support. Mobile apps also need a web page for the same request.

**For people without an account** whose name, image, data or story appears in the project: a public form that asks what should be removed, where it is, and how to reach them. Do not demand an ID document unless there is real doubt.

A deletion is complete when it covers:

- [ ] Main database, and files in storage
- [ ] Search index and caches
- [ ] Email lists, analytics and other third parties
- [ ] Fixtures, seed files and images inside the repository
- [ ] Backups, or a written date when they expire
- [ ] What must be kept by law, such as invoices, with the reason explained to the person

Adding a deletion route changes the backend. Propose the design first unless the developer asked for full implementation.

---

## 8. Add the EU withdrawal function

Needed for online sales to EU consumers that have a 14-day right of withdrawal.

1. A link or button on the site, labelled **"Withdraw from contract here"** or equally clear. It stays visible for the whole withdrawal period and works for guests.
2. A short form: name, what identifies the order, and an email address for the confirmation. No reason is required.
3. A second button labelled **"Confirm withdrawal"**.
4. An email at once, with the content of the request and the date and time.

Name this function in the terms and the refund policy.

---

## 9. Common accessibility repairs

| Problem | Repair |
| --- | --- |
| `<div onclick>` | Change it to `<button type="button">` and keep the class |
| `outline: none` | Remove it, or add `:focus-visible { outline: 3px solid ...; outline-offset: 2px; }` with at least 3:1 contrast |
| Placeholder used as label | Add a real `<label for="...">` and keep the placeholder only as an example |
| Icon-only button | `aria-label="Close menu"` on the button and `aria-hidden="true"` on the icon |
| Button named "button", "icon" or "click here" | Say the action and the thing: "Remove Barako beans from cart", "Download invoice 1042". Keep the visible text inside the name |
| Missing language | `<html lang="en">` or `lang="fil"`, matching the content |
| Zoom blocked | Remove `maximum-scale` and `user-scalable=no` |
| Motion | Wrap animations in `@media (prefers-reduced-motion: no-preference)` |
| React Native `<Image>` | Add `accessibilityLabel`, or `accessible={false}` if decorative |
| Low contrast | Darken the text colour in the theme file and test it with `scan.mjs --contrast` |

Changing a brand colour affects the whole design. Change text and controls that fail, and report the brand colour itself for the developer to decide.

---

## 10. Make STOP stop the texts

1. **Listen.** Give the SMS provider a webhook for incoming texts. Without one, replies go nowhere.
2. **Understand.** Ignore capitals, spaces and full stops. Accept `stop`, `quit`, `end`, `revoke`, `opt out`, `cancel` and `unsubscribe`. For Filipino users also accept `tigil`, `hinto`, `itigil` and `ayaw`.
3. **Store it by phone number**, with the date. A person can have two accounts or none.
4. **Check it in the one function that sends**, right before sending. Not when the campaign is planned, because the queue may be hours old.

```js
async function sendMarketingText(phone, body) {
  if (await smsOptOuts.has(normalise(phone))) return; // They said STOP. Nothing overrides this.
  await sms.send({ to: phone, body });
}
```

- An import, a new campaign or a second provider must not clear the entry. Only the person can, by opting in again.
- One confirmation may follow, without marketing: "You will get no more offers from [name]."
- A block at the provider often covers only one sender number, so keep your own list too.
- Login codes and delivery notices are not marketing and may go on. Do not add offers to them.

**Check:** reply STOP from a real phone, start every campaign, and look at the log. Nothing may go to that number.

---

## 11. Tame Meta Pixel

If nobody uses the ad reports, remove the pixel. That is the best fix. Otherwise:

| Do this | Why |
| --- | --- |
| Load the script through the [consent gate](#3-add-a-consent-gate-and-banner), under **marketing**, not analytics | Its data is used for advertising |
| Remove the third argument of `fbq('init', ...)` | It sends email addresses and phone numbers. Hashing them does not make them anonymous |
| Put `fbq('set', 'autoConfig', false, 'PIXEL_ID')` before `init` | Stops the automatic reading of buttons and page details |
| Send only what the ad needs, such as an amount. No product names, search words or form answers | One product name can reveal an illness |
| Keep it off pages about health, money trouble, religion, sexuality and children | The page address alone tells enough |
| Let the server version (Conversions API) read the same saved choice | Otherwise "Reject" works only in the browser |

**For the developer:** automatic advanced matching is a switch in Meta Events Manager. The code cannot show or change it, so put it on their list. Name Meta, the data and the purpose in the Privacy Policy.

---

## 12. Ask before the camera, the microphone or a face scan

```js
// Runs only when the user presses "Take a photo". The text above the button says why.
button.addEventListener('click', async () => {
  const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
  video.srcObject = stream;
  const stop = () => stream.getTracks().forEach((track) => track.stop());
  doneButton.addEventListener('click', stop, { once: true });
  window.addEventListener('pagehide', stop, { once: true });
});
```

- **Explain first, in your own words.** The browser or phone prompt does not say why. Text to paste is in [`wording.md`](wording.md#camera-microphone-and-face-scan).
- Ask for sound only if sound is used. A "no" must not break the rest of the product.
- On phones, ask when the feature is opened, not when the app starts, and write the real reason in `NSCameraUsageDescription` and `NSMicrophoneUsageDescription`.
- If the site never uses them, send the header `Permissions-Policy: camera=(), microphone=()`, so that no other script can ask either.
- **Face scans need their own yes**, separate from the camera and the terms. Offer another way, such as a PIN. Store the result and not the face. If a face template must be kept, encrypt it and delete it when the account closes.

---

## 13. Ask everyone before recording or AI notes

The order is the whole fix: **say it, ask, then start.** A recording that begins with the notice has already begun.

| Where | What to change |
| --- | --- |
| Phone calls | Remove `record` from the call settings. Play the notice, wait for a key press or a clear "yes", then start recording through the provider |
| AI that answers calls | Its first sentence says that it is an AI and whether it wants to record. If the caller says no, go on without recording or pass the call to a person |
| Online meetings | The note-taker is off by default and does not join by itself. Someone starts it, everyone sees a request, and it begins when all have agreed |
| Someone joins late | Pause, ask, then go on |
| Someone says no | No recording and no transcript of that call. Offer written notes by a person |
| Afterwards | Store who agreed and when. Delete the sound when the notes are done. No training of AI models without a separate yes |

Live transcription counts as well, even if the sound is never saved.

---

## 14. Keep passwords and emails private

| Leak | Repair |
| --- | --- |
| The password is sent by email or text | Send a link with a random code that works once and ends within an hour |
| The password or a code stands in a link | Use a `POST` body. Links end up in histories, logs and other companies' statistics |
| The API returns the whole user | List the fields to return. Never `password`, its hash, or somebody else's email |
| All customers in one "To" or "Cc" line | One message per person |
| "This email is already registered" | "If this address has an account, we have sent a message." Same answer and same speed each time |
| Email addresses in public pages, exports or test files | Remove them, and use `example.com` in tests |
| Staff can see every address | Show it only to those who need it, and log who looked |

**If it has already happened:** stop the leak, make passwords invalid, write down what, when and who, and start the breach steps (`DAT-08`). In the Philippines the notice is due within 72 hours when the breach must be reported.
