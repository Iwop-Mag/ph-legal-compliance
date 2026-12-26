# Example 3: a site with nothing to stop it

A static page with two form fields, no trackers and no outside files. The code is in [`tests/fixtures/clean-site`](../tests/fixtures/clean-site). It is here to show that the skill does not invent problems, and does not ask for a cookie banner where nothing needs consent.

> **Asked:** "Is this ready to deploy? Check the legal side."

---

# Legal Issues: Notes

**✅ Nothing found that stops a release.** The site keeps its promises: the Privacy Policy says "no cookies, trackers or accounts", and the code has none.

| | |
| --- | --- |
| Checked on | 26 December 2026 |
| Role | Owner of the site |
| Countries | Philippines |

## Says and does

| The site says | The code does |
| --- | --- |
| "What you type is not sent to us" | The two fields have no name, and no script reads them |
| "We use no cookies" | Nothing is stored on the device |
| "Nobody else receives them" | No file, font or image comes from another server |

## Checked and fine

- **No cookie banner and no Cookie Policy are needed.** Nothing is stored and nothing is loaded from elsewhere.
- The Privacy Policy names the operator, the data, the reason, the period, the host and the reader's rights.
- The terms are short, name Philippine law and take nothing away from consumers.
- Images are credited to the site owner. The photo is described, and the divider has an empty `alt` as it should.
- Text contrast is 17.40:1. Focus is visible. Both fields have labels.

## Questions

1. Does the host really delete its logs after 14 days, as the policy promises?

## Not checked

- The live site, its security headers and any script that the host adds.
- `desk.jpg` and `line.svg`, which the page uses but the sample does not contain.

*This is a developer checklist and not legal advice. Have a qualified lawyer review important matters.*
