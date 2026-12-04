---
name: framer-blog-autopublish
description: Write blog articles and publish them on a schedule to a Framer CMS blog. Use for "draft the next articles", "publish the next article", "what's in the blog queue", or setting up recurring blog publishing on a Framer site. Works with the scripts in scripts/blog (discover, push-article, publish-next, queue) and the backlog file.
---

# Framer blog autopublish

Two recurring jobs keep a Framer blog fresh:
- **Draft run** (weekly): write the next articles from the backlog and push them to Framer as drafts with planned dates. Staging only.
- **Publish run** (each publish day): take the earliest draft that is not on hold live, one per run.

Read `HANDOVER.md` once before the first run. It explains setup, writing rules and the Framer pitfalls.

## Before anything
1. `blog.config.json` must exist in the scripts folder. If it doesn't, run `node discover.mjs` and fill it in from `templates/blog.config.example.json`, using IDs, not names.
2. `FRAMER_PROJECT_URL` and `FRAMER_API_KEY` must be set in the environment. Never ask for the key in chat.
3. Run Node with `NODE_USE_ENV_PROXY=1` in cloud sessions.

## Mode: draft (default for "write the next articles")
1. Read the backlog (`content/blog/backlog.md`). Take the next N topics with status `next`; N comes from the cadence in the backlog header.
2. For each topic, write the article as `content/blog/articles/<slug>.json` (format: `templates/article.example.json`), following the writing rules in HANDOVER.md section 4. Set `date` to the next free publish day.
3. Pick a cover image per HANDOVER.md section 5 and save it in `content/blog/images/`.
4. Check: `node push-article.mjs <slugs> --dry`. Then run it for real. Items are created as drafts and staging is published.
5. Set the backlog rows to `draft <planned date>`, commit, push, and report the titles and planned dates.

## Mode: publish (default for "publish the next article")
1. `node publish-next.mjs --dry` shows what would go live. Then run `node publish-next.mjs`.
2. It un-drafts one article, dates it today, publishes to production and checks the URL.
3. If it prints `QUEUE EMPTY`, say so in one line and stop.
4. Set the backlog row to `live <date>`, commit, push, and report the live URL. Remind the user to request indexing in Search Console.

## Mode: status
`node queue.mjs` lists drafts in publish order (holds marked) and the latest live posts.

## Never
- Publish more than one article per publish run, or un-draft anything else.
- Edit a live article through the draft pipeline (push-article refuses).
- Put prices, health or medical claims, or invented facts, quotes or statistics in an article.
- Use bold in body copy, or stock photos of logos and screenshots as covers.
- Work around a refused production publish: report it.
