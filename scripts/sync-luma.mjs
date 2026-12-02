// Pulls the public event list for the abc luma profile into src/luma-events.json.
// Runs before every build. If luma can't be reached it keeps the last saved file and exits 0,
// so a luma hiccup never breaks the site.
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const USER_ID = "usr-yHxlXlhGJm03esI";          // luma.com/user/abc_atlas
const API = "https://api.luma.com";
const OUT = fileURLToPath(new URL("../src/luma-events.json", import.meta.url));
const HEADERS = { "user-agent": "Mozilla/5.0 (abc-website sync)", accept: "application/json" };

const get = async path => {
  const r = await fetch(API + path, { headers: HEADERS });
  if (!r.ok) throw new Error(`${path} -> ${r.status}`);
  return r.json();
};

function blurbFrom(mirror) {
  const para = (mirror?.content || []).find(n => n.type === "paragraph" && n.content?.length);
  if (!para) return "";
  const text = para.content.map(c => c.text || "").join("").replace(/\s+/g, " ").trim();
  if (text.length <= 200) return text;
  const cut = text.slice(0, 200), end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return end > 60 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…";
}

try {
  const prof = await get(`/user/profile/events?username=${USER_ID}`);
  const seen = new Set(), rows = [];
  for (const item of [...(prof.events_hosting || []), ...(prof.events_past || [])]) {
    const e = item.event; if (!e || seen.has(e.api_id) || e.visibility !== "public") continue;
    seen.add(e.api_id);
    let blurb = "";
    try { blurb = blurbFrom((await get(`/event/get?event_api_id=${e.api_id}`)).description_mirror); } catch {}
    const g = e.geo_address_info || {};
    rows.push({
      id: e.api_id, url: e.url, name: e.name, start: e.start_at, end: e.end_at, tz: e.timezone || "Asia/Kolkata",
      city: g.city || "", address: g.address || "", cover: e.social_image_url || e.cover_url || "", blurb
    });
  }
  if (!rows.length) throw new Error("luma returned no events");
  rows.sort((a, b) => new Date(a.start) - new Date(b.start));
  writeFileSync(OUT, JSON.stringify(rows, null, 2) + "\n");
  console.log(`[luma] synced ${rows.length} events`);
} catch (err) {
  console.warn(`[luma] sync skipped (${err.message}); keeping ${existsSync(OUT) ? "saved events" : "NOTHING - no saved file"}`);
}
