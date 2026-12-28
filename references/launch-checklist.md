# Launch check: 20 things to verify before a site goes live

A starting checklist for any website, landing page, funnel or form, especially one built quickly with AI. **Not legal advice.** It finds gaps and drafts fixes; the business owner or a lawyer makes the final call on legal items.

For each item record: **Pass**, **Fix**, **Needs owner/lawyer**, or **N/A**, with the evidence you saw.

## Legal pages and consent

| # | Item | What to check | Notes for our pages |
|---|---|---|---|
| 1 | Privacy policy | A privacy policy is linked in the footer and near every form. It names what is collected, why, who it is shared with (CRM, ads, analytics, AI tools), how long it is kept, and how to ask for deletion. | Name the actual tools: GHL, Google, Meta and any AI agents. Draft only; the owner approves. |
| 2 | Terms of service | Terms are linked in the footer and cover use of the site, quotes or estimates not being binding offers, limits of liability and governing law. | Have the owner or a lawyer confirm the governing state and dispute terms. |
| 3 | Cookie policy | Every cookie and tracker is listed (analytics, ad pixels, chat, calendar and video embeds) with its purpose. | Inventory with the browser's storage panel and network log, not from memory. |
| 4 | Cookie banner | A banner is shown where the audience requires one (for example visitors from the EU or UK, or where state law calls for opt-in or opt-out). Rejecting is as easy as accepting, and trackers wait for consent where required. | Many US-only sites use an opt-out model instead. Record which model applies and why. |
| 5 | Refund policy | If the site sells, takes deposits or books paid services, refund and cancellation terms are stated before payment. | Mark N/A if nothing is sold online. |
| 6 | Form consent | Each form says what happens next and gets consent for every channel used. For SMS, use an unchecked opt-in box with the brand name, message purpose, frequency, "Msg and data rates may apply", how to opt out (Reply STOP) and help (HELP), plus links to the privacy policy and terms. | Carrier A2P 10DLC reviews and the TCPA make this critical for GHL SMS follow-up. Consent should not be a condition of service. |
| 7 | Only the data you need | Forms ask only for fields actually used. No sensitive data (SSN, full date of birth, card numbers) in plain forms. | Fewer fields also raise conversion. |
| 8 | Analytics opt-out | Visitors can opt out of non-essential analytics and ad tracking, and the policy explains how. Check whether the site honors Global Privacy Control where state laws expect it. | Check GA, Meta Pixel and GHL tracking scripts. |
| 9 | Third-party embeds | Every embed is listed and reviewed: calendars, maps, video, chat, reviews widgets. Each loads only what it needs and is covered in the privacy and cookie policies. | Prefer privacy-enhanced modes (for example youtube-nocookie) and lazy loading. |

## Accessibility

| # | Item | What to check | How to verify |
|---|---|---|---|
| 10 | Accessibility | The page meets WCAG 2.1 or 2.2 level AA as the practical target: page language set, headings in order, landmarks, form labels, errors announced. | Run an automated checker, then test by hand; automated tools catch only part of it. |
| 11 | Alt text | Every meaningful image has alt text that says what it shows or does. Decorative images use `alt=""`. Logos say the business name. | List every `<img>` and background image that carries meaning. |
| 12 | Color contrast | Normal text at least 4.5:1, large text and UI parts (buttons, input borders, focus rings) at least 3:1, including text over photos. | Measure the actual colors; check hover, focus and disabled states. |
| 13 | Keyboard navigation | Every link, button, form field, menu, popup and calendar works with Tab, Shift+Tab, Enter, Space and Esc. The focus ring is always visible, the order is logical and nothing traps focus. | Unplug the mouse and complete the main task. |
| 14 | Clear button labels | Buttons say what they do ("Book my inspection", not "Submit"). Icon-only buttons have an accessible name (`aria-label`). Links make sense out of context. | Read the page with a screen reader or the accessibility tree. |

## Honesty and business details

| # | Item | What to check | Notes |
|---|---|---|---|
| 15 | No fake reviews | Every review and testimonial is real, attributable and not paid-for without disclosure. No AI-written or invented reviews. Star ratings link to or cite their source. | The FTC's rule on fake reviews and testimonials prohibits fake or misleading reviews. |
| 16 | No claims you can't prove | Every "best", "#1", "fastest", "lifetime warranty", savings figure, statistic and guarantee has evidence on file and states its terms. | Roofing pages: warranty terms, insurance claim promises and "free" offers need clear conditions. |
| 17 | Business details | The legal business name (and DBA), physical address, phone, email and any required license or registration numbers are shown and consistent everywhere, including Google Business Profile. | Example of a DBA line: "Brand, a DBA of Legal Name LLC." |
| 18 | Image licenses | Every photo, icon, font, video and music track is owned, licensed or properly credited. No images taken from search results. | Keep a simple asset log: file, source, license, date. |
| 19 | Local laws | Check laws for the business's state and the visitors' locations, such as state privacy laws (for example Texas's TDPSA or California's CCPA), industry rules (contractor licensing, financing disclosures) and accessibility law. | Flag for the owner or a lawyer; do not decide alone. |
| 20 | Any other legal risk | Finally ask an open question: "What else on this site could create legal risk for this business?" Review chat bots and AI agents (disclosure, what they promise), recordings (call-recording consent), sweepstakes and referral payouts. | Put anything uncertain under Needs owner/lawyer. |

## Prompt to run this with Claude

Use when reviewing a page you can open or whose code you have:

```
Review this site before launch using the site-launch-craft launch check (20 items).
Site: <URL or files>. Business: <legal name, DBA, state>. Audience: <who and where>.
It collects: <forms, calls, chat, bookings, payments>. Third-party tools: <list>.
For each item give Pass / Fix / Needs owner or lawyer / N/A with the evidence you saw.
Draft the fixes for every Fix item. This is not legal advice; flag anything that needs a lawyer.
```

## Report

Use [../assets/launch-report-template.md](../assets/launch-report-template.md).
