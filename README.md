# Ankit Kumar · Portfolio

My portfolio covers my computer science studies, team hackathons and current learning goals. It runs on HTML, CSS and vanilla JavaScript. The two case studies describe team prototypes with AI-generated implementations.

[Portfolio](https://ankit8945.vercel.app/) · [GitHub](https://github.com/ankit8945) · [LinkedIn](https://www.linkedin.com/in/ankitkumar8945) · [Email](mailto:dev.ankit8945@gmail.com)

## Featured work

| Project | What it does | Links |
| --- | --- | --- |
| AARAMBH | India’s Living Memory Layer connects places with stories, traditions and local crafts. | [Site](https://aarambh-discover-india.onrender.com/) · [Code](https://github.com/ankit8945/Aarambh-Discover--India) · [Demo](https://youtu.be/4D9boOYaTxk) |
| Gmail AI Sorter | Uses read-only access, custom rules and Gemini to group Gmail messages. | [Site](https://gmail-ai-sorter-orpin.vercel.app) · [Code](https://github.com/ankit8945/Gmail-AI-Sorter) · [Demo](https://drive.google.com/file/d/19O9uH99afCTn1Xb-riptYQ5rAMRnOEfq/view?usp=drivesdk) |

## How it works

- The project cards, detail views and downloadable résumé read from the same data in `index.html`.
- The browser generates the résumé PDF locally with clickable project and contact links.
- A static image appears before the interactive wireframe loads. Drag or use the arrow keys to rotate it. Space pauses rotation, and the animation respects reduced-motion preferences.
- The page includes static project summaries for visitors with JavaScript disabled.

## Local development

Open `index.html` directly in a browser. The site runs without a build step, package installation or backend.

To preview it over HTTP, run `python -m http.server 8000` in the repository root and open [localhost:8000](http://localhost:8000).

## Content

The first script in `index.html` defines `profile`, `projects`, `skills`, `learningNow` and `highlights`. The page reads these values on load. The generated résumé uses the same project and achievement records when `profile.resume` is empty.

- `featured` controls homepage visibility. The first four eligible records appear in array order. A full list becomes available when any records are omitted from the homepage. The achievement archive groups events by year.
- `showInResume` controls résumé preview, print and PDF inclusion independently.
- Both flags default to `true`. Learning topics appear only on the website.
- An achievement supports a four-digit `year`, `title`, `detail`, optional `logo` and optional `certificate`. Certificate links accept HTTPS URLs and local files such as `assets/certificates/event.pdf`. Empty links stay hidden. Logo values can reference local images, remote images or the bundled event marks.

Project fields

| Fields | Use |
| --- | --- |
| `name`, `category`, `image`, `summary` | Name, context, cover and overview on the card |
| `title`, `outcome`, `role`, `process` | Case study introduction, confirmed result and contribution |
| `challenge`, `approach`, `features` | Problem, solution and an array of feature descriptions |
| `detail`, `limits`, `next`, `lesson` | Challenge, limitations, proposed next steps and takeaway |
| `gallery`, `galleryNote` | A list of views with `label`, `image`, `alt` and `caption`, plus a note on sample data |
| `stack` | Comma-separated technologies used for the badges and résumé |
| `repo`, `video`, `demo` | HTTPS links to the repository, walkthrough and deployed project. Empty links stay hidden. |
| `resumeSummary` | Shorter description for the résumé. Defaults to the card summary. |

After a content change, use Node.js 20 or later to refresh the static HTML and search metadata, then run the checks.

```sh
node sync-content.mjs
node --test
```

## Contact

The contact form sends the visitor’s name, email, subject and message to [FormSubmit](https://formsubmit.co/) for forwarding to the address in `profile.email`. A honeypot discourages automated submissions. Delivery depends on FormSubmit activation for the destination address. The form keeps the message if submission fails. The direct email link remains available. Local file previews do not send messages.

## Deployment

`vercel.json` runs `node sync-content.mjs` at build time and publishes the static root. The script refreshes the fallback HTML, canonical URL, structured data, social metadata, sitemap and robots file from the data in `index.html`. Change `profile.site` when moving to a different primary domain. The social card in `assets/social.png` is a static 1200 × 630 image. Update the artwork separately when changing the name, role or domain. Portrait and project screenshots are local WebP files.

## Assets

Geist and Geist Mono are bundled under the [SIL Open Font License](assets/OFL.txt). Technology icons come from [Simple Icons](https://simpleicons.org/). The SIH emblem comes from the 2026 project presentation. The other event badges are illustrative marks. Brand names and logos belong to their respective owners.

The galleries use the project interfaces with sample content. Map credits appear in the AARAMBH screenshot. Gmail messages are fictional. Use the arrow keys to switch views and Escape to close an enlarged screenshot. The portrait tilt is limited to desktop pointers and respects reduced motion. On phones a poster appears first, then the knot rotates automatically when visible. Reduced motion keeps it still until Play is pressed.
