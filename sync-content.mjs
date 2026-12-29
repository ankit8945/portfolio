// Keep the static HTML and search metadata in sync with the portfolio data.
import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const path = new URL('index.html', import.meta.url);
let html = readFileSync(path, 'utf8');
const data = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const {
  profile: p,
  projects,
  skills,
  highlights,
  learningNow,
  featuredItems
} = runInNewContext(data + ';({profile,projects,skills,highlights,learningNow,featuredItems})', {}, {
  timeout: 1000
});
const esc = (s = '') => String(s).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const url = (link, text) => /^https?:\/\//.test(link || '') ? '<a href="' + esc(link) + '">' + text + '</a>' : '';
const list = (id, content) => {
  const node = html.match(new RegExp('<(div|ul) id="' + id + '">'))[1];
  const re = new RegExp('<' + node + ' id="' + id + '">(?:<!-- snapshot -->[\\s\\S]*?<!-- end snapshot -->)?</' + node + '>');
  const indent = id === 'highlights' ? '          ' : '      ';
  const rows = content.map(line => indent + '  ' + line).join('\n');
  const inner = '<!-- snapshot -->\n' + rows + '\n' + indent + '<!-- end snapshot -->';
  html = html.replace(re, () => '<' + node + ' id="' + id + '">' + inner + '</' + node + '>');
};
list('cards', featuredItems(projects).map(proj => '<article class="card"><div class="card-info"><h3>' + esc(proj.name) + '</h3><p>' +
  esc(proj.summary) + '</p><div class="links">' + url(proj.repo, 'Source code') + url(proj.demo, 'Visit site') +
  url(proj.video, 'Demo video') + '</div></div></article>'));
list('highlights', featuredItems(highlights).map(e =>
  '<li><time>' + esc(e.year) + '</time><div class="event-info"><strong>' + esc(e.title) +
  '</strong><small>' + esc(e.detail) + '</small></div></li>'));
list('skill-list', skills.map(s => '<div class="skill"><h3>' + esc(s.title) + '</h3><p>' + esc(s.items) + '</p></div>'));
list('learning-now', learningNow.length
  ? ['<h3>Currently Learning</h3><p>' + esc(learningNow.join(', ')) + '</p>']
  : []);
html = html.replace(/(<form id="contact-form" method="post" action=")[^"]*/g,
  (_, start) => start + 'https://formsubmit.co/' + esc(p.email));
html = html.replace(/(<[^<>]*?data-field="([a-z]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + esc(p[key]));
html = html.replace(/<a ([^>]*data-link="([a-z]+)"[^>]*)>/g, (_, attrs, key) => {
  const link = key === 'email' ? 'mailto:' + p.email : p[key] + (attrs.includes('data-repos') ? '?tab=repositories' : '');
  return '<a ' + attrs.replace(/ href="[^"]*"/, '') + ' href="' + esc(link) + '">';
});
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: p.site,
  mainEntity: {
    '@type': 'Person',
    name: p.name,
    url: p.site,
    description: p.intro,
    sameAs: [p.github, p.linkedin].filter(Boolean)
  },
  hasPart: projects.map(q => ({
    '@type': 'SoftwareSourceCode',
    name: q.name,
    description: q.summary,
    codeRepository: q.repo || undefined,
    url: q.demo || undefined
  }))
};
const title = esc(p.name + ' — ' + p.role),
  desc = esc(p.name + ' is a ' + p.role.toLowerCase() + ' and B.Tech computer science student based in ' +
    p.location + '. Explore web projects, technical skills and hackathon work.');
html = html.replace(/<title>.*?<\/title>/, () => '<title>' + title +
  '</title>').replace(/<meta name="description"[^>]*>/, () => '<meta name="description" content="' + desc + '">');
html = html.replace(/\s*<!-- discovery -->[\s\S]*?<!-- end discovery -->/, '');
const tags = [
  '<!-- discovery -->',
  '<link rel="canonical" href="' + esc(p.site) + '">',
  '<meta property="og:url" content="' + esc(p.site) + '">',
  '<meta property="og:type" content="profile">',
  '<meta property="og:title" content="' + title + '">', '<meta property="og:description" content="' + desc + '">',
  '<meta name="twitter:card" content="summary">',
  '<meta name="twitter:title" content="' + title + '">',
  '<meta name="twitter:description" content="' + desc + '">', '<script type="application/ld+json">' +
  JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>', '<!-- end discovery -->'];
html = html.replace('</head>', () => '  ' + tags.join('\n  ') + '\n</head>');
writeFileSync(path, html);
