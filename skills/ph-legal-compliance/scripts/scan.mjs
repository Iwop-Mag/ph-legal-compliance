#!/usr/bin/env node
// Finds places in a codebase that deserve a legal, privacy or accessibility check.
// Reads files only. No network, no dependencies, needs Node.js 18 or newer.
//
//   node scan.mjs [folder]                     Markdown report of leads
//   node scan.mjs [folder] --json              The same data as JSON
//   node scan.mjs [folder] --all               Do not shorten long lists
//   node scan.mjs --contrast "#767676" "#fff"  Contrast ratio of two colours
//
// A lead is not a finding. Open the file and confirm it first.
// Exception: do not open SEC-01 leads. Their values are hidden here on purpose.

import fs from 'node:fs';
import path from 'node:path';

const SKIP_DIRS = new Set([
  'node_modules', 'vendor', 'bower_components', '.git', 'dist', 'build', 'out', 'target', 'coverage',
  '.next', '.nuxt', '.output', '.svelte-kit', '.astro', '.turbo', '.cache', '.vercel', '.netlify',
  '.expo', 'Pods', '.gradle', 'DerivedData', '.dart_tool', '.venv', 'venv', '__pycache__', '.claude', '.agents', '.idea',
]);
const MARKUP = ['html', 'htm', 'php', 'phtml', 'twig', 'ejs', 'hbs', 'njk', 'liquid', 'erb', 'cshtml', 'vue', 'svelte', 'astro', 'jsx', 'tsx', 'js', 'mjs', 'mdx'];
const STYLE = ['css', 'scss', 'sass', 'less'];
const CODE = [...MARKUP, 'ts', 'cjs', 'mts', 'cts', 'py', 'rb', 'java', 'kt', 'swift', 'm', 'dart', 'cs', 'go', 'rs'];
const DATA = ['sql', 'prisma', 'graphql', 'gql'];
const CONFIG = ['json', 'xml', 'plist', 'yaml', 'yml', 'toml', 'gradle', 'env', 'ini', 'conf'];
const PROSE = ['md', 'txt'];
const EXTENSIONS = new Set([...CODE, ...STYLE, ...DATA, ...CONFIG, ...PROSE]);
// Pages with legal text. Markdown and text files are read only when they are one of these.
const LEGAL_PAGE = /(terms|(^|[\/_-])tos([\/._-]|$)|polic|refund|return|agreement|contract|eula|disclaimer|conditions)/i;
const LOCKFILES = /^(package-lock\.json|npm-shrinkwrap\.json|composer\.lock|pnpm-lock\.yaml|pubspec\.lock)$/;
const MAX_BYTES = 1024 * 1024;
const LIST_LIMIT = 15;

// Test files are full of made-up data, and translation files are full of words such as "password".
const TESTS = /(^|\/)(tests?|__tests__|__mocks__|spec|e2e|cypress)\/|\.(test|spec)\.\w+$/i;
const TRANSLATIONS = /(^|\/)(lang|langs|locales?|i18n|translations)\//i;

// ---------------------------------------------------------------- Line rules
// kind limits a rule to some file types. Without it, the rule runs on every file.

