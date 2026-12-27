const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const icons = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon: '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 8 6a2 2 0 0 0 2 0l8-6"/>',
  folder: '<path d="M3 19V6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v2H8a2 2 0 0 0-2 1.4L3 19Zm0 0h16l3-9h-2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 12h8m-8 4h6"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.4-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 5.9 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.7.3 2.9.2 3.2.7.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/>',
  linkedin: '<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M3 1.5h18A1.5 1.5 0 0 1 22.5 3v18a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 21V3A1.5 1.5 0 0 1 3 1.5ZM6.3 4.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM4.7 9.6v9.7H8V9.6Zm5.3 0v9.7h3.2v-5.1c0-2.9 3.7-3.1 3.7 0v5.1H20v-5.8c0-4.5-4.5-5.5-6.9-2.6V9.6Z"/>',
  pin: '<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  rotate: '<path d="M9 5C4.7 5.6 2 7.2 2 9.5c0 2.4 4.5 4.5 10 4.5s10-2.1 10-4.5c0-2.3-2.7-3.9-7-4.5M12 3v18m-3-3 3 3 3-3"/>',
  pause: '<path stroke-width="3" d="M8 5v14m8-14v14"/>',
  play: '<path d="m6 4 13 8-13 8Z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M5 5l14 14M5 19 19 5"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
  video: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5m4-3v7"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M8 13 6 22l6-4 6 4-2-9"/>',
  printer: '<path d="M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6Z"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M12 17v4M8 21h8"/>',
  server: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',
  tools: '<path d="m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5"/>'
};

function icon(k) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[k] || icons.code) + '</svg>';
}

function esc(t = '') {
  return String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

const external = ' target="_blank" rel="noopener noreferrer"';
const web = url => /^https?:\/\//i.test(url || '');
const ref = (url, label) => web(url) ? '<a href="' + esc(url) + '"' + external + '>' + label + '</a>' : '';
const tags = p => '<div class="tags">' + (p.stack || '').split(',').filter(Boolean).map(v => '<span>' +
  esc(v.trim()) + '</span>').join('') + '</div>';

function actions(p, detail = false) {
  return '<div class="links">' + (detail ? '' : '<button class="about-btn" data-about>About Project</button>') +
    ref(p.repo, icon('github') + 'Source Code') + ref(p.video, icon('video') + 'Demo Video') + ref(p.demo, icon('globe') +
    'Visit Site') + '</div>';
}

$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
$$('[data-field]').forEach(el => el.textContent = profile[el.dataset.field]);
$$('[data-link]').forEach(a => {
  const k = a.dataset.link;
  if (!profile[k]) {
    a.hidden = true;
    return;
  }
  a.href = k === 'email' ? 'mailto:' + profile.email : profile[k] + (a.dataset.repos ? '?tab=repositories' : '');
  if (k !== 'email') {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
});
$('#year').textContent = new Date().getFullYear();
document.title = profile.name + ' — ' + profile.role;

const dialog = $('dialog');
const modalBody = $('#modal-body');

function openDialog(title, body, print = false) {
  dialog.className = print ? 'resume-window' : 'project-window';
  $('#modal-type').textContent = title;
  modalBody.innerHTML = body;
  $('#print').hidden = !print;
  $('#download').hidden = !print;
  dialog.showModal();
  dialog.scrollTop = 0;
}

$('.close').onclick = () => dialog.close();
dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
});

function cover(p, detail = false) {
  const img = p.image ? '<img decoding="async" ' + (detail ? '' : 'loading="lazy" ') + 'src="' +
    esc(window.artwork?.[p.image] || p.image) + '" alt="">' : '';
  const text = '<span class="cover-type">' + esc(p.category) + '</span><b class="' + (p.name === 'AARAMBH' ?
    'heritage' : '') + '">' + esc(p.name) + '</b>';
  const variant = p.image === 'assets/sorter.webp' ? ' sorter' : '';
  return detail ? '<div class="cover' + variant + '">' + img + '<h2 id="modal-title">' + text + '</h2></div>' :
    '<h3 class="card-head"><button class="cover' + variant + '" data-about aria-label="About ' + esc(p.name) + '">' +
    img + '<span class="cover-caption">' + text + '</span></button></h3>';
}

function openProject(p) {
  const section = (label, body, key) => body ? '<section class="case-row"><h3>' + icon(key) + esc(label) +
    '</h3><p>' + esc(body) + '</p></section>' : '';
  const intro = '<div class="case-intro"><p>' + esc(p.summary) + '</p>' + tags(p) + '</div>';
  const content = section('The problem', p.challenge, 'screen') + section('How it works', p.approach, 'code') +
    section(p.decision || 'Design choice', p.detail, 'tools');
  openDialog('Project overview', cover(p, true) + '<div class="case-content">' + intro + content + '</div>' + actions(p, true));
}
document.addEventListener('error', e => {
  if (e.target?.matches?.('.cover img')) e.target.remove();
}, true);

const cards = $('#cards');
cards.innerHTML = projects.map(p => '<article class="card">' + cover(p) + '<div class="card-info"><p>' +
  esc(p.summary) + '</p>' + tags(p) + actions(p) + '</div></article>').join('');
cards.querySelectorAll('article').forEach((card, i) => {
  card.querySelectorAll('[data-about]').forEach(btn => btn.onclick = () => openProject(projects[i]));
});
$('#skill-list').innerHTML = skills.map((s, i) => '<div class="skill"><h3>' + icon(['code', 'screen', 'server',
  'tools'][i]) + esc(s.title) + '</h3><p>' + esc(s.items) + '</p></div>').join('');
