import site from '../../content/site.js';

const { profile, stats, projects } = site;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- device ---------- */
function device(p, sw) {
  const d = document.createElement('div');
  d.className = 'device';
  d.style.setProperty('--sw', sw + 'px');

  const screen = document.createElement('div');
  screen.className = 'screen';

  const cleared = p.media === 'cleared' && p.screen;
  if (cleared) {
    const img = new Image();
    img.src = p.screen;
    img.alt = (p.name || 'App') + ' screen';
    img.decoding = 'async';
    screen.appendChild(img);
  } else {
    const ph = document.createElement('div');
    ph.className = 'ph';
    ph.innerHTML = '<b>' + esc(p.namePublic === false ? (p.alias || 'Client work') : p.name) + '</b>'
      + '<span>' + (p.media === 'review' ? 'screens pending<br>permission' : 'screen pending') + '</span>';
    screen.appendChild(ph);
  }

  const island = document.createElement('div');
  island.className = 'island';
  screen.appendChild(island);

  d.appendChild(screen);
  ['mute', 'vol1', 'vol2', 'pwr'].forEach(c => {
    const s = document.createElement('div');
    s.className = 'side ' + c;
    d.appendChild(s);
  });
  return d;
}

/* ---------- header ---------- */
function header() {
  const h = document.querySelector('header .wrap');
  h.innerHTML = '<span class="name">' + esc(profile.name) + '</span>'
    + '<nav class="mono">'
    + '<a href="#work">Work</a>'
    + '<a href="#about">About</a>'
    + '<a href="' + esc(profile.github) + '" target="_blank" rel="noopener">GitHub ↗</a>'
    + '</nav>';
}

