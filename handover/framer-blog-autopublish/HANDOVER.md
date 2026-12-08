# Handover: automated blog publishing on a Framer site

Written 4 Dec 2026 from the Meditron project, where this has run since October 2026: a weekly draft run plus a publish run three times a week. It's packaged here for Resonate (joinresonate.co), and works for any Framer site with a CMS blog. It contains no Meditron IDs or keys.

Read this once. Then use `skill/SKILL.md` for day-to-day runs.

---

## 1. How it works

```
backlog.md ──(draft run, weekly)──► articles/<slug>.json ──push-article.mjs──► Framer CMS (draft, planned date) ──► staging
                                                                                     │
                     (publish run, each publish day) publish-next.mjs ◄──────────────┘
                     earliest draft not on hold → date = today → un-draft → production → URL check
```

- **Backlog** (`content/blog/backlog.md`): an ordered list of topics, each with its target searches and a status (next / draft <date> / live <date>). It also has a **Holds** section: a line `slug HOLD reason` stops that article from going live.
- **Draft run:** writes the next articles, pushes them to Framer as drafts dated to the coming publish days, and publishes staging only.
- **Publish run:** takes one draft live per run, then checks the live URL returns 200.
- **Why it's split:** a batch of drafts gives someone days to read and comment, and to add a HOLD, before anything goes live. The live list also gets fresh dates spread across the week.
- **The quality gate is the draft run itself.** If nobody proofreads (Meditron's choice), the writing rules in section 4 are the only safeguard, so the draft run re-reads each article once as a sceptical reader before pushing.

---

## 2. Setup on the Resonate site (first session)

1. **Credentials.** In Framer: Site Settings → API keys (create one). Put `FRAMER_API_KEY` and `FRAMER_PROJECT_URL` (the editor URL) in the session's environment variables, or in a gitignored `.env`. Never paste the key in chat.
   - In a cloud session, also allow the network host `api.framer.com`, and run Node with `NODE_USE_ENV_PROXY=1`.
2. **Install:** copy `scripts/` to `scripts/blog/` in the repo, then run `cd scripts/blog && npm install`.
3. **Discover:** `node discover.mjs`. Note:
   - the blog collection's ID
   - the field IDs for title, body (formattedText), published date, excerpt, cover image and author
   - the locales, and the CMS detail page path (e.g. `/blog/:slug` → `blogPath` = `/blog`)
4. **Configure:** copy `templates/blog.config.example.json` to `scripts/blog/blog.config.json` and fill it in. Use IDs only: names change, IDs don't. If the blog has an author collection, map each author name to that item's ID.
5. **Backlog:** copy `templates/backlog.md` to `content/blog/backlog.md`. Fill in the cadence and the first 10–15 topics (see section 6).
6. **Test without risk:**
   - `node push-article.mjs <slug> --dry` with one article.
   - Run it for real, which creates a draft and publishes staging.
   - Check the draft in the Framer editor.
   - `node publish-next.mjs --staging-only` once, and check the page on staging.
7. **Production permission.** `publish-next.mjs` calls `deploy_to_production`. If the API key or session isn't allowed to deploy, it fails: stop and ask the owner. Some teams prefer the publish run to stop at staging and have a person press Publish. In that case, run with `--staging-only` and say so in the routine prompt.
8. **Create the two scheduled tasks** (section 7).

**First-run questions to ask Jonny** before writing anything:
1. Cadence: how many articles a week, and which days and time (Lisbon time?)
2. Languages: English only, or also Portuguese or others? Translations go through `locales` in the config.
3. Approval: publish automatically on schedule, or wait for an OK? If an OK, the publish run skips drafts that don't carry an approval mark.
4. Topics: where do keywords come from? A keyword tool (DataForSEO / Semrush), Search Console queries, or a list from Jonny.
5. Author: one byline (who?) or rotating names? Each name needs an author item in the CMS.
6. Images: Jonny's own photos (where?), stock (Unsplash via Framer's image search), or illustrated tiles?

---

## 3. The files