$('#highlights').innerHTML = highlights.map(s => '<li><time>' + esc(s.year) + '</time><div><strong>' + esc(s.title) +
  '</strong><small>' + esc(s.detail) + '</small></div></li>').join('');

function resumeProject(p) {
  const links = [web(p.repo) ? ref(p.repo, 'Code') : '', web(p.demo) ? ref(p.demo, 'Visit Site') : '', web(p.video) ?
    ref(p.video, 'Demo') : ''].join('');
  return '<article class="cv-project"><div class="cv-line"><h4>' + esc(p.name) + '</h4><div>' + links +
    '</div></div>' + '<p>' + esc(p.resumeSummary || p.summary) + '</p><small>' + esc(p.stack) + '</small></article>';
}

$('#resume').onclick = () => {
  if (profile.resume) {
    window.open(profile.resume, '_blank', 'noopener');
    return;
  }
  const head = '<div class="cv-head"><h2 id="modal-title">' + esc(profile.name) + '</h2><div class="cv-subtitle">' +
    esc(profile.role) + '<span>' + esc(profile.location) + '</span></div>' + '<div class="cv-links">' + (profile.email ?
    '<a href="mailto:' + esc(profile.email) + '">' + icon('mail') + esc(profile.email) + '</a>' : '') +
    (web(profile.github) ? ref(profile.github, icon('github') + 'GitHub') : '') + (web(profile.linkedin) ?
    ref(profile.linkedin, icon('linkedin') + 'LinkedIn') : '') + '</div></div>';
  const section = (title, content) => content ? '<section><h3>' + title + '</h3>' + content + '</section>' : '';
  const tech = skills.map(s => '<div class="cv-skill"><b>' + esc(s.title) + '</b><span>' + esc(s.items) + '</span></div>').join('');
  const events = highlights.map(s => '<div class="cv-event"><time>' + esc(s.year) + '</time><div><b>' + esc(s.title) +
    '</b> — ' + esc(s.detail) + '</div></div>').join('');
  const school = '<h4>' + esc(profile.degree) + (profile.stage ? ' · ' + esc(profile.stage) : '') + '</h4><p>' +
    esc(profile.college) + '</p>';
  openDialog('Resume', '<div class="sheet">' + head + section('Projects', projects.map(resumeProject).join('')) +
    section('Technical skills', tech) + section('Education', school) + section('Achievements & events', events) +
    '</div>', true);
};
$('#print').onclick = () => window.print();
$('#download').onclick = () => {
  const bytes = resumePDF(profile, projects, skills, highlights);
  const url = URL.createObjectURL(new Blob([bytes], {
    type: 'application/pdf'
  }));
  const a = document.createElement('a');
  a.href = url;
  a.download = profile.name.trim().replace(/\s+/g, '-') + '-Resume.pdf';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
};

const favicon = $('link[rel=icon]');
const darkIcon = favicon.href;
const lightIcon = window.artwork?.['assets/favicon-light.svg'] || 'assets/favicon-light.svg';

function themeUI() {
  const light = document.documentElement.dataset.theme === 'light';
  document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  favicon.href = light ? lightIcon : darkIcon;
  $('.theme').innerHTML = icon(light ? 'moon' : 'sun');
  $('.theme').setAttribute('aria-label', 'Switch to ' + (light ? 'dark' : 'light') + ' theme');
}
themeUI();
$('.theme').onclick = () => {
  const root = document.documentElement;
  root.classList.add('switching-theme');
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try {
    localStorage.setItem('ak-theme', root.dataset.theme);
  } catch {}
  themeUI();
  window.dispatchEvent(new Event('palette'));
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('switching-theme')));
};

function menu(open) {
  $('#nav').classList.toggle('open', open);
  $('.hamburger').setAttribute('aria-expanded', String(open));
  $('.hamburger').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  $('.hamburger').innerHTML = icon(open ? 'close' : 'menu');
}

$('.hamburger').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.target.closest('.hamburger') && $('#nav').classList.contains('open')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') menu(false);
});

const navLinks = Array.from($$('nav a,.contact-link'));
const navSections = navLinks.map(a => $(a.hash));
let navFrame = 0,
  activeLink;

function active() {
  navFrame = 0;
  const threshold = window.innerHeight * .34;
  let index = 0;
  navSections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= threshold) index = i;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) index = navLinks.length - 1;
  if (activeLink === index) return;
  activeLink = index;
  navLinks.forEach((a, i) => {
    if (i === index) a.setAttribute('aria-current', 'location');else a.removeAttribute('aria-current');
  });
}

function queueNav() {
  if (!navFrame) navFrame = requestAnimationFrame(active);
}
window.addEventListener('scroll', queueNav, {
  passive: true
});
window.addEventListener('resize', queueNav);
queueNav();
$('.copy').onclick = async () => {
  const msg = $('#copy-result');
  try {
    await navigator.clipboard.writeText(profile.email);
    msg.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('.email-line a'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    msg.textContent = document.execCommand('copy') ? 'Email copied' : 'Email selected. Use Copy to save it.';
  }
  setTimeout(() => msg.textContent = '', 3200);
};


// Reveal milestones in order when they enter the viewport.

const milestones = [...document.querySelectorAll('#highlights li')];
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watchMilestones = new IntersectionObserver(entries => {
    let sequence = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const row = entry.target;
      row.style.setProperty('--delay', sequence++ * 325 + 'ms');
      row.classList.add('reached');
      watchMilestones.unobserve(row);
    }
  }, {
    threshold: .08
  });
  for (const row of milestones) {
    row.classList.add('pending');
    watchMilestones.observe(row);
  }
}
