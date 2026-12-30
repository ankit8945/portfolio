const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const icons = {
  user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  send: '<path d="m3 10 18-7-7 18-3-8-8-3ZM11 13 21 3"/>',
  book: '<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  network: '<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="m8 11 8-5m-8 7 8 5"/>',
  branches: '<circle cx="5" cy="5" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="12" cy="19" r="3"/><path d="M5 8v4h14V8m-7 4v4"/>',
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
function tags(project) {
  const labels = (project.stack || '').split(',').filter(Boolean).slice(0, 4);
  return '<div class="tags">' + labels.map(label =>
    '<span>' + esc(label.trim()) + '</span>').join('') + '</div>';
}

function actions(p, detail = false) {
  return '<div class="links">' + (detail ? '' : '<button class="about-btn" data-about>Case study ' + icon('arrow') + '</button>') +
    ref(p.repo, icon('github') + 'Code') + ref(p.video, icon('video') + 'Demo video') + ref(p.demo, icon('globe') +
    'Visit site') + '</div>';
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

function openDialog(title, body, type = 'project') {
  dialog.className = type + '-window';
  $('#modal-type').hidden = false;
  $('#modal-type').textContent = title;
  $('#archive-back').hidden = true;
  modalBody.innerHTML = body;
  if (dialog.open) $('.close').focus({ preventScroll: true });
  $('#print').hidden = type !== 'resume';
  $('#download').hidden = type !== 'resume';
  if (!dialog.open) dialog.showModal();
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

// Only the selected full-size screenshot is loaded. Arrow keys change the view.
function connectGallery(project, slides) {
  const gallery = modalBody.querySelector('.case-gallery');
  if (!gallery) return;
  const photo = gallery.querySelector('img');
  const enlarge = gallery.querySelector('.gallery-photo');
  const caption = gallery.querySelector('figcaption');
  const tabs = [...gallery.querySelectorAll('[data-slide]')];
  let current = 0;

  function show(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    const path = window.artwork?.[slide.image] || slide.image;
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
    photo.alt = slide.alt || slide.label;
    photo.src = path;
    enlarge.setAttribute('aria-label', 'Enlarge ' + slide.label + ' screenshot');
    caption.textContent = (current + 1) + ' / ' + slides.length + ' · ' + slide.caption;
  }

  for (const [i, tab] of tabs.entries()) {
    tab.onclick = () => show(i);
  }
  gallery.onkeydown = event => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const move = event.key === 'ArrowRight' ? 1 : -1;
    show(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + move);
    tabs[current].focus({ preventScroll: true });
  };
  enlarge.onclick = () => {
    const viewer = document.createElement('dialog');
    viewer.className = 'image-viewer';
    viewer.setAttribute('aria-label', project.name + ' screenshot');
    viewer.innerHTML = '<div class="viewer-top"><strong></strong><button type="button" class="zoom">Zoom in</button>' +
      '<button class="round dismiss" aria-label="Close screenshot">' + icon('close') + '</button></div>' +
      '<div class="zoom-area" tabindex="0"></div><p></p>';
    viewer.querySelector('strong').textContent = slides[current].label;
    viewer.querySelector('p').textContent = slides[current].caption;
    const area = viewer.querySelector('.zoom-area');
    const copy = photo.cloneNode();
    copy.loading = 'eager';
    area.append(copy);
    const zoom = viewer.querySelector('.zoom');
    zoom.onclick = () => {
      const full = area.classList.toggle('full-size');
      zoom.textContent = full ? 'Fit image' : 'Zoom in';
      if (full) area.focus();
    };
    copy.onclick = () => zoom.click();
    viewer.querySelector('.dismiss').onclick = () => viewer.close();
    viewer.onclick = event => {
      if (event.target === viewer) viewer.close();
    };
    viewer.onclose = () => {
      viewer.remove();
      enlarge.focus({ preventScroll: true });
    };
    document.body.append(viewer);
    viewer.showModal();
  };
  show(0);
}

function galleryMarkup(slides, note) {
  if (!slides.length) return '';
  const tabs = slides.map((slide, index) =>
    '<button type="button" data-slide="' + index + '">' + esc(slide.label) + '</button>'
  ).join('');
  return '<figure class="case-gallery" aria-label="Project screenshots">' +
    '<div class="gallery-choices" role="group" aria-label="Select a screenshot">' + tabs + '</div>' +
    '<button class="gallery-photo" type="button" aria-haspopup="dialog">' +
    '<img loading="lazy" decoding="async" width="1280" height="784" alt="">' +
    '<span>' + icon('external') + ' Expand</span></button>' +
    '<figcaption aria-live="polite"></figcaption>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</figure>';
}

function openProject(p) {
  function section(label, text, symbol, note) {
    if (!text) return '';
    return '<section class="case-row"><h3>' + icon(symbol) + esc(label) +
      '</h3><div><p>' + esc(text) + '</p>' + (note ? '<p>' + esc(note) + '</p>' : '') + '</div></section>';
  }
  const tech = (p.stack || '').split(',').map(item => item.trim()).filter(Boolean);
  const intro = '<div class="case-intro"><p>' + esc(p.title || p.summary) + '</p>' +
    (p.outcome ? '<small>' + esc(p.outcome) + '</small>' : '') + '</div>';
  const features = p.features?.length
    ? '<section class="case-row"><h3>' + icon('tools') + 'Key features</h3><ul>' +
      p.features.map(feature => '<li>' + esc(feature) + '</li>').join('') + '</ul></section>'
    : '';
  const slides = p.gallery?.length ? p.gallery : p.screenshot ? [{
    image: p.screenshot, label: 'Preview', alt: p.screenshotAlt, caption: p.screenshotAlt || p.name
  }] : [];
  const content = [
    intro,
    section('The problem', p.challenge, 'screen'),
    section('My role', p.role, 'user', p.process),
    section('The solution', p.approach, 'code'),
    galleryMarkup(slides, p.galleryNote),
    features,
    section('Challenges', p.detail, 'branches'),
    section('Scope', p.limits, 'globe'),
    section('Next steps', p.next, 'arrow'),
    section('Takeaway', p.lesson, 'book'),
    tech.length ? '<section class="case-row"><h3>' + icon('server') +
      'Technology</h3>' + chips(tech) + '</section>' : ''
  ];
  openDialog('Case study', cover(p, true) + '<div class="case-content">' +
    content.join('') + '</div>' + actions(p, true));
  connectGallery(p, slides);
}

document.addEventListener('error', e => {
  if (e.target?.matches?.('.cover img')) e.target.remove();
  if (e.target?.matches?.('.gallery-photo img')) {
    const gallery = e.target.closest('figure');
    gallery.querySelector('figcaption').textContent = 'Image unavailable. Try another view or the demo video.';
  }
}, true);

// Featured work and the complete project list share the same project objects.
const homeProjects = featuredItems(projects);
const homeEvents = featuredItems(highlights);
const cvProjects = resumeItems(projects);
const cvEvents = resumeItems(highlights);
const cards = $('#cards');

cards.innerHTML = homeProjects.map(p =>
  '<article class="card">' + cover(p) +
  '<div class="card-info"><p>' + esc(p.summary) + '</p>' + tags(p) + actions(p) + '</div></article>'
).join('');

cards.querySelectorAll('article').forEach((card, i) => {
  card.querySelectorAll('[data-about]').forEach(button => {
    button.setAttribute('aria-haspopup', 'dialog');
    button.onclick = () => openProject(homeProjects[i]);
  });
});

$('#all-projects').hidden = projects.length === homeProjects.length;
$('#all-highlights').hidden = highlights.length === homeEvents.length;

function openProjectList() {
  const rows = projects.map((project, i) =>
    '<li><button class="archive-project" data-project="' + i + '">' +
    (project.image ? '<img src="' + esc(project.image) + '" alt="" loading="lazy">' : icon('folder')) +
    '<span><strong>' + esc(project.name) + '</strong><small>' + esc(project.summary) + '</small></span>' +
    icon('arrow') + '</button></li>'
  );
  openDialog('Work', '<div class="archive"><h2 id="modal-title">All Projects</h2>' +
    '<ul>' + rows.join('') + '</ul></div>', 'archive');

  modalBody.querySelectorAll('[data-project]').forEach(button => {
    button.onclick = () => {
      const index = Number(button.dataset.project);
      const scroll = dialog.scrollTop;
      openProject(projects[index]);
      $('#modal-type').hidden = true;
      const back = $('#archive-back');
      back.hidden = false;
      back.focus({ preventScroll: true });
      back.onclick = () => {
        openProjectList();
        dialog.scrollTop = scroll;
        modalBody.querySelectorAll('[data-project]')[index].focus({ preventScroll: true });
      };
    };
  });
}
$('#all-projects').onclick = openProjectList;

// Skill badges
function skillIcon(label) {
  const mark = window.skillMarks?.[label];
  if (!mark) {
    if (label === 'Open-Meteo' || label === 'Nominatim') return icon('globe');
    if (label === 'Chart.js') return icon('tools');
    if (label === 'DSA in C++') return icon('branches');
    if (label.includes('API')) return icon('network');
    return icon('code');
  }
  const palette = mark.dark ? ' style="--night:' + mark.dark + ';--day:' + mark.light + '"' : '';
  return '<svg class="skill-icon" viewBox="0 0 24 24" aria-hidden="true"' + palette +
    '><path fill="currentColor" d="' + mark.path + '"/></svg>';
}

function chips(labels) {
  return '<ul class="skill-tags">' + labels.map(label =>
    '<li>' + skillIcon(label) + esc(label) + '</li>'
  ).join('') + '</ul>';
}

$('#skill-list').innerHTML = skills.map((group, i) => {
  const items = group.items.split(',').map(item => item.trim()).filter(Boolean);
  const symbol = ['code', 'screen', 'tools'][i] || 'code';
  const evidence = group.repo ? ref(group.repo, 'Portfolio source ' + icon('external')) : '';
  return '<div class="skill"><h3>' + icon(symbol) + esc(group.title) + '</h3>' + chips(items) + evidence + '</div>';
}).join('');

const projectTools = $('#project-tools');
if (homeProjects.length) {
  projectTools.innerHTML = '<h3>' + icon('folder') + 'Frontend, backend &amp; APIs by project</h3>' +
    homeProjects.map((project, i) => {
      const labels = (project.stack || '').split(',').map(label => label.trim()).filter(Boolean);
      return '<div class="tool-row"><button type="button" aria-haspopup="dialog" data-tool="' + i +
        '">' + esc(project.name) + icon('arrow') + '</button>' + chips(labels) + '</div>';
    }).join('');
  projectTools.querySelectorAll('[data-tool]').forEach(button => {
    button.onclick = () => openProject(homeProjects[Number(button.dataset.tool)]);
  });
}

$('#learning-now').innerHTML = learningNow.length
  ? '<h3>' + icon('book') + 'Currently Learning</h3>' + chips(learningNow)
  : '';

// Event marks can also be replaced by local image paths or HTTPS URLs.
const eventMarks = {
  gdg: '<g fill="none" stroke-linecap="round" stroke-width="5.4">' +
    '<path stroke="#ea4335" d="M12 10 4 16"/><path stroke="#4285f4" d="m4 16 8 6"/>' +
    '<path stroke="#f8b709" d="m20 22 8-6"/><path stroke="#34a853" d="m28 16-8-6"/></g>',
  wth: '<path fill="none" stroke="#ad83fc" stroke-width="3.6" stroke-linejoin="round" d="m3 8 6 17 7-15 7 15 6-17"/>' +
    '<path fill="#f69736" d="M15 3h9l-9 12 2-7h-5Z"/>',
  algothon: '<path fill="#588bf2" d="M2 27 14 5h5l-3 7-8 15Z"/>' +
    '<path fill="#26b3ab" d="m20 10 10 17H13l3-5h5l-4-7Z"/>'
};

const localAsset = path => /^\.?\/?assets\/[a-z0-9_./ -]+$/i.test(path || '') && !path.includes('..');

function eventMark(logo) {
  let content = icon('award');
  if (logo === 'sih' && window.sihEmblem) {
    content = '<img src="' + window.sihEmblem + '" alt="">';
  } else if (localAsset(logo) || web(logo)) {
    content = '<img src="' + esc(logo) + '" loading="lazy" alt="">';
  } else if (Object.hasOwn(eventMarks, logo)) {
    content = '<svg viewBox="0 0 32 32" aria-hidden="true">' + eventMarks[logo] + '</svg>';
  }
  return '<span class="event-mark" aria-hidden="true">' + content + '</span>';
}

function eventRow(item, withYear = true) {
  const proof = item.certificate;
  const link = web(proof) || localAsset(proof)
    ? '<a class="proof" href="' + esc(proof) + '"' + external + '>' + icon('file') + 'View Certificate</a>'
    : '';
  const date = withYear ? '<time>' + esc(item.year) + '</time>' : '';
  return '<li>' + eventMark(item.logo) + '<div class="event-info"><div class="event-heading"><strong>' +
    esc(item.title) + '</strong>' + date + '</div><small>' + esc(item.detail) + '</small>' + link + '</div></li>';
}

$('#highlights').innerHTML = homeEvents.map(item => eventRow(item)).join('');

$('#all-highlights').onclick = () => {
  const years = [...new Set(highlights.map(item => String(item.year)))].sort((a, b) => Number(b) - Number(a));
  const groups = years.map(year => {
    const events = highlights.filter(item => String(item.year) === year);
    return '<section><h3>' + esc(year) + '</h3><ul class="event-list">' +
      events.map(item => eventRow(item, false)).join('') + '</ul></section>';
  });
  openDialog('Timeline', '<div class="archive"><h2 id="modal-title">All Achievements</h2>' +
    groups.join('') + '</div>', 'archive');
};


function resumeProject(p) {
  const links = [web(p.repo) ? ref(p.repo, 'Code') : '', web(p.demo) ? ref(p.demo, 'Visit site') : '', web(p.video) ?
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
    (web(profile.site) ? ref(profile.site, icon('globe') + 'Portfolio') : '') +
    (web(profile.github) ? ref(profile.github, icon('github') + 'GitHub') : '') + (web(profile.linkedin) ?
    ref(profile.linkedin, icon('linkedin') + 'LinkedIn') : '') + '</div></div>';
  const section = (title, content) => content ? '<section><h3>' + title + '</h3>' + content + '</section>' : '';
  const tech = skills.map(s => '<div class="cv-skill"><b>' + esc(s.title) + '</b><span>' + esc(s.items) + '</span></div>').join('');
  const events = cvEvents.map(s => '<div class="cv-event"><time>' + esc(s.year) + '</time><div><b>' + esc(s.title) +
    '</b> — ' + esc(s.detail) + '</div></div>').join('');
  const school = '<h4>' + esc(profile.degree) + (profile.stage ? ' · ' + esc(profile.stage) : '') + '</h4><p>' +
    esc(profile.college) + '</p>';
  openDialog('Resume', '<div class="sheet">' + head + section('Projects', cvProjects.map(resumeProject).join('')) +
    section('Coursework & tools', tech) + section('Education', school) + section('Achievements & events', events) +
    '</div>', 'resume');
};
$('#print').onclick = () => window.print();
$('#download').onclick = () => {
  const bytes = resumePDF(profile, cvProjects, skills, cvEvents);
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
  document.querySelector('meta[name=theme-color]').content = light ? '#e4e9f5' : '#080a0b';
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
  if (open) $('#nav a').focus({ preventScroll: true });
}

$('.hamburger').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.composedPath().includes($('.hamburger')) && $('#nav').classList.contains('open')) menu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false);
    $('.hamburger').focus();
  }
});