| File | What it does |
|---|---|
| `scripts/lib.mjs` | Connects to Framer from env vars, loads the config, reads holds, publishes staging (refuses if the target is production) |
| `scripts/discover.mjs` | Prints collections with field IDs and types, locales, CMS page paths and publish state |
| `scripts/push-article.mjs` | Article JSON → CMS draft with its planned date. Uploads the cover, fills translations if configured, removes bold, reads back, publishes staging. `--dry` prints the payload without connecting. Refuses to touch a live article |
| `scripts/publish-next.mjs` | Earliest draft not on hold → date today → un-draft → staging → production → checks the URL. `--dry`, `--staging-only` |
| `scripts/queue.mjs` | Drafts in publish order (holds marked) and the latest live posts |
| `templates/blog.config.example.json` | Config template |
| `templates/article.example.json` | Article format |
| `templates/backlog.md` | Backlog and holds template |
| `skill/SKILL.md` | Claude Code skill; put it in `.claude/skills/framer-blog-autopublish/` |

---

## 4. Writing rules (what made the Meditron articles work)

**Structure of every article**
- Title phrased the way people search, often a question. Keep it under 60 characters, or set a separate `metaTitle` that is.
- First paragraph: answer the question in 2–3 sentences. AI assistants and Google quote this part.
- H2 headings written as the questions readers ask. Short paragraphs; a table where a comparison helps.
- A "Frequently asked questions" section with 4–6 real questions as H3s, each answered in 2–4 sentences.
- An excerpt of about 150 characters for the card and meta description.
- A byline with a real person's name and role. Add "last updated <month year>" at the end.
- 2–4 internal links to other articles and to the main product or offer pages. Use absolute URLs for other languages (section 8).
- One clear next step at the end, e.g. join, book or read the related guide.

**Style**
- Plain, short sentences, written like a person.
  - No AI tells: no "it's not X, it's Y", no "no X, no Y, no Z" lists, no "in today's fast-paced world".
- No bold in body copy. Lines that read in one breath.
- Facts only from the company's own site and material, or from sources named at the end.
  - No invented statistics, quotes, testimonials or member stories.
  - For Resonate: no health or therapy claims about wellbeing or loneliness. Describe what happens at an event; don't promise outcomes.
- Before pushing, re-read each piece once as a sceptical reader from the target audience, and fix anything that sounds like marketing.

**Format:** `content/blog/articles/<slug>.json`, as in `templates/article.example.json`. The body is HTML (`<p>`, `<h2>`, `<h3>`, `<ul>`, `<a>`). The slug is lowercase with hyphens and never changes once live.

---

## 5. Cover images

- **In-context photos** that fit the article: people, places, the actual event format. Never a logo, a screenshot or a product cut-out on white.
- **No repeats:** don't reuse a photo on neighbouring articles.
- **Large enough:** at least 2000px wide.
  - Framer's own image search returns high-res Unsplash photos: `framer.agent.queryImages({ source: "unsplash", query, count: 6, orientation: "landscape", width: 2400 })`.
  - Download the chosen one and save it in `content/blog/images/`. `push-article.mjs` uploads it.
- **Match the audience:** pick images that show the real format, e.g. a small dinner of about five people rather than a crowd.
- **Alt text:** set `imageAlt` to describe the photo plainly.

---

## 6. Topics and keywords

- **Topics should answer questions people actually search.** For Resonate, for example:
  - making friends after moving
  - small group dinners
  - men's and women's circles
  - meeting people in Lisbon
  - how a first circle works
- **Get volumes for the right country and language** from a keyword tool, e.g. DataForSEO `keywords_data/google_ads/search_volume` or keyword ideas, or Semrush.
- **Prefer specific questions with steady demand** over one big generic term.
- **Every 4–6 weeks, check Search Console:**
  - Queries where the site shows up but sits at positions 8–30 are the next topics.
  - Existing articles that get impressions but few clicks need a better title and meta description.
- **Record each topic in the backlog with its target searches,** so the draft run knows what it's writing for.

---

## 7. The two scheduled tasks

Create them as scheduled tasks (Claude Code routines) on the repo that holds these scripts. They need the Framer env vars in that environment. Replace the `<…>` parts.

