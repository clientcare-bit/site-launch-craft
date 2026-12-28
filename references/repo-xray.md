# Repo X-ray

Understand an unfamiliar GitHub repo in minutes by swapping one word in its URL.

| Change | URL pattern | What you get |
|---|---|---|
| `hub` to `diagram` | `https://gitdiagram.com/<owner>/<repo>` | An interactive architecture diagram of the project, with parts linked to their files |
| `hub` to `ingest` | `https://gitingest.com/<owner>/<repo>` | The repo's file tree and contents flattened into one text digest, ready to paste into ChatGPT or Claude |

Example: `https://github.com/acme/widget` becomes `https://gitdiagram.com/acme/widget` or `https://gitingest.com/acme/widget`.

Both are free third-party web services. Check their current behavior and limits on the site before relying on them; features change.

## When to use which

- **Diagram first** for orientation: what are the main parts, how do they talk, where does a request flow? Good before a code review, a repository-scout deep dive, or explaining a project to someone non-technical.
- **Digest** when you need answers that span many files, such as "where is auth handled?" or "list every env var". Paste it into a model with a specific question.
- **Neither** when the repo is private or sensitive. Read the local checkout directly.

## Privacy and safety rules

- Use these services only for **public** repos. Pasting a private repo, a client's code, or an access token into a third-party site exposes it outside the business.
- For private repos, read the local clone with the tools you already have. A local digest tool may also work, but installing one needs approval first.
- Never paste a digest containing secrets, `.env` values, customer data or credentials into any AI chat. Check large digests for these before sharing.
- A digest of a big repo can exceed a model's context. Narrow it with the service's include and exclude filters (for example only `src/` and the README), or ask about one area at a time.

## Reading the results well

1. Treat the diagram as a map, not the truth: it is generated, so confirm key links in the real files.
2. From the digest, note entry points (main, server, CLI, routes), configuration and env vars, external services called, tests, and build and deploy files.
3. Write down what you did not check.

## Report shape

- What the repo does, in two sentences.
- Main parts and how they connect (5 to 8 bullets, or the diagram link).
- Entry points and how to run it.
- External services, credentials needed, and data it touches.
- Risks: license, maintenance, security, fit with our stack.
- Unknowns and what to verify next.