document.addEventListener('focusin', event => {
  if ($('#nav').classList.contains('open') && !event.target.closest('#nav,.hamburger')) menu(false);
});
matchMedia('(max-width:760px)').addEventListener('change', () => menu(false));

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

// Submit only after a visitor explicitly sends the contact form.
const form = $('#contact-form');
const bodyField = form.elements.namedItem('message');
function countMessage() {
  $('#message-count').textContent = bodyField.value.length + ' / ' + bodyField.maxLength;
}
bodyField.addEventListener('input', countMessage);
countMessage();
const feedback = $('#form-status');
const submit = form.querySelector('button[type=submit]');
form.action = 'https://formsubmit.co/' + profile.email;

function reportMessage(text, state) {
  feedback.dataset.state = state;
  feedback.textContent = text;
}

const validation = {
  name: 'Enter your name.',
  email: 'Enter a valid email address, such as name@example.com.',
  subject: 'Add a subject.',
  message: 'Write a short message.'
};
form.noValidate = true;
function validateField(field) {
  const valid = field.value.trim() && field.validity.valid;
  const hint = document.getElementById(field.name + '-error');
  if (valid) {
    field.removeAttribute('aria-invalid');
    hint.hidden = true;
    return true;
  }
  field.setAttribute('aria-invalid', 'true');
  hint.textContent = validation[field.name];
  hint.hidden = false;
  return false;
}
for (const key of Object.keys(validation)) {
  const field = form.elements.namedItem(key);
  const hint = document.createElement('small');
  hint.className = 'field-error';
  hint.id = key + '-error';
  hint.hidden = true;
  field.setAttribute('aria-describedby', hint.id);
  field.after(hint);
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validateField(field);
    if (!submit.disabled && feedback.textContent) reportMessage('', '');
  });
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const data = new FormData(form);
  if (data.get('_honey')) return;
  const invalid = Object.keys(validation).map(name => form.elements.namedItem(name))
    .filter(field => !validateField(field));
  if (invalid.length) {
    reportMessage('Please check the highlighted fields.', 'error');
    invalid[0].focus();
    return;
  }
  const message = {};
  for (const name of Object.keys(validation)) message[name] = data.get(name).trim();

  if (!['http:', 'https:'].includes(location.protocol) || document.documentElement.hasAttribute('data-preview')) {
    reportMessage('Use the live site to submit this form, or reach me by email.', 'error');
    return;
  }
  message._subject = 'Portfolio · ' + message.subject;
  $('#send-label').textContent = 'Sending…';
  submit.disabled = true;
  form.setAttribute('aria-busy', 'true');
  reportMessage('Sending…', 'pending');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch('https://formsubmit.co/ajax/' + profile.email, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      signal: controller.signal
    });
    const result = await response.json();
    if (/activat|confirm your email|verify your email/i.test(result.message || '')) {
      reportMessage('Form activation is pending. Please use the email link instead.', 'error');
      return;
    }
    if (!response.ok || (result.success !== true && result.success !== 'true')) {
      throw new Error('Submission failed');
    }
    form.reset();
    countMessage();
    reportMessage('Thanks for reaching out! Your message was submitted.', 'success');
  } catch {
    reportMessage('Couldn’t confirm delivery. Please try again or use the email link.', 'error');
  } finally {
    clearTimeout(timer);
    $('#send-label').textContent = 'Send Message';
    submit.disabled = false;
    form.removeAttribute('aria-busy');
  }
});