**Draft run:** weekly, e.g. Monday 07:30 Europe/Lisbon (`CRON_TZ=Europe/Lisbon 30 7 * * 1`)
```
You are working in the <repo> repo (branch <branch>; pull first). Read CLAUDE.md, content/blog/backlog.md and
.claude/skills/framer-blog-autopublish/SKILL.md (and HANDOVER.md sections 4–6) before doing anything.
Task: prepare the next <N> blog articles for <site> on Framer staging.
1. Take the next <N> topics with status "next" from the backlog. If fewer remain, add new ones first (HANDOVER.md section 6) and record them.
2. Write each article as content/blog/articles/<slug>.json following the writing rules. Pick an in-context cover image
   (≥2000px, no repeats) into content/blog/images/. Set "date" to the next free publish days (<days>).
3. Re-read each article once as a sceptical reader from the audience and fix what sounds like marketing.
4. Run node scripts/blog/push-article.mjs <slugs> --dry, then for real (drafts + staging only; never production).
5. Update the backlog rows to "draft <date>", commit and push. Finish with a short message: titles, planned dates,
   anything blocked.
Rules: drafts only, staging only, never edit live articles, no invented facts or quotes, no bold, keep it simple.
```

**Publish run:** each publish day, e.g. Mon/Wed/Fri 09:00 Lisbon (`CRON_TZ=Europe/Lisbon 0 9 * * 1,3,5`)
```
You are working in the <repo> repo (branch <branch>; pull first). Read content/blog/backlog.md and
.claude/skills/framer-blog-autopublish/SKILL.md before doing anything.
Task: publish ONE blog article to the live site today.
1. Run node scripts/blog/publish-next.mjs --dry, then node scripts/blog/publish-next.mjs. It takes the earliest draft
   that is not on hold (backlog "Holds"), dates it today, un-drafts it, publishes and checks the URL.
2. If it prints QUEUE EMPTY, send one line saying the queue is empty and stop.
3. Update the backlog row to "live <date>", commit and push. Finish with: what went live, the URL, what is next, and a
   reminder to request indexing in Search Console.
Rules: one article per run; never un-draft anything else; if production publishing is refused, stop and say so.
```

Give each task a name like "Resonate blog: draft (Mon)" and "Resonate blog: publish (Mon/Wed/Fri)". Check the first two runs by hand.

---

## 8. Framer pitfalls we hit (save yourself the time)

- **Read back every write.** "Applied cleanly" or a resolved promise doesn't prove the value stuck. Both scripts read back.
- **Use IDs, never names.** Field names get edited in the CMS; IDs don't change.
- **CMS text and translations go through `collection.addItems`** with `{ type, value, valueByLocale }`. Always include `value` (the default language), even when only changing a translation. `setLocalizationData` returns success for CMS text fields but changes nothing.
- **Always pass `draft` in `addItems`.** An update without `draft` takes the item out of draft, so the next publish takes it live (Meditron, 8 Dec: a link fix published two articles days early). Pass the item's current `draft` value on every write.
- **Reference fields** (author) need the target item's ID on write, though they read back as slugs.
- **Links in rich text:** a relative link like `/pt/blog/x` gets turned into an internal page link and loses the language prefix. Use absolute URLs for links that must stay in a language.
- **Canvas changes** (`framer.agent.applyChanges`) create a branch automatically and have to be merged. The blog scripts don't touch the canvas: CMS writes go straight to main and go live at the next publish.
- **Staging and branch previews sit behind a Framer login,** so check the result on the live site after the production publish.
- **The default locale's slug is ""**; the others are e.g. `pt`, `de`.
- **Before the first publish, check the blog template's page settings:**
  - title `{{Title}}` (or a meta-title field)
  - description from the excerpt
  - social image bound to the cover

  If the template doesn't set them, every article falls back to the homepage title.

Full Framer connection notes: `docs/framer-instruction.md` in the Meditron repo.

---

## 9. Skill packs worth adding (optional)

From the Meditron repo, if you want deeper writing and SEO help in the same session:
- **marketingskills** (MIT): `copywriting`, `copy-editing`, `content-strategy` and `ai-seo`. Vendor with `scripts/vendor-marketingskills.sh`.
- **claude-seo** (MIT): `seo-content` and `seo-geo`. Vendor with `scripts/vendor-claude-seo.sh`.
- **geo-citability:** scores how quotable a page is for AI answers.

Copy only the folders you use into `.claude/skills/`. The rules in your CLAUDE.md win over theirs.
