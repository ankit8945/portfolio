// Generate a selectable A4 résumé locally. Each web or email address gets a PDF link annotation.
function resumePDF(person, work, tools, events) {
  // Glyph widths for Helvetica and Helvetica Bold, indexed from ASCII space.
  const widths = [
    [
      278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278,
      556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
      1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778,
      667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
      333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556,
      556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584
    ],
    [
      278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278,
      556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611,
      975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778,
      667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556,
      333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611,
      611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584
    ]
  ];
  const tidy = (value = '') => String(value).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g,
    '-').replace(/·/g, '|').replace(/\s+/g, ' ').trim();
  const literal = value => '(' + tidy(value).replace(/[^ -~]/g, '?').replace(/[()\\]/g, '\\$&') + ')';
  const length = (s, size, bold = false) => [...tidy(s)].reduce((sum, ch) => sum + (widths[+
    bold][ch.charCodeAt(0) - 32] || 556), 0) * size / 1000;
  const pageWidth = 595,
    height = 842,
    left = 41,
    right = 554,
    width = right - left;
  const ink = '0.08 0.14 0.14',
    muted = '0.215 0.27 0.27',
    accent = '0.035 0.325 0.30',
    rule = '0.72 0.77 0.75';
  const pages = [];
  let page, y;

  function start() {
    page = {
      content: '',
      links: []
    };
    pages.push(page);
    y = 44;
    if (pages.length > 1) {
      text(person.name, left, y, 13, true);
      y += 28;
    }
  }

  function room(space) {
    if (y + space > height - 35) start();
  }

  function text(s, x, top, size = 11, bold = false, color = ink) {
    page.content += 'BT /F' + (bold ? 2 : 1) + ' ' + size + ' Tf ' + color + ' rg ' + x + ' ' + (height - top) +
      ' Td ' + literal(s) + ' Tj ET\n';
  }

  function stroke(x1, x2, top, color = rule, weight = .65) {
    page.content += color + ' RG ' + weight + ' w ' + x1 + ' ' + (height - top) + ' m ' + x2 + ' ' + (height - top) + ' l S\n';
  }

  function wrap(s, max, size, bold = false) {
    const lines = [];
    let cur = '';
    for (const word of tidy(s).split(' ')) {
      const next = cur ? cur + ' ' + word : word;
      if (length(next, size, bold) > max && cur) {
        lines.push(cur);
        cur = word;
      } else cur = next;
      if (length(cur, size, bold) > max) {
        const raw = cur;
        cur = '';
        for (const c of raw) {
          if (length(cur + c, size, bold) > max) {
            lines.push(cur);
            cur = '';
          }
          cur += c;
        }
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function paragraph(s, x, max, size = 10.6, step = 16.4, color = muted) {
    for (const line of wrap(s, max, size)) {
      room(3);
      text(line, x, y, size, false, color);
      y += step;
    }
  }
  // The URI lives in the PDF annotation. Only the short label appears on paper.
  const validWeb = url => /^https?:\/\//i.test(url || '');
  function annotate(label, url, x, top, w, h) {
    const encoded = encodeURI(url).replace(/%25([0-9a-f]{2})/ig, '%$1');
    page.links.push({
      rect: [x, height - top - h, x + w, height - top],
      uri: encoded,
      label
    });
  }

  function drawArrow(x, top) {
    const y = height - top;
    page.content += 'q ' + accent + ' RG 0.95 w 1 J 1 j ' + x + ' ' + y + ' m ' + (x + 5.2) + ' ' + (y + 5.2) +
      ' l ' + (x + 1) + ' ' + (y + 5.2) + ' l ' + (x + 5.2) + ' ' + (y + 5.2) + ' m ' + (x + 5.2) + ' ' + (y + 1) + ' l S Q\n';
  }

  function projectButton(action, x, baseline, projectName) {
    const {
      label,
      url,
      w
    } = action;
    const top = baseline - 14,
      bottom = height - top - 21,
      end = x + w,
      high = bottom + 21;
    // A subtle outline keeps the button visible when printed without colour.
    const path = [x + 4, bottom, 'm', end - 4, bottom, 'l', end, bottom, end, bottom + 4, 'v', end, high - 4, 'l',
      end, high, end - 4, high, 'v', x + 4, high, 'l', x, high, x, high - 4, 'v', x, bottom + 4, 'l', x, bottom, x + 4,
      bottom, 'v', 'h'].join(' ');
    page.content += 'q 0.93 0.973 0.963 rg 0.58 0.745 0.71 RG 0.65 w ' + path + ' B Q\n';
    text(label, x + 9, baseline, 9.6, true, accent);
    drawArrow(end - 14, baseline - 0.9);
    annotate(projectName + ' - ' + label, url, x, top, w, 21);
  }

  function heading(label, space = 60) {
    room(space);
    y += 15;
    text(label.toUpperCase(), left, y, 10.5, true, accent);
    stroke(left + length(label.toUpperCase(), 10.5, true) + 12, right, y - 3);
    y += 25;
  }
  start();
  text(person.name, left, 60, 27, true);
  text(person.role, left, 80, 12, true, accent);
  text(person.location, right - length(person.location, 10.5), 79, 10.5, false, muted);
  let x = left;
  y = 101;
  const contacts = [[person.email, person.email ? 'mailto:' + person.email : ''], ['Portfolio', person.site], ['GitHub', person.github],
    ['LinkedIn', person.linkedin]];
  for (const [label, address] of contacts) {
    if (!address || !(validWeb(address) || address.startsWith('mailto:'))) continue;
    const size = 10.3,
      labelWidth = length(label, size),
      showArrow = validWeb(address);
    const w = labelWidth + (showArrow ? 11 : 0);
    if (x + w > right) {
      x = left;
      y += 21;
    }
    text(label, x, y, size, false, accent);
    stroke(x, x + labelWidth, y + 2, accent, .4);
    if (showArrow) drawArrow(x + labelWidth + 4, y - 1);
    annotate(label, address, x - 2, y - 12, w + 4, 17);
    x += w + 21;
  }
  y += 27;
  if (work.length) heading('Projects', 120);
  for (const p of work) {
    const description = p.resumeSummary || p.summary;
    const actions = [['Code', p.repo], ['Visit Site', p.demo], ['Demo', p.video]].filter(([,
      url]) => validWeb(url)).map(([label, url]) => ({
      label,
      url,
      w: Math.ceil(length(label, 9.6, true)) + 29
    }));
    const groupWidth = actions.reduce((sum, item) => sum + item.w, 0) + Math.max(0, actions.length - 1) * 7;
    const titleLines = wrap(p.name, width - groupWidth - 14, 13, true);
    const titleHeight = Math.max(1, titleLines.length) * 17;
    const descHeight = wrap(description, width, 10.6).length * 16.4;
    const techHeight = wrap(p.stack, width, 10.1).length * 17;
    room(titleHeight + descHeight + techHeight + 10);
    titleLines.forEach((line, i) => text(line, left, y + i * 17, 13, true));
    x = right - groupWidth;
    for (const action of actions) {
      projectButton(action, x, y, p.name);
      x += action.w + 7;
    }
    y += titleHeight + 7;
    paragraph(description, left, width);
    paragraph(p.stack, left, width, 10.1, 17, ink);
    y += 19;
  }
  if (tools.length) heading('Coursework & tools');
  for (const item of tools) {
    room(20);
    text(item.title, left, y, 10.5, true);
    paragraph(item.items, left + 127, width - 127);
    y += 4;
  }
  y += 5;
  heading('Education');
  text(person.degree, left, y, 11.3, true);
  if (person.stage) text(person.stage, right - length(person.stage, 10.5), y, 10.5, false, accent);
  y += 19;
  paragraph(person.college, left, width);
  y += 8;
  if (events.length) heading('Achievements & events');
  for (const entry of events) {
    const title = wrap(entry.title, 173, 10.2, true);
    const body = wrap(entry.detail, width - 231, 10.3);
    const h = Math.max(body.length, title.length) * 14.5;
    room(h);
    text(entry.year, left, y, 10.2, false, accent);
    title.forEach((l, i) => text(l, left + 43, y + 14.5 * i, 10.2, true));
    body.forEach((l, i) => text(l, left + 231, y + 14.5 * i, 10.3, false, muted));
    y += h + 10;
  }
  // PDF 1.4 objects. All streams contain ASCII, so offsets are byte counts.
  const objects = ['', '<< /Type /Catalog /Pages 2 0 R >>', '',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
  const add = s => objects.push(s) - 1;
  const pageRefs = pages.map(p => {
    const links = p.links.map(l => add('<< /Type /Annot /Subtype /Link /Rect [' +
      l.rect.map(n => n.toFixed(2)).join(' ') + '] /Border [0 0 0] /Contents ' + literal(l.label) + ' /A << /S /URI /URI ' +
      literal(l.uri) + ' >> >>') + ' 0 R');
    const stream = add('<< /Length ' + p.content.length + ' >>\nstream\n' + p.content + 'endstream');
    return add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pageWidth + ' ' + height +
      '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + stream + ' 0 R /Annots [' + links.join(' ') +
      '] >>') + ' 0 R';
  });
  objects[2] = '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pageRefs.join(' ') + '] >>';
  const info = add('<< /Title ' + literal(person.name + ' - Resume') + ' /Author ' + literal(person.name) + ' >>');
  let pdf = '%PDF-1.4\n',
    offsets = '0000000000 65535 f \n';
  for (let i = 1; i < objects.length; i++) {
    offsets += String(pdf.length).padStart(10, '0') + ' 00000 n \n';
    pdf += i + ' 0 obj\n' + objects[i] + '\nendobj\n';
  }
  const pos = pdf.length;
  pdf += 'xref\n0 ' + objects.length + '\n' + offsets + 'trailer\n<< /Size ' + objects.length +
    ' /Root 1 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + pos + '\n%%EOF\n';
  return new TextEncoder().encode(pdf);
}
