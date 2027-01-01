// Counts visits to Play Blood. It keeps daily totals only: no IP address, cookie or visitor id is stored.
import { DurableObject } from "cloudflare:workers";

const SITE = "https://akadirsanli.github.io";
const PAGE = /^\/play-blood(\/[a-z0-9-]{1,120}){0,2}\/$/;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|curl|python/i;
const KNOWN = [[/(^|\.)google\./, "Google"], [/(^|\.)github\.(com|io)$/, "GitHub"], [/^(t\.co|(.+\.)?(x|twitter)\.com)$/, "X"],
  [/(^|\.)bing\.com$/, "Bing"], [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"], [/(^|\.)reddit\.com$/, "Reddit"],
  [/^news\.ycombinator\.com$/, "Hacker News"], [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"], [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"]];

/** The site a visit came from, or null for a click inside Play Blood. */
export function sourceOf(referrer) {
  if (!referrer) return "Direct";
  let url;
  try { url = new URL(referrer); } catch { return "Direct"; }
  if (url.origin === SITE && url.pathname.startsWith("/play-blood/")) return null;
  const host = url.hostname.replace(/^www\./, "").slice(0, 60);
  return KNOWN.find(([rule]) => rule.test(host))?.[1] ?? host;
}

/** The counts one hit adds to, as [kind, name], or null when the hit is not valid. */
export function countsOf(hit, country, agent) {
  if (typeof hit?.page !== "string" || !PAGE.test(hit.page) || BOT.test(agent)) return null;
  const page = hit.page.slice("/play-blood".length);
  const project = page.match(/^\/play\/([a-z0-9-]+)\/$/)?.[1];
  // Starting a project on the home page opens it without a page load.
  if (hit.start) return project ? [["project", project]] : null;
  const counts = [["page", page]];
  if (project) counts.push(["project", project]);
  const source = sourceOf(typeof hit.from === "string" ? hit.from : "");
  // Moving between pages is part of the same visit.
  if (source) counts.push(["visits", ""], ["source", source], ["country", country || "XX"], ["device", /Mobi|Android|iPhone|iPad/i.test(agent) ? "Phone" : "Computer"]);
  return counts;
}

export class Counter extends DurableObject {
  constructor(state, env) {
    super(state, env);
    this.sql = state.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS counts (day TEXT, kind TEXT, name TEXT, n INTEGER NOT NULL, PRIMARY KEY (day, kind, name)) WITHOUT ROWID");
    this.sql.exec("CREATE TABLE IF NOT EXISTS totals (kind TEXT, name TEXT, n INTEGER NOT NULL, PRIMARY KEY (kind, name)) WITHOUT ROWID");
  }

  add(counts) {
    const day = new Date().toISOString().slice(0, 10);
    for (const [kind, name] of counts) {
      this.sql.exec("INSERT INTO counts VALUES (?, ?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1", day, kind, name);
      this.sql.exec("INSERT INTO totals VALUES (?, ?, 1) ON CONFLICT DO UPDATE SET n = n + 1", kind, name);
    }
  }

  stats() {
    const day = new Date().toISOString().slice(0, 10);
    const top = (kind, limit) => this.sql.exec("SELECT name, n FROM totals WHERE kind = ? ORDER BY n DESC, name LIMIT ?", kind, limit).toArray().map(r => [r.name, r.n]);
    const days = this.sql.exec("SELECT day, n FROM counts WHERE kind = 'visits' ORDER BY day DESC LIMIT 90").toArray().map(r => [r.day, r.n]);
    return {
      total: top("visits", 1)[0]?.[1] ?? 0, today: days[0]?.[0] === day ? days[0][1] : 0, days: days.reverse(),
      pages: top("page", 20), projects: top("project", 2000), sources: top("source", 20), countries: top("country", 20), devices: top("device", 5),
    };
  }
}

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    const counter = () => env.COUNTER.get(env.COUNTER.idFromName("play-blood"));
    if (request.method === "GET" && path === "/stats") {
      return Response.json(await counter().stats(), { headers: { "access-control-allow-origin": "*", "cache-control": "public, max-age=60" } });
    }
    if (request.method === "POST" && path === "/hit") {
      if (request.headers.get("origin") !== SITE) return new Response(null, { status: 403 });
      const text = await request.text();
      let hit = null;
      if (text.length < 2000) try { hit = JSON.parse(text); } catch {}
      const counts = countsOf(hit, request.cf?.country, request.headers.get("user-agent") ?? "");
      if (!counts) return new Response(null, { status: 400 });
      await counter().add(counts);
      return new Response(null, { status: 204 });
    }
    return new Response("Not found", { status: 404 });
  },
};
