import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const html = read('index.html');
const data = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const { profile, projects, skills, highlights } = runInNewContext(
  data + '\n;({ profile, projects, skills, highlights })',
  {},
  { timeout: 1000 }
);

test('local scripts, styles, fonts and project covers exist', () => {
  const paths = [
    ...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), match => match[1]),
    ...Array.from(read('style.css').matchAll(/url\(([^)]+)\)/g), match => match[1]),
    ...projects.map(project => project.image)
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

test('résumé includes all available project and contact links', () => {
  const generate = runInNewContext(read('resume.js') + '\nresumePDF', { TextEncoder });
  const pdf = Buffer.from(generate(profile, projects, skills, highlights)).toString('ascii');
  assert.ok(pdf.startsWith('%PDF-1.4'));
  const links = [
    profile.email && 'mailto:' + profile.email,
    profile.github,
    profile.linkedin,
    ...projects.flatMap(({ repo, demo, video }) => [repo, demo, video])
  ].filter(Boolean);

  assert.equal(pdf.match(/\/Subtype \/Link\b/g)?.length ?? 0, links.length);
  for (const link of links) {
    const uri = encodeURI(link).replace(/%25([0-9a-f]{2})/ig, '%$1').replace(/[()\\]/g, '\\$&');
    assert.ok(pdf.includes('/URI (' + uri + ')'), 'Missing PDF link ' + link);
  }
});
