// Keep the static HTML and search metadata in sync with the portfolio data.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const path = existsSync('dist/index.html') ? 'dist/index.html' : 'index.html';
let html = readFileSync(path, 'utf8');
const data = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const {
  profile: p,
  projects,
  skills,
  highlights
} = runInNewContext(data + ';({profile,projects,skills,highlights})', {}, {
  timeout: 1000
});
const esc = (s = '') => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const url = (link, text) => /^https?:\/\//.test(link || '') ? '<a href="' + esc(link) + '">' + text + '</a>' : '';
const list = (id, content) => {
  const node = html.match(new RegExp('<(div|ul) id="' + id + '">'))[1];
  const re = new RegExp('<' + node + ' id="' + id + '">(?:<!-- snapshot -->[\\s\\S]*?<!-- end snapshot -->)?</' + node + '>');
  html = html.replace(re, () => '<' + node + ' id="' + id + '"><!-- snapshot -->' + content + '<!-- end snapshot --></' + node + '>');
};
list('cards', projects.map(proj => '<article class="card"><div class="card-info"><h3>' + esc(proj.name) + '</h3><p>' +
  esc(proj.summary) + '</p><div class="links">' + url(proj.repo, 'Source code') + url(proj.demo, 'Visit site') +
  url(proj.video, 'Demo video') + '</div></div></article>').join(''));
list('highlights', highlights.map(e => '<li><time>' + esc(e.year) + '</time><div><strong>' + esc(e.title) +
  '</strong><small>' + esc(e.detail) + '</small></div></li>').join(''));
list('skill-list', skills.map(s => '<div class="skill"><h3>' + esc(s.title) + '</h3><p>' + esc(s.items) + '</p></div>').join(''));
html = html.replace(/(<[^<>]*?data-field="([a-z]+)"[^>]*>)[^<]*/g, (_, tag, key) => tag + esc(p[key]));
html = html.replace(/<a ([^>]*data-link="([a-z]+)"[^>]*)>/g, (_, attrs, key) => {
  const link = key === 'email' ? 'mailto:' + p.email : p[key] + (attrs.includes('data-repos') ? '?tab=repositories' : '');
  return '<a ' + attrs.replace(/ href="[^"]*"/, '') + ' href="' + esc(link) + '">';
});
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: p.name,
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
    p.location + '. Explore ' + projects.map(q => q.name).join(', ') + ', technical skills and achievements.');
html = html.replace(/<title>.*?<\/title>/, () => '<title>' + title +
  '</title>').replace(/<meta name="description"[^>]*>/, () => '<meta name="description" content="' + desc + '">');
html = html.replace(/\s*<!-- discovery -->[\s\S]*?<!-- end discovery -->/, '');
const tags = ['<!-- discovery -->', '<meta property="og:type" content="profile">',
  '<meta property="og:title" content="' + title + '">', '<meta property="og:description" content="' + desc + '">',
  '<meta name="twitter:card" content="summary">', '<script type="application/ld+json">' +
  JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>', '<!-- end discovery -->'];
html = html.replace('</head>', () => '  ' + tags.join('\n  ') + '\n</head>');
writeFileSync(path, html);
