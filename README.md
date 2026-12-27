# Ankit Kumar · Portfolio

My personal portfolio brings together my web projects, technical skills and hackathon work. I built it with HTML, CSS and vanilla JavaScript.

[GitHub](https://github.com/ankit8945) · [LinkedIn](https://www.linkedin.com/in/ankitkumar8945) · [Email](mailto:dev.ankit8945@gmail.com)

## Featured work

| Project | What it does | Links |
| --- | --- | --- |
| AARAMBH | Maps Indian heritage sites alongside local stories, food and craft traditions. | [Site](https://aarambhdiscoverindia.web.app) · [Code](https://github.com/ankit8945/Aarambh-Discover--India) · [Demo](https://youtu.be/4D9boOYaTxk) |
| Gmail AI Sorter | Groups Gmail messages by category using Gemini and read-only Gmail access. | [Site](https://gmail-ai-sorter-orpin.vercel.app) · [Code](https://github.com/ankit8945/Gmail-AI-Sorter) |

## How it works

- The project cards, detail views and downloadable résumé read from the same data in `index.html`.
- The browser generates the résumé PDF locally with clickable project and contact links.
- A Canvas wireframe responds to dragging and arrow keys. Space pauses rotation, and the animation respects reduced-motion preferences.
- The page includes static project summaries for visitors with JavaScript disabled.

## Local development

Open `index.html` directly in a browser. The site runs without a build step, package installation or backend.

To preview it over HTTP, run `python -m http.server 8000` in the repository root and open [localhost:8000](http://localhost:8000).

## Content

The first script in `index.html` defines `profile`, `projects`, `skills` and `highlights`. Each entry in `projects` supplies one card and one résumé entry.

```js
{
  name: "AARAMBH",
  category: "Heritage & travel",
  image: "assets/aarambh.webp",
  summary: "Explore Indian heritage sites, local stories and crafts on a map.",
  stack: "React, TypeScript, Leaflet, Node.js, Open-Meteo",
  repo: "https://github.com/ankit8945/Aarambh-Discover--India",
  demo: "https://aarambhdiscoverindia.web.app",
  video: "https://youtu.be/4D9boOYaTxk"
}
```

The optional `challenge`, `approach`, `decision` and `detail` fields describe the project in depth. A separate `resumeSummary` can highlight individual contributions. Empty links are hidden.

After a content change, use Node.js 20 or later to refresh the static HTML and search metadata, then run the checks.

```sh
node sync-content.mjs
node --test
```

## Deployment

Publish the repository root as a static site. Keep `index.html`, `style.css`, `portfolio.js`, `resume.js`, `sculpture.js` and the `assets` directory together. All asset paths are relative.

## Fonts

Geist and Geist Mono are bundled under the [SIL Open Font License](assets/OFL.txt).