/* ---------- hero ---------- */
function hero() {
  document.getElementById('kicker').textContent = profile.kicker;
  const h1 = document.getElementById('headline');
  h1.innerHTML = profile.headline.map((line, i) =>
    i === profile.headline.length - 1 ? '<em>' + esc(line) + '</em>' : esc(line)).join('<br>');
  document.getElementById('intro').textContent = profile.intro;

  document.getElementById('stats').innerHTML = stats.map(s =>
    '<div class="spec"><div class="n">' + esc(s.value) + '</div><div class="l mono">' + esc(s.label) + '</div></div>'
  ).join('');

  const links = document.getElementById('heroLinks');
  const a = (href, text, cls) => '<a class="btn ' + (cls || '') + '" href="' + esc(href) + '"'
    + (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '>' + esc(text) + '</a>';
  links.innerHTML = a('mailto:' + profile.email, 'Email')
    + a(profile.github, 'GitHub ↗', 'ghost')
    + a(profile.cv, 'CV (PDF)', 'ghost');
}

/* ---------- the drawing sheet ---------- */
const SHEET = { x: 170, y: 16, w: 326, h: 666, r: 44 };

function sheet() {
  const art = document.getElementById('art');
  const wrap = document.createElement('div');
  wrap.className = 'sheet';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'dims');
  svg.setAttribute('viewBox', '0 0 640 700');
  const add = (tag, attrs) => {
    const el = document.createElementNS(svgNS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    svg.appendChild(el);
    return el;
  };

  // the device outline draws itself
  add('rect', { class: 'outline', x: SHEET.x, y: SHEET.y, width: SHEET.w, height: SHEET.h, rx: SHEET.r, pathLength: 1 });
  // vertical dimension
  add('line', { class: 'draw', x1: 120, y1: SHEET.y, x2: 120, y2: SHEET.y + SHEET.h, pathLength: 1 });
  add('line', { class: 'tick', x1: 113, y1: SHEET.y, x2: 127, y2: SHEET.y, pathLength: 1 });
  add('line', { class: 'tick', x1: 113, y1: SHEET.y + SHEET.h, x2: 127, y2: SHEET.y + SHEET.h, pathLength: 1 });
  // horizontal dimension
  add('line', { class: 'draw', x1: SHEET.x, y1: 692, x2: SHEET.x + SHEET.w, y2: 692, pathLength: 1 });
  add('line', { class: 'tick', x1: SHEET.x, y1: 685, x2: SHEET.x, y2: 699, pathLength: 1 });
  add('line', { class: 'tick', x1: SHEET.x + SHEET.w, y1: 685, x2: SHEET.x + SHEET.w, y2: 699, pathLength: 1 });

  const p = projects.find(x => x.id === profile.heroProject) || projects[0];
  const LABEL = { Flutter: 'Flutter 3.x', BLoC: 'BLoC / Cubit', REST: 'REST', Dio: 'Dio',
    Firebase: 'Firebase', Realtime: 'Realtime', Push: 'Push', 'Local storage': 'Local storage' };
  const SLOTS = [
    { left: 10, top: 150, leader: [107, 163, SHEET.x, 163], delay: 1.45 },
    { left: 520, top: 246, leader: [520, 259, SHEET.x + SHEET.w, 259], delay: 1.6 },
    { left: 520, top: 336, leader: [520, 349, SHEET.x + SHEET.w, 349], delay: 1.75 },
    { left: 22, top: 466, leader: [104, 479, SHEET.x, 479], delay: 1.9 }
  ];
  const labels = ['Flutter 3.x']
    .concat((p.stack || []).filter(t => t !== 'Flutter').map(t => LABEL[t] || t))
    .slice(0, SLOTS.length);

  // leader lines, one per tag actually shown
  labels.forEach((_, i) => {
    const [x1, y1, x2, y2] = SLOTS[i].leader;
    add('line', { class: 'draw', x1, y1, x2, y2, pathLength: 1 });
  });

  wrap.appendChild(svg);

  const d = device(p, 300);
  d.style.position = 'absolute';
  d.style.left = SHEET.x + 'px';
  d.style.top = SHEET.y + 'px';
  wrap.appendChild(d);

  labels.forEach((text, i) => {
    const slot = SLOTS[i];
    const el = document.createElement('div');
    el.className = 'tag';
    el.textContent = text;
    el.style.left = slot.left + 'px';
    el.style.top = slot.top + 'px';
    el.style.animationDelay = slot.delay + 's';
    wrap.appendChild(el);
  });

  const v = document.createElement('div');
  v.className = 'dl v';
  v.textContent = '932 pt';
  const h = document.createElement('div');
  h.className = 'dl h';
  h.textContent = '430 pt · 6.9 in';
  wrap.append(v, h);

  art.appendChild(wrap);
}

/* ---------- work ---------- */
function work() {
  document.getElementById('workCount').textContent = projects.length + ' entries';
  const list = document.getElementById('rows');
  projects.forEach((p, i) => {
    const hasLink = p.links && p.links.repo;
    const row = document.createElement(hasLink ? 'a' : 'div');
    row.className = 'row';
    if (hasLink) { row.href = p.links.repo; row.target = '_blank'; row.rel = 'noopener'; }

    const name = p.namePublic === false ? (p.alias || 'Client work') : p.name;
    const kind = p.kind === 'case-study' ? 'Case study' : 'Public repo';

    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const frame = document.createElement('div');
    frame.className = 'draw-frame';
    thumb.append(frame, device(p, 96));

    const body = document.createElement('div');
    body.innerHTML = '<h3>' + esc(name) + '<span class="kind">' + kind + '</span></h3>'
      + '<p>' + esc(p.tagline) + '</p>'
      + '<div class="tags">' + (p.stack || []).map(s => '<span class="chip">' + esc(s) + '</span>').join('') + '</div>';

    const meta = document.createElement('div');
    meta.className = 'meta mono';
    if (hasLink) {
      meta.innerHTML = '<a href="' + esc(p.links.repo) + '" target="_blank" rel="noopener">Repository ↗</a>';
    } else if (p.media === 'review') {
      meta.innerHTML = '<span class="note">Screens held back<br>until permission</span>';
    } else {
      meta.innerHTML = '<span class="note">Private</span>';
    }

    const idx = document.createElement('div');
    idx.className = 'idx mono';
    idx.textContent = String(i + 1).padStart(2, '0');

    row.append(idx, thumb, body, meta);
    list.appendChild(row);
  });

  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.row').forEach(r => io.observe(r));
}

/* ---------- about + footer ---------- */
function about() {
  document.getElementById('aboutText').textContent = profile.about;
  const c = document.getElementById('contact');
  const a = (href, text, cls) => '<a class="btn ' + (cls || '') + '" href="' + esc(href) + '"'
    + (href.startsWith('http') ? ' target="_blank" rel="noopener"' : '') + '>' + esc(text) + '</a>';
  c.innerHTML = a('mailto:' + profile.email, profile.email)
    + a('tel:' + profile.phone.replace(/\s/g, ''), profile.phone, 'ghost')
    + a(profile.github, 'GitHub ↗', 'ghost')
    + a(profile.cv, 'CV (PDF)', 'ghost');

  document.querySelector('footer .wrap').innerHTML =
    '<span class="mono">' + esc(profile.name) + ' · ' + esc(profile.location) + '</span>'
    + '<span class="mono">Built from one content file</span>';
}

document.documentElement.dataset.theme = profile.theme || 'graphite';
document.title = profile.name + ' — ' + profile.role;
header(); hero(); sheet(); work(); about();