// Reveal milestones in order when they enter the viewport.

const milestones = [...document.querySelectorAll('#highlights li')];
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watchMilestones = new IntersectionObserver(entries => {
    let sequence = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const row = entry.target;
      row.style.setProperty('--delay', sequence++ * 100 + 'ms');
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

// Use the original portrait, with a small perspective change on precise pointers.
function preparePortrait() {
  const frame = $('.portrait-frame');
  if (!frame) return;
  const enabled = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let nextFrame = 0;
  let bounds;

  function reset() {
    cancelAnimationFrame(nextFrame);
    frame.removeAttribute('style');
    bounds = null;
  }

  frame.addEventListener('pointermove', event => {
    if (!enabled.matches || event.pointerType !== 'mouse') return;
    bounds ??= frame.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cancelAnimationFrame(nextFrame);
    nextFrame = requestAnimationFrame(() => {
      frame.style.setProperty('--pitch', (-y * 13).toFixed(2) + 'deg');
      frame.style.setProperty('--yaw', (x * 16).toFixed(2) + 'deg');
    });
  });
  frame.addEventListener('pointerleave', reset);
  frame.addEventListener('pointercancel', reset);
  enabled.addEventListener('change', reset);
  window.addEventListener('resize', reset);
}
preparePortrait();


// The static poster stays visible until the first interactive frame is painted.
function prepareSculpture() {
  const stage = $('.mesh-stage');
  const motion = $('.motion');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let requested = false;
  const network = navigator.connection;
  const constrained = network?.saveData || ['slow-2g', '2g', '3g'].includes(network?.effectiveType) ||
    navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
  const touch = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  let wantsMotion = !preference.matches;
  const script = document.createElement('script');

  function updateButton() {
    motion.innerHTML = icon(wantsMotion ? 'pause' : 'play');
    motion.title = wantsMotion ? 'Pause rotation' : 'Start rotation';
    motion.setAttribute('aria-label', motion.title);
    document.documentElement.classList.toggle('paused-effects', !wantsMotion);
  }

  function requestMesh() {
    if (requested) return;
    requested = true;
    stage.dataset.compact = String(touch || constrained);
    script.src = 'sculpture.js';
    script.onerror = () => {
      wantsMotion = false;
      updateButton();
      motion.hidden = true;
      $('.motion-label').hidden = true;
      stage.removeAttribute('tabindex');
      stage.setAttribute('aria-label', 'Trefoil wireframe');
    };
    document.head.appendChild(script);
  }

  function toggleBeforeLoad() {
    wantsMotion = !wantsMotion;
    updateButton();
    requestMesh();
  }

  if (!preference.matches) {
    stage.addEventListener('pointerenter', requestMesh, { once: true });
  }
  stage.addEventListener('pointerdown', requestMesh, { once: true });
  stage.addEventListener('focus', requestMesh, { once: true });
  motion.onclick = toggleBeforeLoad;
  stage.onkeydown = event => {
    if (event.key === ' ') {
      event.preventDefault();
      toggleBeforeLoad();
    }
  };
  function preferenceChange() {
    wantsMotion = !preference.matches;
    updateButton();
    if (wantsMotion) requestMesh();
  }
  preference.addEventListener('change', preferenceChange);
  script.onload = () => preference.removeEventListener('change', preferenceChange);
  updateButton();

  if (touch) $('.motion-label span:last-child').textContent = 'Swipe to rotate';

  function schedule() {
    setTimeout(() => {
      if (preference.matches || requested || !wantsMotion) return;
      if ('requestIdleCallback' in window) {
        requestIdleCallback(requestMesh, { timeout: 1200 });
      } else {
        requestMesh();
      }
    }, constrained ? 1550 : touch ? 750 : 1000);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        schedule();
      }
    });
    observer.observe(stage);
  } else {
    schedule();
  }
}

prepareSculpture();
