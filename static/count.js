// Counts this visit and shows the counts. See counter/worker.js for what is stored.
(() => {
  const API = "https://play-blood-counter.atolyemiz.workers.dev";
  const live = location.hostname === "akadirsanli.github.io";
  const send = hit => live && navigator.sendBeacon(API + "/hit", JSON.stringify(hit));
  const loaded = performance.getEntriesByType("navigation")[0];
  if (!loaded || loaded.type === "navigate") send({ page: location.pathname, from: document.referrer });
  document.addEventListener("click", e => {
    const link = e.target.closest?.(".cabinet__start")?.closest(".cabinet")?.querySelector('a[href*="/play/"]');
    if (link) send({ page: link.pathname, start: true });
  }, true);

  const n = x => x.toLocaleString("en");
  const el = (tag, name, text) => { const e = document.createElement(tag); e.className = name; if (text != null) e.textContent = text; return e; };
  const countries = new Intl.DisplayNames(["en"], { type: "region" });
  const country = c => { try { return /^[A-Z]{2}$/.test(c) && c !== "XX" ? countries.of(c) : "Unknown"; } catch { return c; } };
  const panel = (title, rows, href) => {
    const box = el("section", "panel"), list = el("ol", "ranks");
    box.append(el("h2", "", title));
    for (const [name, count, key] of rows) {
      const item = el("li", ""), row = el(href ? "a" : "div", "rank");
      if (href) row.href = href(key);
      row.append(el("span", "rank__name", name), el("span", "rank__n", n(count)));
      item.append(row); list.append(item);
    }
    box.append(rows.length ? list : el("p", "dim", "Nothing yet."));
    return box;
  };
  fetch(API + "/stats").then(r => r.ok ? r.json() : Promise.reject(r.status)).then(s => {
    for (const e of document.querySelectorAll("[data-visits]")) { e.textContent = `${n(s.total)} visits, ${n(s.today)} today`; e.hidden = false; }
    const opens = new Map(s.projects);
    for (const e of document.querySelectorAll("[data-opens]")) {
      const count = opens.get(e.dataset.opens);
      if (count) { e.textContent = count === 1 ? "opened once" : `opened ${n(count)} times`; e.hidden = false; }
    }
    const stats = document.querySelector("[data-visit-stats]");
    if (!stats) return;
    const base = stats.dataset.visitStats, date = d => new Date(d).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" });
    stats.append(
      panel("Visits to this site", [["All time", s.total], ...s.days.slice(-9).reverse().map(([d, c]) => [date(d), c])]),
      panel("Most opened projects", s.projects.slice(0, 10).map(([p, c]) => [p.split("--").slice(1).join("--") || p, c, p]), p => `${base}/play/${p}/`),
      panel("Most visited pages", s.pages.filter(([p]) => !p.startsWith("/play/")).slice(0, 10).map(([p, c]) => [p === "/" ? "Home" : p.replaceAll("/", ""), c, p]), p => base + p),
      panel("Where visitors come from", s.sources.slice(0, 10)),
      panel("Countries", s.countries.slice(0, 10).map(([c, k]) => [country(c), k])),
      panel("Devices", s.devices));
    stats.hidden = false;
  }).catch(() => {});
})();
