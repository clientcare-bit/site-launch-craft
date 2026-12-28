---
name: site-launch-craft
description: Map a code repo fast, add high-craft UI transitions, and run a 20-point legal and accessibility check before a website or landing page goes live. Use when exploring an unfamiliar GitHub repo, polishing a page's motion and micro-interactions, or preparing any site, funnel or GHL page for launch.
---

# Site Launch Craft

Three tools for building and shipping web pages, each in its own reference file. Pick the mode that matches the request; run more than one when the request spans them.

| Mode | Use when | Reference |
|---|---|---|
| Repo X-ray | You need to understand a GitHub repo quickly, or hand a whole codebase to an AI | [references/repo-xray.md](references/repo-xray.md) |
| Craft pass | A page works but feels flat; add motion and feedback that AI tools skip by default | [references/craft-transitions.md](references/craft-transitions.md) |
| Launch check | A site, landing page, funnel or form is about to go live | [references/launch-checklist.md](references/launch-checklist.md) |

Read only the reference for the mode you are running. Sources and credits are in [references/sources.md](references/sources.md).

## Standing rules

- **Privacy first.** Never send a private or client repo, credentials, customer data or tokens to a third-party site (GitDiagram, Gitingest or any other). For private code, read it locally instead. See the repo X-ray reference.
- **Not legal advice.** The launch check finds gaps and drafts fixes. Say so in every report, and flag items that need a lawyer or the business owner to decide.
- **Motion must respect the user.** Every transition honors `prefers-reduced-motion`, keeps focus and keyboard use intact, and never blocks input. Keep a no-JavaScript fallback that still works.
- **Scope edits.** On GHL or other shared pages, scope CSS and JS to the block or page you were asked to change. Add no external library, font or script without approval.
- **Approvals still apply.** This skill does not authorize publishing, saving to a live builder, posting or changing production systems. Follow the project's approval, synthetic-testing and logging rules.
- **Evidence over claims.** Report only checks you actually ran. Label proposed fixes as proposed.

## Mode 1: Repo X-ray

1. Confirm the repo is public. If it is private, a client repo, or you are unsure, do not use the web tools; read the local checkout instead.
2. For a public repo `https://github.com/<owner>/<repo>`:
   - Diagram: change `github.com` to `gitdiagram.com` for an interactive architecture map.
   - Digest: change `github.com` to `gitingest.com` for the whole repo as one text file sized for an AI prompt.
3. Use the diagram to choose where to look, and the digest to answer questions across files. Then confirm anything important in the real source before you rely on it.
4. Report what the repo does, its main parts and how they connect, entry points, risks, and what you did not check.

## Mode 2: Craft pass

1. Read the page and list its key moments: first view, main action, success, error, loading, hover and empty states.
2. Pick only the transitions from the reference that serve those moments. Three to six well-placed ones beat twenty. Never animate just to decorate.
3. Build each with the reference's timing and easing defaults, CSS first and JavaScript only when CSS cannot do it.
4. Test at 320 px, 375 px, tablet and desktop, with reduced motion on and off, by keyboard and by touch where it applies. Check that nothing shifts the layout or delays the main action.
5. Report each transition added, where, why, and how it degrades.

## Mode 3: Launch check

1. Identify the site, its audience and location, what it collects (forms, calls, chat, bookings, payments), and every third-party script or embed.
2. Walk all 20 items in the reference. Mark each Pass, Fix, Needs owner/lawyer, or Not applicable, with the evidence you saw: URL, element, screenshot or measured value.
3. Draft fixes for each Fix item: policy text outlines, consent wording, alt text, contrast values or code changes. Keep drafts local until approved.
4. Save the report using [assets/launch-report-template.md](assets/launch-report-template.md). End with the top risks first and the open questions for the owner.

## Output

Lead with the answer: what you found, and what changed or should change. Keep reports short, specific to verified details, and free of filler.
