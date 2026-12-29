# Ankit Kumar · Portfolio

My personal portfolio brings together my web projects, technical skills and hackathon work. It runs on HTML, CSS and vanilla JavaScript.

[Portfolio](https://ankit8945.vercel.app/) · [GitHub](https://github.com/ankit8945) · [LinkedIn](https://www.linkedin.com/in/ankitkumar8945) · [Email](mailto:dev.ankit8945@gmail.com)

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

The first script in `index.html` defines `profile`, `projects`, `skills`, `learningNow` and `highlights`. The page reads these values on load. The generated résumé uses the same project and achievement records when `profile.resume` is empty.

- `featured` controls homepage visibility. The first four eligible records appear in array order. A full list becomes available when any records are omitted. The achievement archive groups events by year.
- `showInResume` controls résumé preview, print and PDF inclusion independently.
- Both flags default to `true`. Learning topics appear only on the website.
- An achievement supports a four-digit `year`, `title`, `detail`, optional `logo` and optional `certificate`. Certificate links accept HTTPS URLs and local files such as `assets/certificates/event.pdf`. Empty links stay hidden. Logo values can reference local images, remote images or the bundled event marks.

```js
{
  name: "AARAMBH",
  featured: true,
  showInResume: true,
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

## Contact

The contact form sends the visitor’s name, email, subject and message to [FormSubmit](https://formsubmit.co/) for forwarding to the address in `profile.email`. The first submission from the hosted site triggers an activation email. The recipient must confirm the form and test delivery. The direct email link remains available. Local file previews do not send messages.

## Deployment

`vercel.json` runs `node sync-content.mjs` at build time and publishes the static root. The script refreshes the fallback HTML, canonical URL and social metadata from the data in `index.html`. Change `profile.site` when moving to a different primary domain. Keep local images and certificates in `assets`.

## Assets

Geist and Geist Mono are bundled under the [SIL Open Font License](assets/OFL.txt). Technology icons come from [Simple Icons](https://simpleicons.org/). The SIH emblem comes from the 2026 project presentation. The other event badges are illustrative marks. Brand names and logos belong to their respective owners.
