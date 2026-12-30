import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const html = read('index.html');
const data = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const { profile, projects, skills, highlights, featuredItems, resumeItems } = runInNewContext(
  data + '\n;({ profile, projects, skills, highlights, featuredItems, resumeItems })',
  {},
  { timeout: 1000 }
);

test('local scripts, styles, fonts and project covers exist', () => {
  const paths = [
    ...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), match => match[1]),
    ...Array.from(read('style.css').matchAll(/url\(([^)]+)\)/g), match => match[1]),
    ...projects.map(project => project.image),
    ...projects.map(project => project.screenshot),
    "sculpture.js",
    "assets/social.png",
    ...highlights.map(item => item.certificate),
    ...highlights.map(item => item.logo).filter(path => path?.startsWith('assets/'))
  ];

  for (const path of paths.filter(Boolean)) {
    if (/^(?:https?:|mailto:|data:|#)/i.test(path)) continue;
    assert.ok(existsSync(new URL(path, root)), 'Missing file ' + path);
  }
});

test('search metadata matches the project list', () => {
  const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
  const schema = JSON.parse(json);
  assert.equal(schema.mainEntity.name, profile.name);
  assert.equal(schema.hasPart.length, projects.length);
  projects.forEach((project, i) => {
    const entry = schema.hasPart[i];
    assert.equal(entry.name, project.name);
    assert.equal(entry.description, project.summary);
    assert.equal(entry.codeRepository, project.repo || undefined);
    assert.equal(entry.url, project.demo || undefined);
  });
});

test('résumé links match the selected projects and contact details', () => {
  const generate = runInNewContext(read('resume.js') + '\nresumePDF', { TextEncoder });
  const selected = resumeItems(projects);
  const pdf = Buffer.from(generate(profile, selected, skills, resumeItems(highlights))).toString('ascii');
  assert.ok(pdf.startsWith('%PDF-1.4'));
  const links = [
    profile.email && 'mailto:' + profile.email,
    profile.site,
    profile.github,
    profile.linkedin,
    ...selected.flatMap(({ repo, demo, video }) => [repo, demo, video])
  ].filter(Boolean);

  assert.equal(pdf.match(/\/Subtype \/Link\b/g)?.length ?? 0, links.length);
  for (const link of links) {
    const uri = encodeURI(link).replace(/%25([0-9a-f]{2})/ig, '%$1').replace(/[()\\]/g, '\\$&');
    assert.ok(pdf.includes('/URI (' + uri + ')'), 'Missing PDF link ' + link);
  }
});

test('homepage and résumé selections are independent and preserve input order', () => {
  const items = [
    { name: 'A', featured: false },
    { name: 'B', showInResume: false },
    { name: 'C' },
    { name: 'D' },
    { name: 'E' },
    { name: 'F' }
  ];
  const names = list => list.map(item => item.name).join('');
  assert.equal(names(featuredItems(items)), 'BCDE');
  assert.equal(names(resumeItems(items)), 'ACDEF');
  assert.equal(names(items), 'ABCDEF');
});

test('the static homepage uses the same featured limits as the browser', () => {
  function snapshot(id) {
    const start = 'id="' + id + '"><!-- snapshot -->';
    return html.split(start)[1].split('<!-- end snapshot -->')[0];
  }
  assert.equal((snapshot('cards').match(/<article /g) || []).length, featuredItems(projects).length);
  assert.equal((snapshot('highlights').match(/<li>/g) || []).length, featuredItems(highlights).length);
});

test('the public site address and form destination match the profile', () => {
  assert.equal(new URL(profile.site).protocol, 'https:');
  assert.ok(html.includes('<link rel="canonical" href="' + profile.site + '">'));
  assert.ok(html.includes('action="https://formsubmit.co/' + profile.email + '"'));
  for (const field of ['name', 'email', 'subject', 'message']) {
    assert.match(html, new RegExp('<(?:input|textarea)[^>]*name="' + field + '"[^>]*required'));
  }
});

test('the Vercel build refreshes the snapshot before serving the site', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.equal(config.buildCommand, 'node sync-content.mjs');
  assert.equal(config.outputDirectory, '.');
});

test('the social card, sitemap, and Person metadata use the same public origin', () => {
  const card = new URL('assets/social.png', profile.site).href;
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
  assert.ok(html.includes('property="og:image" content="' + card + '"'));
  assert.ok(html.includes('name="twitter:image" content="' + card + '"'));
  assert.ok(read('robots.txt').includes(new URL('sitemap.xml', profile.site).href));
  assert.ok(read('sitemap.xml').includes('<loc>' + profile.site + '</loc>'));
  assert.ok(html.includes('"@type":"Person"'));
});

test('the static mesh appears before the interactive code is requested', () => {
  assert.ok(html.includes('assets/mesh.webp'));
  assert.ok(!html.includes('src="sculpture.js"'));
});

test('case study galleries have captions, alt text and local assets', () => {
  for (const p of projects.filter(p => p.gallery)) {
    assert.ok(p.gallery.length);
    for (const slide of p.gallery) {
      assert.ok(slide.label && slide.alt && slide.caption);
      assert.ok(existsSync(new URL(slide.image, root)));
    }
  }
});

test('the project links also appear in the static page and metadata', () => {
  for (const p of projects.filter(p => p.demo && featuredItems(projects).includes(p))) {
    assert.ok(html.includes('href="' + p.demo + '"'));
    assert.ok(html.includes('"url":"' + p.demo + '"'));
  }
});

test('normal text and input outlines meet contrast targets in both palettes', () => {
  const css = read('style.css');
  const light = css.indexOf('html[data-theme=light] {');
  for (const palette of [css.slice(0, light), css.slice(light)]) {
    const luminance = name => {
      const hex = palette.match(new RegExp('--' + name + ': #([a-f0-9]{6})'))[1];
      const [r, g, b] = hex.match(/../g).map(pair => parseInt(pair, 16) / 255)
        .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
      return .2126 * r + .7152 * g + .0722 * b + .05;
    };
    for (const bg of ['bg', 'surface', 'field']) {
      for (const fg of ['ink', 'sub', 'fine', 'control']) {
        const ratio = luminance(fg) / luminance(bg);
        assert.ok(Math.max(ratio, 1 / ratio) >= (fg === 'control' ? 3 : 4.5), fg + ' on ' + bg);
      }
    }
  }
});

test('mobile rotation follows the reduced-motion setting', () => {
  const boot = read('portfolio.js');
  assert.ok(boot.includes("let wantsMotion = !preference.matches;"));
  assert.ok(boot.includes("prefers-reduced-motion: reduce"));
  assert.ok(read('sculpture.js').includes('if (on && visible && !drag) rotation.play()'));
});
