// Connection + config helpers for the blog autopublish scripts.
// Credentials come from the environment (FRAMER_PROJECT_URL, FRAMER_API_KEY), never from files in git.
import "dotenv/config";
import { readFileSync } from "node:fs";
import { connect } from "framer-api";

export async function withFramer(fn) {
  const url = process.env.FRAMER_PROJECT_URL;
  if (!url) throw new Error("FRAMER_PROJECT_URL missing (environment variable or .env)");
  const framer = await connect(url, process.env.FRAMER_API_KEY);
  try { return await fn(framer); } finally { await framer.disconnect(); }
}

// blog.config.json sits next to these scripts unless BLOG_CONFIG points elsewhere.
export function loadConfig() {
  const path = process.env.BLOG_CONFIG || new URL("./blog.config.json", import.meta.url);
  const c = JSON.parse(readFileSync(path, "utf8"));
  for (const k of ["site", "blogPath", "collection", "fields"]) if (!c[k]) throw new Error(`blog.config.json: "${k}" missing`);
  for (const k of ["title", "body", "date"]) if (!c.fields[k]) throw new Error(`blog.config.json: fields.${k} missing`);
  c.locales ??= {}; c.authors ??= {}; c.extraFields ??= {};
  c.articlesDir ??= "content/blog/articles"; c.imagesDir ??= "content/blog/images"; c.backlog ??= "content/blog/backlog.md";
  return c;
}

export const args = process.argv.slice(2);
export const flag = (name) => args.includes(name);
export const isoDay = (d) => `${d}T00:00:00.000Z`;
export const todayIn = (tz = "UTC") => new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

// Holds: any line in the backlog's "## Holds" section that contains HOLD and a slug blocks that slug.
export function readHolds(path) {
  let text = ""; try { text = readFileSync(path, "utf8"); } catch { return new Set(); }
  const sec = text.split(/^## /m).find(s => /^Holds/i.test(s)) || "";
  return new Set([...sec.matchAll(/^[-*]?\s*`?([a-z0-9-]+)`?\s+HOLD\b/gim)].map(m => m[1]));
}

// Staging publish through the agent API. Refuses if Framer says the target is production.
export async function publishStaging(f) {
  const p = await f.agent.publish({ action: "preview" });
  if (p.errors?.length) throw new Error("publish preview errors: " + JSON.stringify(p.errors).slice(0, 400));
  if (p.publishTarget !== "staging") throw new Error(`preview target is ${p.publishTarget}, refusing (staging only here)`);
  const c = await f.agent.publish({ action: "confirm_publish", confirmationHash: p.confirmationHash });
  return c;
}
