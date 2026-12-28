// Length limits for the other CMS collections editors use (News & Events, Solutions, FAQ, Teams), same approach as
// cms-fields.mjs for Products: the limit goes into the field name (the only hint editors see in the Framer CMS; Framer
// has no hard maximum-length setting, checked in framer-api 0.1.30 and 5.2.1), and cms-lint.mjs flags anything over.
// Field IDs never change, so page bindings and scripts that use IDs keep working.
// Usage: node scripts/framer/cms-fields-other.mjs [--dry]
import { withFramer } from "./lib.mjs";
// collection id: { label, seo: field ids that are an error when more than 5 over, limits: { id: [new name, min, max] } }
export const OTHER = {
  WUGvbtwAI: { label: "news", seo: ["xusWsRBZC", "Rzh74yeS0"], limits: {
    xusWsRBZC: ["Title (max 49, shown in Google with | Meditron)", 10, 49],
    Rzh74yeS0: ["Introduction (120–155, shown in Google)", 120, 155] } },
  gZyqCZdng: { label: "solution", seo: ["fM1J_4KGB", "YuxfDRp5D", "MZ6ahxHsM"], limits: {
    dRiLvudx6: ["Title (max 30)", 1, 30],
    Do36N6H8Z: ["Description (max 450)", 1, 450],
    JIO2QapIn: ["Hero Title 1 (max 55)", 1, 55], rlfRq5S5x: ["Hero Description 1 (max 750)", 1, 750],
    wK3yZP_lc: ["Hero Title 2 (max 55)", 1, 55], BdZsbyW1A: ["Hero Description 2 (max 750)", 1, 750],
    iGUBbqArs: ["Hero Title 3 (max 55)", 1, 55], g_ripwYUa: ["Hero Description 3 (max 750)", 1, 750],
    naaEhVR1g: ["Hero Title 4 (max 55)", 1, 55], uD4Hd8lnm: ["Hero Description 4 (max 750)", 1, 750],
    yv1RziKgE: ["SEO Intro (max 450)", 1, 450],
    fM1J_4KGB: ["Meta Title (max 60)", 20, 60],
    YuxfDRp5D: ["Meta Description (120–155)", 120, 155],
    MZ6ahxHsM: ["H1 (max 70)", 1, 70],
    Lwudih0L8: ["Comparison (heading only, max 60)", 1, 60],
    l62iTQw4b: ["Intro Side (max 450)", 1, 450],
    wqlDT7xtm: ["Guide Intro (max 220)", 1, 220],
    Xbhx4ez0s: ["Guide (max 600)", 1, 600],
    hBI23SnEq: ["Price Intro (max 280)", 1, 280],
    nvwQEIXsz: ["Price Options (max 500)", 1, 500],
    PlwIMfYVx: ["Guide Button Label (max 30)", 1, 30],
    Y6rRUN3BW: ["Price Button Label (max 30)", 1, 30],
    ti83vplsI: ["Comparison Label 1 (max 20)", 1, 20], AxCN6hF7l: ["Comparison Label 2 (max 20)", 1, 20],
    ErotJgDLk: ["Comparison Label 3 (max 20)", 1, 20], cyCRpODai: ["Comparison Label 4 (max 20)", 1, 20] } },
  Y7o7IM_3D: { label: "faq", seo: [], limits: {
    vkOdkDocK: ["Question (max 90)", 10, 90],
    hF3or4UG4: ["Answer (max 350)", 40, 350] } },
  tsHmvz0zO: { label: "team", seo: [], limits: {
    FkZkjOS7i: ["Name (max 40)", 1, 40],
    R0MkYsj3J: ["Role (max 60)", 1, 60],
    UmEU8hvwC: ["Description (max 200)", 1, 200] } },
};
if (process.argv[1].endsWith("cms-fields-other.mjs")) await withFramer(async (f) => {
  const dry = process.argv.includes("--dry");
  for (const [cid, { limits }] of Object.entries(OTHER)) {
    const c = await f.getCollection(cid);
    for (const fl of await c.getFields()) {
      const name = limits[fl.id]?.[0]; if (!name || name === fl.name) continue;
      console.log(c.name, fl.id, JSON.stringify(fl.name), "→", JSON.stringify(name));
      if (!dry) await fl.setAttributes({ type: fl.type, name });
    }
    if (!dry) for (const fl of await c.getFields()) if (limits[fl.id]) console.log("now:", c.name, fl.id, fl.name, fl.name === limits[fl.id][0] ? "ok" : "NOT SET");
  }
});