const RULES = [
  // Tracking
  { check: 'TRK-02', title: 'Font loaded from another company', re: /fonts\.googleapis\.com|fonts\.gstatic\.com|fonts\.google\.com|use\.typekit\.net|fonts\.bunny\.net|fast\.fonts\.net|\bgoogle_fonts\s*:/i },
  { check: 'TRK-03', title: 'Analytics, ads or tracking SDK', re: /googletagmanager\.com|google-analytics\.com|\bgtag\s*\(|react-ga4?\b|@next\/third-parties|analytics\.tiktok\.com|\bttq\.|snap\.licdn\.com|static\.ads-twitter\.com|googlesyndication|doubleclick\.net|\bmixpanel\b|@?segment\/analytics|cdn\.segment\.com|@amplitude\/|amplitude-js|\bposthog\b|plausible\.io|@vercel\/(analytics|speed-insights)|cloudflareinsights|firebase\/analytics|firebase-analytics|FirebaseAnalytics|getAnalytics\s*\(|appsflyer|adjust\.com|react-native-adjust|onesignal|matomo|umami\.is|hubspot\.com|js\.hs-scripts/i },
  { check: 'TRK-09', title: 'Meta Pixel sends an email, phone number or name', re: /\bfbq\s*\(\s*["']init["']\s*,[^,)]+,\s*[{\w]|\badvancedMatching\b/i },
  { check: 'TRK-09', title: 'Meta Pixel or its server version', re: /connect\.facebook\.net|facebook\.com\/tr\b|\bfbq\s*\(|react-facebook-pixel|facebook-nodejs-business-sdk|facebook_business\.adobjects|graph\.facebook\.com\/[^"'`\s]*\/events/i },
  { check: 'TRK-06', title: 'Session recording tool', re: /static\.hotjar\.com|@hotjar\/|clarity\.ms|@microsoft\/clarity|fullstory|logrocket|smartlook|mouseflow|luckyorange|inspectlet|\brrweb\b|replayIntegration|@sentry\/replay|datadog-rum|browser-rum/i },
  { check: 'TRK-06', title: 'Typed text may be recorded', re: /maskAllInputs["']?\s*[:=]\s*false|maskAllText["']?\s*[:=]\s*false|inputSanitizer["']?\s*[:=]\s*false|data-hj-allow|data-clarity-unmask|defaultPrivacyLevel["']?\s*:\s*["']allow/i },
  { check: 'TRK-06', title: 'Key presses are listened to (check that they are not sent)', kind: CODE, re: /addEventListener\s*\(\s*["'](keydown|keyup|keypress)["']|document\.onkey(down|up|press)/i },
  { check: 'TRK-01', title: 'Visitor IP address is read', kind: CODE, re: /REMOTE_ADDR|x-forwarded-for|cf-connecting-ip|\breq\.ip\b|request\.ip\b|getClientIp|api\.ipify\.org|ipinfo\.io|ip-api\.com|ipapi\.co/i },
  { check: 'TRK-01', title: 'Embed that contacts another company', re: /youtube\.com\/embed|player\.vimeo\.com|google\.com\/maps|maps\.googleapis\.com|google\.com\/recaptcha|gravatar\.com|platform\.twitter\.com|instagram\.com\/embed|tawk\.to|intercom|crisp\.chat|widget\.manychat/i },
  { check: 'TRK-03', title: 'Cookie or browser storage', kind: CODE, re: /document\.cookie\s*=|\bsetcookie\s*\(|(local|session)Storage\.setItem|cookies\(\)\.set|\bres\.cookie\s*\(|js-cookie/i },

  // Personal data
  { check: 'DAT-01', title: 'Device permission or location', re: /navigator\.geolocation|navigator\.contacts|android\.permission\.(ACCESS_(FINE|COARSE|BACKGROUND)_LOCATION|READ_CONTACTS|READ_SMS|READ_CALL_LOG|READ_PHONE_STATE)|NS(Location|Contacts|PhotoLibrary|UserTracking)\w*UsageDescription|expo-(location|contacts)/i },
  { check: 'DAT-11', title: 'Face detection or recognition', re: /face-api(\.js)?\b|@vladmandic\/(face-api|human)|@mediapipe\/face|@tensorflow-models\/(face|blazeface)|\bFace(Detector|Landmarker|Mesh|Recognizer)\b|\bface_recognition\b|\bdeepface\b|\binsightface\b|\b(CompareFaces|IndexFaces|DetectFaces|SearchFacesByImage)(Command)?\b|google_mlkit_face_detection|mlkit:face-detection|VNDetectFace\w*Request/i },
  { check: 'DAT-12', title: 'Camera, microphone or screen is opened', re: /\bget(User|Display)Media\s*\(|android\.permission\.(CAMERA|RECORD_AUDIO)|NS(Camera|Microphone)UsageDescription|expo-(camera|av|audio)\b|react-native-vision-camera|\bAVCaptureSession\b/i },
  { check: 'DAT-13', title: 'Recording or transcription: who agreed?', re: /new\s+MediaRecorder\s*\(|(webkit)?SpeechRecognition\s*\(|\brecord-from-(answer|ringing)|<Record\s+(action|timeout|maxLength|finishOnKey|playBeep|transcribe|recordingStatus)|<Transcription\s+\w+=|recordingStatusCallback|\bstartRecording\s*\(|\bauto_?(record|transcribe|join)\w*["']?\s*[:=]\s*["']?true|\b(deepgram|assemblyai|recall\.ai|fireflies\.ai|otter\.ai|whisper-1)\b|audio\.transcriptions\.create/i },
  { check: 'DAT-03', title: 'Sensitive data field', kind: [...CODE, ...DATA], re: /\b(birth_?date|date_?of_?birth|birthday|dob|civil_?status|marital_?status|religion|ethnicity|blood_?type|medical_?(history|condition|record)s?|disabilit(y|ies)|sexual_?orientation|sss_?(no|num|number|id)|tin_?(no|num|number)|philhealth(_?(no|number|id))?|pag_?ibig(_?(no|number|id))?|gsis_?(no|number|id)|passport_?(no|num|number|id)|national_?id|gov(ernment)?_?id|driver'?s?_?licen[sc]e|voter'?s?_?id|fingerprint_?(data|scan|template)|face_?(id|scan|template|descriptor))\b/i },

  // Security
  { check: 'SEC-01', title: 'Possible API key or private key', secret: true, inTests: true, re: /\b(sk|rk)_live_[0-9a-zA-Z]{16,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{35}\b|\bgh[pousr]_[0-9A-Za-z]{30,}|\bxox[abprs]-[0-9A-Za-z-]{10,}|-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----|\bsk-[A-Za-z0-9_-]{32,}/ },
  { check: 'SEC-01', title: 'Possible password or token in the code', secret: true, re: /\b(api_?key|secret(_?key)?|auth_?token|db_?pass(word)?|password)["']?\s*(=>|[:=,])\s*["'](?=[^"']*\d)(?=[^"']*[a-z])[^"'\s<>{}$|:]{8,}["']/i },
  { check: 'SEC-02', title: 'Unencrypted http:// request', kind: CODE, re: /(fetch|axios(\.\w+)?|url|href|src|action|baseURL|endpoint)\s*[(:=]\s*["'`]http:\/\/(?!localhost|127\.0\.0\.1|0\.0\.0\.0|10\.|192\.168\.|www\.w3\.org|schemas?\.)/i },
  { check: 'SEC-03', title: 'Weak hash, maybe for a password', kind: CODE, re: /\b(md5|sha1)\s*\(|createHash\s*\(\s*["'](md5|sha1)["']|hashlib\.(md5|sha1)/i },
  { check: 'SEC-06', title: 'Personal data may be logged', kind: CODE, ignoreStrings: true, re: /(console\.(log|info|debug|error)|error_log|logger\.\w+|print_r|var_dump|Log\.[dievw])\s*\([^)]*(\b(password|passwd|token|secret|email|user|card|req\.body)\b|\$_(POST|REQUEST|GET)\b)/i },

  { check: 'SEC-07', title: 'Password may be sent or shown', kind: CODE, ignoreStrings: true, re: /\b(res\.(json|send)|jsonify|sendMail|send_mail|sendEmail|messages\.create|mail)\s*\(.*\b(password|passwd|password_?hash)\b/i },
  { check: 'SEC-07', title: 'Password in a link', kind: CODE, re: /[?&](password|passwd|pwd)=(\$\{|["']\s*[+.]|<\?)/i },
  { check: 'SEC-07', title: 'Many people in one address line', kind: CODE, re: /\b(to|cc)\s*:\s*[\w.]+\.(map|join)\s*\(/ },

  // Payments
  { check: 'PAY-01', title: 'Extra fee', kind: [...CODE, ...DATA], re: /\b(convenience|service|processing|handling|platform|booking|admin(istrative)?|transaction)[\s_-]?fees?\b/i },
  { check: 'PAY-03', title: 'Refund wording that may be unlawful', kind: [...CODE, ...PROSE], re: /no\s+return,?\s*no\s+exchange|all\s+sales\s+(are\s+)?final|non[-\s]?refundable|no\s+refunds?\b/i },
  { check: 'PAY-06', title: 'Card data handled by this project', kind: [...CODE, ...DATA], re: /\b(card_?number|cardNo|cvv2?|cvc2?|card_?pin)\b/i },
  { check: 'DOC-07', title: 'Link to the closed EU dispute platform', re: /ec\.europa\.eu\/(consumers\/odr|odr)/i },

  // Content
  { check: 'CON-01', title: 'Hard-coded review or rating', kind: [...CODE, ...DATA], re: /\b(testimonials?|customer_?reviews)\b\s*(:[^=]+)?=\s*\[|aggregateRating|ratingValue|\b(five|5)[-\s]stars?\b/i },
  { check: 'CON-01', title: 'Generated or placeholder content', kind: CODE, re: /@faker-js|\bfaker\.|\bJohn Doe\b|\bJane Doe\b|lorem ipsum|randomuser\.me|pravatar\.cc|thispersondoesnotexist/i },
  { check: 'CON-02', title: 'Claim that needs proof', kind: CODE, re: /100\s?%\s+(guaranteed|safe|secure|effective|natural|organic|free)|#\s?1\s+(in|choice|brand|app|provider|rated|trusted)|\b(world'?s|philippines'?|country'?s)\s+(best|first|leading|number one)|trusted by\s+(over\s+)?[\d,.]+|\b(clinically|scientifically) proven|\bFDA[- ]approved|\b(GDPR|HIPAA|PCI|DPA|NPC)[- ](compliant|certified|approved)|eco[- ]?friendly|carbon[- ]neutral|risk[- ]free|award[- ]winning/i },
  { check: 'CON-03', title: 'Possible dark pattern', kind: CODE, re: /only\s+(\d+|a few|\$?\{[^}]+\}|<[^>]+>)\s+(\w+\s+)?left\b|(people|others|users)\s+(are\s+)?(viewing|watching|looking at)\s+this|(offer|deal|sale)\s+ends\s+in|no\s+thanks?,?\s+i\s+(don'?t|do not|hate|prefer|would rather)|by continuing to (browse|use)[^.]*cookies/i },
  { check: 'CON-04', title: 'Stock image: check the licence', re: /images\.unsplash\.com|unsplash\.com|pexels\.com|pixabay\.com|shutterstock|istockphoto|gettyimages|freepik|flaticon|depositphotos|stock\.adobe\.com|picsum\.photos/i },
  { check: 'CON-07', title: 'AI service in use', re: /\bfrom\s+["'](openai|@anthropic-ai\/sdk|@google\/gen(erative-)?ai|@ai-sdk\/\w+|cohere-ai|@mistralai\/\w+)["']|api\.openai\.com|api\.anthropic\.com|generativelanguage\.googleapis\.com|"(openai|@anthropic-ai\/sdk|@google\/genai|ai)"\s*:\s*"[\^~]?\d/i },

  // Contracts and terms
  { check: 'CTR-02', title: 'One side may change or decide alone', kind: [...MARKUP, ...PROSE], legalPage: true, re: /at any time,?\s+(and\s+)?without\s+(prior\s+|any\s+)?notice|sole\s+(and\s+absolute\s+)?discretion/i },
  { check: 'CTR-03', title: 'Liability or warranty excluded', kind: [...MARKUP, ...PROSE], legalPage: true, re: /\bas[- ]is\b|without\s+(any\s+)?warrant|warranties\s+of\s+any\s+kind|not\s+(be\s+)?(liable|responsible)\s+for\s+any/i },
  { check: 'CTR-07', title: 'Clause copied from US law', kind: [...MARKUP, ...PROSE], legalPage: true, re: /jury\s+trial|trial\s+by\s+jury|laws?\s+of\s+(the\s+)?(state\s+of\s+)?(delaware|california|new\s+york)|\bDMCA\b|class[-\s]action/i },

  // Accessibility
  { check: 'ACC-04', title: 'Focus outline removed', kind: [...STYLE, ...MARKUP], re: /outline\s*:\s*["']?(none|0)\b|\b(focus:)?outline-none\b/i },
  { check: 'ACC-03', title: 'Positive tabindex changes the natural order', kind: MARKUP, re: /tabindex\s*=\s*[{"']+\s*[1-9]/i },
  { check: 'ACC-08', title: 'Zoom is blocked', re: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?\b|maximumScale\s*:\s*1\b|userScalable\s*:\s*false/i },
];

// Words that show whether a feature or page exists. Tested on file paths and on file text.
const FEATURES = {
  payments: { label: 'Payments or selling', text: /\bstripe\b|paymongo|xendit|\bpaypal\b|gcash|paymaya|maya checkout|razorpay|braintree|dragonpay|woocommerce|add[-_ ]?to[-_ ]?cart/i, file: /checkout|payment|(^|\/)cart/i },
  signup: { label: 'Sign-up or accounts', text: /sign[-_ ]?up\b|create(d)?[-_ ]?account|createUser(WithEmailAndPassword)?\b|registerUser|\/register\b|INSERT INTO\s+[`"]?users\b/i, file: /sign-?up|register/i },
  email: { label: 'Sends email', text: /nodemailer|phpmailer|\bmail\s*\(\s*\$|sendgrid|\bresend\b|mailchimp|postmark|mailgun|brevo|sendMail\s*\(|Mail::|@aws-sdk\/client-ses/i },
  texts: { label: 'Sends text messages', text: /\btwilio\b|semaphore\.co|vonage|\bmessagebird\b|\bplivo\b|\bitexmo\b|movider|client-(sns|pinpoint)\b/i },
  push: { label: 'Sends push messages', text: /expo-notifications|firebase\/messaging|web-push|onesignal/i },
  uploads: { label: 'User content or uploads', text: /type=["']file["']|\bmulter\b|move_uploaded_file|\$_FILES|expo-image-picker|post_?comment|add_?comment|submit_?review/i },
  ai: { label: 'AI features', text: /\bopenai\b|@anthropic-ai\/|@google\/gen(erative-)?ai|@ai-sdk\/|api\.openai\.com/i },
  children: { label: 'May involve children', text: /\b(kids?|children|toddlers?|elementary|grade school|pupils?|kindergarten|learner_?reference|LRN)\b/i },
};

const PAGES = {
  'DOC-01': { label: 'Privacy policy', file: /privacy/i, text: /href=["'{`][^"'`]*privacy|to=["'{`][^"'`]*privacy/i },
  'DOC-02': { label: 'Terms of service', file: /(^|[\/_-])(terms|tos)([\/._-]|$)|terms-?(of|and)/i, text: /(href|to)=["'{`][^"'`]*\b(terms|tos)\b/i },
  'DOC-03': { label: 'Refund policy', file: /refund|returns?-?policy/i, text: /(href|to)=["'{`][^"'`]*(refund|returns)/i, onlyIf: 'payments' },
  'DOC-04': { label: 'Cookie policy', file: /cookie-?_?polic/i, text: /(href|to)=["'{`][^"'`]*cookie/i, onlyIf: 'trackers' },
  'DOC-05': { label: 'Cookie consent banner', file: /cookie-?_?(banner|consent|notice)|consent-?_?(banner|gate|manager)/i, text: /cookiebot|onetrust|cookieyes|\bklaro\b|vanilla-cookieconsent|react-cookie-consent|cookie[-_ ]?(consent|banner)|CookieConsent/i, onlyIf: 'trackers' },
  'AGE-01': { label: 'Age check', file: /age-?_?(gate|check|verif)/i, text: /age[-_ ]?(gate|check|verif|confirm)|\b(birth_?(date|year)|date_?of_?birth|dob)\b|\b(18|13|16) (years old|or older|or over)|is_?adult|over_?18/i, onlyIf: 'signup' },
  'DAT-04': { label: 'Account or data deletion', file: /delete-?_?(account|user|data)|data-?_?deletion/i, text: /delete[-_ ]?(my[-_ ]?)?(account|user|profile|data)|deleteUser|erase[-_ ]?data|DELETE FROM\s+[`"]?users\b/i, onlyIf: 'signup' },
  'MSG-02': { label: 'Unsubscribe option', file: /unsubscribe/i, text: /unsubscribe/i, onlyIf: 'email' },
  'MSG-05': { label: 'Something that handles a reply of STOP', file: /(sms|text)[-_]?(stop|opt-?_?out)|opt-?_?out[-_]?(sms|text)/i, text: /\b(body|text|message|msg|reply|keyword|content|command)\b.*["'`]stop["'`]|["'`]stop["'`]\s*,\s*["'`](stopall|unsubscribe|quit|cancel|end|revoke)\b|\bOptOutType\b|(sms|text)_?opt(ed)?_?out|opt(ed)?_?out_?(sms|text)|replies?\s+(with\s+)?stop\b/i, onlyIf: 'texts' },
  'PAY-04': { label: 'EU withdrawal function', file: /withdraw(al)?-?_?(form|contract|right|page)/i, text: /withdraw from (the |this )?contract|right of withdrawal/i, onlyIf: 'payments' },
};

// ---------------------------------------------------------------- Colour maths

function parseColour(value) {
  const v = value.trim().toLowerCase();
  if (v === 'white') return [255, 255, 255];
  if (v === 'black') return [0, 0, 0];
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(v)?.[1];
  if (hex) {
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex;
    return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
  }
  const rgb = /^rgb\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})\s*\)$/.exec(v);
  return rgb ? rgb.slice(1, 4).map(Number) : null; // Transparent and variable colours cannot be judged.
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((n) => {
    const c = n / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [one, two] = [parseColour(a), parseColour(b)];
  if (!one || !two) return null;
  const [light, dark] = [luminance(one), luminance(two)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Round down so that 4.499 is never shown as a passing 4.5.
const showRatio = (ratio) => `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`;

// ---------------------------------------------------------------- Tag reading

// Returns each opening tag, including JSX tags that contain ">" inside {...} or quotes.
function* openingTags(text, names) {
  const start = new RegExp(`<(${names})(?=[\\s/>])`, 'g');
  let match;
  while ((match = start.exec(text))) {
    let depth = 0;
    let quote = '';
    let end = -1;
    const limit = Math.min(text.length, match.index + 5000);
    for (let i = start.lastIndex; i < limit; i++) {
      const c = text[i];
      if (quote) {
        if (c === quote) quote = '';
      } else if (c === '"' || c === "'" || c === '`') quote = c;
      else if (c === '{') depth++;
      else if (c === '}') depth--;
      else if (c === '>' && depth <= 0 && text[i - 1] !== '?') { // "?>" closes PHP, not the tag
        end = i;
        break;
      }
    }
    if (end > 0) yield { name: match[1], tag: text.slice(match.index, end + 1), index: match.index };
  }
}

const has = (tag, attribute) => new RegExp(`[\\s:]${attribute}(\\s*=|[\\s/>])`, 'i').test(tag);
const valueOf = (tag, attribute) => new RegExp(`[\\s:]${attribute}\\s*=\\s*\\{?\\s*["'\`]([^"'\`]*)`, 'i').exec(tag)?.[1] ?? '';
const hasSpread = (tag) => /\{\s*\.\.\./.test(tag);

// Names that tell a screen reader user nothing.
const EMPTY_NAME = /^(button|btn|icon|image|link|click|click here|here|tap here)$/i;

const ICON = /Icon|Svg|^(Fa|Fi|Md|Io|Ai|Bi|Bs|Hi|Ri|Tb|Lu)[A-Z]|^(X|Trash2?|Menu|Search|Plus|Minus|Close|Pencil|Edit\d?|Chevron\w+|Arrow\w+|Heart|Star|Settings|Share\d?|Bell)$/;

// Text that a framework puts in at run time.
const FILLED_LATER = /\s(v-[\w-]*(text|html)|dangerouslySetInnerHTML|x-text|x-html|\[inner(Text|HTML)\])\s*=/;

// Returns the accessible name of a button or link, or null when it is built at run time.
function nameOf(text, name, tag, index) {
  if (hasSpread(tag)) return null;
  for (const attribute of ['aria-label', 'accessibilityLabel', 'aria-labelledby', 'title']) {
    if (!has(tag, attribute)) continue;
    const value = valueOf(tag, attribute).trim();
    return attribute === 'aria-labelledby' || !value || /[{$<]/.test(value) ? null : value;
  }
  if (tag.endsWith('/>') || FILLED_LATER.test(tag) || (/^[A-Z]/.test(name) && /\s:?(label|text|children)\s*=/.test(tag))) return null;
  const start = index + tag.length;
  const end = text.indexOf(`</${name}`, start);
  if (end < 0 || end - start > 3000) return null;
  const inside = text.slice(start, end).replace(/\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->/g, '');
  if (/<\?|<%|\{\{|\{%|\{!!/.test(inside) || FILLED_LATER.test(inside)) return null; // Template code may print a name.
  const children = [...openingTags(inside, '[A-Za-z][\\w.]*')];
  // A component such as <Trans /> may print text. Only icons are known to print none.
  if (children.some((child) => child.name === 'slot' || (/^[A-Z]/.test(child.name) && !ICON.test(child.name)))) return null;
  if (children.some((child) => /\s(alt|aria-label)\s*=\s*\{/.test(child.tag))) return null;
  const labels = children.map((child) => valueOf(child.tag, 'alt') || valueOf(child.tag, 'aria-label'));
  let bare = inside;
  for (const child of children) bare = bare.replace(child.tag, ' ');
  bare = bare.replace(/<\/[^>]*>|<>/g, ' ');
  if (/\{/.test(bare)) return null;
  return [bare, ...labels].join(' ').replace(/&\w+;|&#\w+;|[×✕✖☰…•›‹»«+]/g, ' ').replace(/\s+/g, ' ').trim();
}

function insideSentence(text, index) {
  const end = text.indexOf('</a>', index);
  const isWord = (part) => /[\p{L}\p{N}]/u.test(part);
  return isWord(text.slice(text.lastIndexOf('>', index) + 1, index)) || (end > 0 && isWord(text.slice(end + 4).split('<', 1)[0]));
}

function tagLeads(text) {
  const found = [];
  const add = (check, title, index) => found.push({ check, title, index });

  for (const { tag, index } of openingTags(text, 'img|Image')) {
    if (!has(tag, 'alt') && !has(tag, 'accessibilityLabel') && !has(tag, 'aria-label') && !hasSpread(tag)) {
      add('ACC-01', 'Image without alt text', index);
    }
  }
  for (const { tag, index } of openingTags(text, 'div|span|li|td')) {
    if (/\s(onClick|onclick|@click|on:click|v-on:click)\s*=/.test(tag) && !(has(tag, 'role') && has(tag, 'tabindex'))) {
      add('ACC-03', 'Clickable element that a keyboard cannot reach', index);
    }
  }
  for (const { name, tag, index } of openingTags(text, 'button|Button|IconButton|a')) {
    if (name === 'a' && !has(tag, 'href')) continue;
    const label = nameOf(text, name, tag, index);
    if (label === '') add('ACC-10', 'Button or link without a name', index);
    // "Click <a>here</a> to see the list" is allowed, because the sentence explains the link (WCAG 2.4.4).
    else if (label && EMPTY_NAME.test(label) && !(name === 'a' && insideSentence(text, index))) add('ACC-10', 'Button or link whose name says nothing', index);
  }
  for (const { tag, index } of openingTags(text, 'html')) {
    if (!has(tag, 'lang') && !hasSpread(tag)) add('ACC-06', 'Page language is not set', index);
  }
  for (const { tag, index } of openingTags(text, 'input|Input|Checkbox')) {
    const checkbox = /checkbox/i.test(tag);
    if (checkbox && /\s(checked|defaultChecked)(\s*=\s*(\{\s*true\s*\}|["'](checked|true)?["'])|[\s/>])/.test(tag)) {
      add('CON-03', 'Pre-ticked checkbox', index);
    }
    const id = valueOf(tag, 'id');
    const hidden = /type\s*=\s*\{?["'](hidden|submit|button|image|reset)/i.test(tag);
    if (!hidden && tag.startsWith('<input') && !hasSpread(tag) && !has(tag, 'aria-label') && !has(tag, 'aria-labelledby') && !has(tag, 'title')) {
      const labelled = id && new RegExp(`(for|htmlFor)\\s*=\\s*\\{?["'\`]${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'\`]`).test(text);
      const before = text.slice(0, index);
      const wrapped = before.lastIndexOf('<label') > before.lastIndexOf('</label');
      if (!labelled && !wrapped) add('ACC-05', 'Form field without a label', index);
    }
  }
  for (const { tag, index } of openingTags(text, 'video|audio')) {
    if (has(tag, 'autoplay') && !has(tag, 'muted')) add('ACC-07', 'Media plays sound by itself', index);
  }
  for (const { name, tag, index } of openingTags(text, 'script|link|iframe|img|source|video|audio|embed|Script|Image')) {
    const url = valueOf(tag, name === 'link' ? 'href' : 'src');
    const host = /^(?:https?:)?\/\/([^/:?#]+)/i.exec(url)?.[1]?.toLowerCase();
    if (!host || /^(localhost|127\.|\[)/.test(host)) continue;
    if (name === 'link' && /rel\s*=\s*["'](canonical|alternate|author|license|me|next|prev)/i.test(tag)) continue;
    add('TRK-01', `Loads from another server: ${host}`, index);
  }
  return found;
}

function styleLeads(text) {
  const found = [];
  for (const m of text.matchAll(/(@import\s+(?:url\()?|url\()\s*["']?((?:https?:)?\/\/([^/"')\s]+))/gi)) {
    found.push({ check: 'TRK-01', title: `Loads from another server: ${m[3].toLowerCase()}`, index: m.index });
  }
  for (const block of text.matchAll(/\{([^{}]*)\}/g)) {
    const colour = /(?:^|[;\s])color\s*:\s*([^;!}]+)/i.exec(block[1])?.[1];
    const back = /(?:^|[;\s])background(?:-color)?\s*:\s*([^;!}]+)/i.exec(block[1])?.[1];
    const ratio = colour && back ? contrast(colour, back) : null;
    if (ratio !== null && ratio < 4.5) {
      found.push({ check: 'ACC-02', title: 'Low contrast text', note: `${showRatio(ratio)} in `, index: block.index });
    }
  }
  return found;
}

// ---------------------------------------------------------------- Scan

// An installed copy of this skill holds example code and must not count as part of the project.
function isThisSkill(dir) {
  const file = path.join(dir, 'SKILL.md');
  return fs.existsSync(file) && /^name:\s*ph-legal-compliance\s*$/m.test(fs.readFileSync(file, 'utf8'));
}

function listFiles(root) {
  const files = [];
  const skipped = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name) && !isThisSkill(full)) walk(full);
      } else if (entry.isFile()) {
        const ext = entry.name.startsWith('.env') ? 'env' : path.extname(entry.name).slice(1).toLowerCase();
        if (!EXTENSIONS.has(ext) || LOCKFILES.test(entry.name)) continue;
        const rel = path.relative(root, full).split(path.sep).join('/');
        if (PROSE.includes(ext) && !LEGAL_PAGE.test(rel)) continue;
        if (/\.min\.(js|css)$/.test(entry.name) || fs.statSync(full).size > MAX_BYTES) skipped.push(rel);
        else files.push({ full, rel, ext });
      }
    }
  };
  walk(root);
  return { files, skipped };
}

function hideSecrets(line) {
  return line
    .replace(/(["'`])[^"'`]{8,}\1/g, '"[hidden]"')
    .replace(/[A-Za-z0-9_\-+/=]{16,}/g, '[hidden]');
}

const shorten = (line) => (line.length > 140 ? `${line.slice(0, 137)}...` : line);

export function scan(root) {
  const { files, skipped } = listFiles(root);
  const leads = [];
  const features = {};
  const pages = {};

  for (const { full, rel, ext } of files) {
    const text = fs.readFileSync(full, 'utf8');
    if (text.includes('\u0000')) continue;
    const lines = text.split(/\r?\n/);
    const firstLead = leads.length;
    const starts = [];
    for (let at = 0, i = 0; i < lines.length; i++) {
      starts.push(at);
      at = text.indexOf('\n', at) + 1;
    }
    const lineAt = (index) => {
      let low = 0;
      let high = starts.length - 1;
      while (low < high) {
        const mid = (low + high + 1) >> 1;
        if (starts[mid] <= index) low = mid;
        else high = mid - 1;
      }
      return low;
    };
    const secretLines = new Set();
    const isTest = TESTS.test(rel);
    const isTranslation = TRANSLATIONS.test(rel);
    const push = (check, title, line, note = '') => leads.push({ check, title, file: rel, line: line + 1, text: note + lines[line].trim() });

    for (const rule of RULES) {
      if (rule.kind && !rule.kind.includes(ext)) continue;
      if (isTest && !rule.inTests) continue;
      if (rule.legalPage && !LEGAL_PAGE.test(rel)) continue;
      if (isTranslation && !/^(CON|PAY)/.test(rule.check)) continue;
      lines.forEach((line, i) => {
        if (line.length > 5000) return;
        // Plain text such as log('New user') is fine. log(user) is not.
        const text = rule.ignoreStrings ? line.replace(/'[^']*'|"[^"$]*"/g, "''") : line;
        if (!rule.re.test(text)) return;
        if (rule.secret) secretLines.add(i);
        push(rule.check, rule.title, i);
      });
    }
    if (ext === 'env' && !/\.(example|sample|template)$/.test(rel)) {
      leads.push({ check: 'SEC-01', title: 'Environment file: make sure Git ignores it', file: rel, line: 1, text: '' });
      lines.forEach((_, i) => secretLines.add(i));
    }
    const quiet = isTest || isTranslation;
    const extra = [];
    if (!quiet && MARKUP.includes(ext)) extra.push(...tagLeads(text));
    if (!quiet && (STYLE.includes(ext) || ['html', 'htm', 'php', 'vue', 'svelte', 'astro'].includes(ext))) extra.push(...styleLeads(text));
    for (const lead of extra) push(lead.check, lead.title, lineAt(lead.index), lead.note);
    if (ext === 'env') for (const lead of leads.slice(firstLead)) lead.text = lead.text.replace(/=.*/, '=[hidden]');
    for (const lead of leads.slice(firstLead)) lead.text = shorten(secretLines.has(lead.line - 1) ? hideSecrets(lead.text) : lead.text);

    const isCode = CODE.includes(ext) || DATA.includes(ext) || PROSE.includes(ext) || /(^|\/)(package|composer|app)\.json$|pubspec\.yaml$/.test(rel);
    if (isCode && !quiet) {
      for (const [key, feature] of Object.entries(FEATURES)) {
        if (features[key]) continue;
        const i = lines.findIndex((line) => line.length < 5000 && feature.text.test(line));
        if (i >= 0) features[key] = `${rel}:${i + 1}`;
        else if (feature.file?.test(rel)) features[key] = rel;
      }
      for (const [key, page] of Object.entries(PAGES)) {
        if (pages[key]) continue;
        if (page.file.test(rel)) pages[key] = rel;
        else {
          const i = lines.findIndex((line) => line.length < 5000 && page.text.test(line));
          if (i >= 0) pages[key] = `${rel}:${i + 1}`;
        }
      }
    }
  }

  // The same spot can match a general and a specific rule. Keep the specific one.
  const specific = new Set(leads.filter((l) => l.check !== 'TRK-01').map((l) => `${l.file}:${l.line}:${l.check.slice(0, 3)}`));
  const seen = new Set();
  const kept = leads.filter((l) => {
    if (l.title.startsWith('Loads from another server') && specific.has(`${l.file}:${l.line}:TRK`)) return false;
    const key = `${l.check}|${l.title}|${l.file}|${l.line}`;
    return !seen.has(key) && seen.add(key);
  });
  const trackers = kept.some((l) => l.check === 'TRK-03' || l.check === 'TRK-09' || l.title === 'Session recording tool');

  const missing = Object.entries(PAGES)
    .filter(([key, page]) => !pages[key] && (!page.onlyIf || (page.onlyIf === 'trackers' ? trackers : features[page.onlyIf])))
    .map(([check, page]) => ({ check, label: page.label }));

  return {
    root: path.resolve(root),
    filesRead: files.length,
    skipped,
    profile: Object.entries(FEATURES).map(([key, f]) => ({ feature: f.label, evidence: features[key] ?? null })),
    present: Object.entries(pages).filter(([check]) => check !== 'MSG-05' || features.texts).map(([check, where]) => ({ check, label: PAGES[check].label, where })),
    missing,
    leads: kept.sort((a, b) => a.check.localeCompare(b.check) || a.title.localeCompare(b.title) || a.file.localeCompare(b.file) || a.line - b.line),
  };
}

// ---------------------------------------------------------------- Output

function toMarkdown(result, showAll) {
  const out = [];
  const code = (s) => `\`${s.replaceAll('`', "'")}\``;
  out.push('# Scan leads', '', `Read ${result.filesRead} files in ${code(result.root)}.`, '');
  out.push('**These are leads, not findings.** Open each one and confirm it before it goes in the report.', '');
  out.push('**Do not open SEC-01 leads.** Values are hidden on purpose. Judge them by name and location, and ask the developer.', '');

  out.push('## Project profile', '', '| Feature | First sign of it |', '| --- | --- |');
  for (const p of result.profile) out.push(`| ${p.feature} | ${p.evidence ? code(p.evidence) : 'Not seen'} |`);

  out.push('', '## Possibly missing', '');
  if (!result.missing.length) out.push('Nothing. Still open each page and check what it says.');
  for (const m of result.missing) out.push(`- **${m.check}** ${m.label}`);
  if (result.present.length) {
    out.push('', '## Found, contents not judged', '');
    for (const p of result.present) out.push(`- **${p.check}** ${p.label}: ${code(p.where)}`);
  }

  out.push('', `## Leads (${result.leads.length})`);
  const groups = new Map();
  for (const lead of result.leads) {
    const key = `${lead.check}: ${lead.title}`;
    groups.set(key, [...(groups.get(key) ?? []), lead]);
  }
  for (const [key, list] of groups) {
    out.push('', `### ${key} (${list.length})`, '');
    const shown = showAll ? list : list.slice(0, LIST_LIMIT);
    for (const l of shown) out.push(`- ${code(`${l.file}:${l.line}`)}${l.text ? ` ${code(l.text)}` : ''}`);
    if (shown.length < list.length) out.push(`- ...and ${list.length - shown.length} more. Use --all to list them.`);
  }
  if (result.skipped.length) {
    out.push('', '## Not read', '', 'Minified or larger than 1 MB. Check by hand if they may contain trackers.', '');
    for (const file of result.skipped) out.push(`- ${code(file)}`);
  }
  return `${out.join('\n')}\n`;
}

function main(args) {
  if (args[0] === '--contrast') {
    const ratio = contrast(args[1] ?? '', args[2] ?? '');
    if (ratio === null) {
      console.error('Give two solid colours, for example: --contrast "#767676" "#ffffff"');
      return 2;
    }
    const mark = (limit) => (ratio >= limit ? 'pass' : 'FAIL');
    console.log(`${showRatio(ratio)}  text ${mark(4.5)} (4.5)  large text and controls ${mark(3)} (3.0)`);
    return 0;
  }
  const unknown = args.filter((a) => a.startsWith('--') && !['--json', '--all'].includes(a));
  if (unknown.length) {
    console.error(`Unknown option: ${unknown.join(', ')}`);
    return 2;
  }
  const root = args.find((a) => !a.startsWith('--')) ?? '.';
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    console.error(`Not a folder: ${root}`);
    return 2;
  }
  const result = scan(root);
  process.stdout.write(args.includes('--json') ? `${JSON.stringify(result, null, 2)}\n` : toMarkdown(result, args.includes('--all')));
  return 0;
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(import.meta.url))) {
  process.exitCode = main(process.argv.slice(2));
}
