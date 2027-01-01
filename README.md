<p align="center">
  <a href="https://akadirsanli.github.io/play-blood/"><img src="static/social.png" width="720" alt="Play Blood: projects written in Blood, open right here, nothing to install"></a>
</p>

<p align="center">
  <b><a href="https://akadirsanli.github.io/play-blood/">Open Play Blood</a></b> ·
  <a href="https://akadirsanli.github.io/play-blood/pulse/">Blood Pulse</a> ·
  <a href="https://github.com/akadirsanli/play-blood/issues/new?template=project.yml">Add a project</a>
</p>

Play Blood finds projects written in the [Blood programming language](https://github.com/anomalyco/blood) and lets you run them in your browser. There is nothing to install: press **Shuffle**, or pick a game, a shader or a tool, and it opens on the page.

- **Play now:** projects that run as WebAssembly in the browser.
- **Live sites:** projects with a website you can look around in.
- **Install to use:** the most starred native apps, libraries and tools.

Browse by type: [Games](https://akadirsanli.github.io/play-blood/games/) · [Graphics](https://akadirsanli.github.io/play-blood/graphics/) · [Music](https://akadirsanli.github.io/play-blood/music/) · [AI](https://akadirsanli.github.io/play-blood/ai/) · [Web](https://akadirsanli.github.io/play-blood/web/) · [Dev tools](https://akadirsanli.github.io/play-blood/dev-tools/) · [Apps](https://akadirsanli.github.io/play-blood/apps/) · [Documents](https://akadirsanli.github.io/play-blood/documents/) · [Learn](https://akadirsanli.github.io/play-blood/learn/)

Every project shows its stars, what it gained today and the size of its repository, and you can sort by any of them.

The site is written in Blood too, including the crawler, the page generator and the search on the home page.

## Blood Pulse

[![Blood pulse: today's stars, projects and builders](https://akadirsanli.github.io/play-blood/pulse.svg)](https://akadirsanli.github.io/play-blood/pulse/)

[Blood Pulse](https://akadirsanli.github.io/play-blood/pulse/) measures the language and everything built with it, several times a day: stars, releases, commits, new projects, and who is growing fastest. The card above is live, and you can put it in your own README.

The numbers are open: [`pulse.json`](https://akadirsanli.github.io/play-blood/pulse.json) for today, [`history.json`](https://akadirsanli.github.io/play-blood/history.json) for every day so far, [`projects.json`](https://akadirsanli.github.io/play-blood/projects.json) for the projects, and a [feed](https://akadirsanli.github.io/play-blood/feed.xml) of releases and new projects.

<!-- rising -->

## Rising now

| Project | What it is | Stars | Last 24 hours | Size |
|---|---|--:|--:|--:|
| [anomalyco/bloodshot](https://github.com/anomalyco/bloodshot) | A code-first film studio written in Blood | 8.7k | +647 | 52 MB |
| [context-dot-dev/blood-browser](https://github.com/context-dot-dev/blood-browser) | A headless browser written from scratch in Blood: HTML, Markdown, screenshots, Playwright, Puppeteer, Selenium and MCP in one file | 6k | +356 | 19 MB |
| [Dafenxz0/blooddesk](https://github.com/Dafenxz0/blooddesk) | Ultra-fast, memory-safe AnyDesk/RustDesk reimagined in Blood: 1.2 MB single binary, 5.4 MiB RAM, 64x64 dirty-tile codec, unified hbbs+hbbr server, formal pkg… | 938 | +268 | 29 MB |
| [ogentoai/bloodstat](https://akadirsanli.github.io/play-blood/play/ogentoai--bloodstat/) | The PostHog alternative that is one program and a 2 MB download. Keep your PostHog SDK, change 2 lines. Written in Blood. | 309 | +264 | 28 MB |
| [anomalyco/switchblade](https://akadirsanli.github.io/play-blood/play/anomalyco--switchblade/) | A native keyboard launcher for macOS, Windows, and Linux, written in Blood. | 1.2k | +221 | 28 MB |
| [anomalyco/blood-sound](https://github.com/anomalyco/blood-sound) | A code-first sound studio written in Blood | 184 | +184 | 15 MB |
| [alecharmon/smear](https://github.com/alecharmon/smear) | Audio and video tools in Blood with an FFmpeg-compatible command line for macOS and Linux. | 394 | +138 | 9.3 MB |
| [s-kris/transfuse](https://akadirsanli.github.io/play-blood/play/s-kris--transfuse/) | A 1.9 MB API client for Mac, Windows and Linux. Imports Postman and Bruno collections. No account. Written in Blood. | 774 | +127 | 8.5 MB |
| [firecrawl/firecrawl-blood](https://github.com/firecrawl/firecrawl-blood) | Firecrawl Local, rebuilt in Blood. A personal experiment with scrape, crawl, map and serve. | 395 | +127 | 3.3 MB |
| [anomalyco/blood-web](https://github.com/anomalyco/blood-web) | Unified web framework for Blood (SSG, SSR, streaming, islands, live, SPA) | 540 | +125 | 3.9 MB |

Measured Jan 1, 2027. Updated every day.

<!-- rising -->

## Get your project listed

1. Add the topic `blood-lang` to your GitHub repository.
2. Set the repository's website to your live page, or turn on GitHub Pages.

The site updates every six hours. If your project is missing or in the wrong place, [open an issue](https://github.com/akadirsanli/play-blood/issues/new?template=project.yml) or edit [`data/curated.json`](data/curated.json).

Your page can only open in the player if it allows framing, so don't send `X-Frame-Options` or a strict `frame-ancestors` rule. GitHub Pages works as it is.

Every project page has a **Copy badge** button for your README:

![Play it live](static/badge.svg)

## How it works

| Package | What it does |
|---|---|
| [`core`](core/) | The project model and the rules that classify a project |
| [`sync`](sync/) | Searches GitHub, counts stars, measures the language, checks which pages can be framed, and takes screenshots |
| [`arcade`](arcade/) | The home page: live screen, search, filters and sorting, compiled to WebAssembly |
| [`site`](site/) | Draws the pages, the charts and the feed, and writes them to `dist/` |

The JavaScript is the small runtime of [`blood-web`](https://github.com/anomalyco/blood-web), kept unchanged in [`vendor/js`](vendor/js/), and the [visit counter](counter/worker.js). The counter keeps daily totals of pages, sources, countries and device types, without cookies, IP addresses or visitor ids. GitHub Actions runs everything, and GitHub Pages hosts the result.

## Build it yourself

You need Blood 0.0.26, Clang 16 or newer, `wasm-ld`, `curl` and a signed-in [`gh`](https://cli.github.com). Screenshots also need `google-chrome`.

```sh
blood test
./build.sh sync   # refresh the files in data/
./build.sh        # write the site to dist/
```

A fork works without changes: set **Settings → Pages → Source** to **GitHub Actions** and run the **Deploy** workflow.

## Good to know

Play Blood is a community project and isn't affiliated with Anomaly. Listed projects belong to their authors and run on their own servers, inside a sandboxed frame. To have yours removed, open an issue. Projects labelled **Our pick** are chosen by the maintainer; the rest are ordered by stars.

[MIT](LICENSE). The Anton and OpenMono fonts are under the Open Font License, see [`static/fonts`](static/fonts/).
