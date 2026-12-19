// Isometric line figures for the graph: one per part and one per component in Component A–Z.
// Built with the iso-figure kernel: flat SVG placed on 3D planes with one matrix() per face.
(() => {
  const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6);
  const f = n => +n.toFixed(3);
  const P = (x, y, z) => [(x - y) * C, (x + y) * S - z];
  const plane = (O, U, V) => { const o = P(...O), u = P(...U), v = P(...V);
    return `matrix(${f(u[0])} ${f(u[1])} ${f(v[0])} ${f(v[1])} ${f(o[0])} ${f(o[1])})`; };
  const TOP = (x, y, z) => plane([x, y, z], [1, 0, 0], [0, 1, 0]);
  const FRONT = (x, y, z) => plane([x, y, z], [1, 0, 0], [0, 0, -1]);
  const SIDE = (x, y, z) => plane([x, y, z], [0, -1, 0], [0, 0, -1]);
  const rect = (t, w, h, r = 0, cls = 'face') => `<g transform="${t}"><rect class="${cls}" width="${w}" height="${h}" rx="${r}"/></g>`;
  // The sides of a box are one outline: the hull of its rounded plan at the bottom and top.
  // Drawing the front and side as two rounded rects leaves notches where they meet.
  const hull = pts => {
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const half = list => list.reduce((h, p) => { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); return h; }, []);
    const lo = half(pts), hi = half([...pts].reverse());
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  };
  const box = (x, y, z, w, d, h, r = 0, mod = '') => {
    const rr = Math.min(r, w / 2, d / 2), plan = [];
    [[x + w - rr, y + d - rr, 0], [x + rr, y + d - rr, 90], [x + rr, y + rr, 180], [x + w - rr, y + rr, 270]].forEach(([cx, cy, a0]) => {
      for (let i = 0; i <= (rr ? 8 : 0); i++) { const a = (a0 + i * 90 / 8) * Math.PI / 180; plan.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    });
    const pts = hull(plan.flatMap(([px, py]) => [P(px, py, z), P(px, py, z + h)]));
    const sides = `<path class="face${mod}" d="M${pts.map(([a, b]) => `${f(a)} ${f(b)}`).join('L')}Z"/>`;
    const ex = x + w - rr * (1 - Math.SQRT1_2), ey = y + d - rr * (1 - Math.SQRT1_2), [e1, e2] = [P(ex, ey, z), P(ex, ey, z + h)];
    const edge = rr < Math.min(w, d) * 0.3 ? `<path class="face${mod}" d="M${f(e1[0])} ${f(e1[1])}L${f(e2[0])} ${f(e2[1])}"/>` : '';
    return sides + edge + rect(TOP(x, y, z + h), w, d, rr, 'face top' + mod);
  };

  // Every figure sits on the same 160 by 100 plate, so they share one viewBox.
  const Z = 6;
  const flat = (inner, z = Z) => `<g transform="${TOP(0, 0, z)}">${inner}</g>`;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Raised parts drop in, the live part presses once, and ' slide' parts travel along x into place.
  const up = (x, y, w, d, r, h, top = '', z = Z, mod = '') => {
    const slide = mod.includes(' slide'), m = mod.replace(' slide', '');
    const part = box(x, y, z, w, d, h, r, m) + (top ? `<g transform="${TOP(x, y, z + h)}">${top}</g>` : '');
    const anim = slide ? 'slide' : z > Z ? 'float' : m.includes(' live') ? 'press' : '';
    return anim ? `<g class="${anim}" style="--d:${Math.min(60 + (z - Z) * 4, 260)}ms">${part}</g>` : part;
  };
  const R = (x, y, w, h, r = 0, c = 'detail') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const L = (x1, y1, x2, y2, c = 'detail') => `<path class="${c}" d="M${x1} ${y1}L${x2} ${y2}"/>`;
  const Pt = (d, c = 'detail') => `<path class="${c}" d="${d}"/>`;
  const O = (cx, cy, r, c = 'detail') => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const T = (x, y, s, size = 8, c = '') => `<text class="tx ${c}" x="${x}" y="${y}" font-size="${size}">${s.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
  const lines = (x, y, w, n, gap = 7) => Array.from({ length: n }, (_, i) => L(x, y + i * gap, x + (i === n - 1 && n > 1 ? w * 0.6 : w), y + i * gap)).join('');
  const star = (cx, cy, r, c) => Pt(Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * rr)} ${f(cy + Math.sin(a) * rr)}`;
  }).join('') + 'Z', c);
  const chev = (x, y) => Pt(`M${x} ${y}l4 4l4 -4`, 'stroke-live');
  const check = (x, y, k = 1) => Pt(`M${x} ${y}l${3 * k} ${3 * k}l${6 * k} ${-6 * k}`, 'stroke-live');
  const close = (x, y) => Pt(`M${x} ${y}l6 6M${x + 6} ${y}l-6 6`);
  const cap = (w, d, r) => R(2.5, 2.5, w - 5, d - 5, Math.max(r - 2, 1));
  const ticks = (from, to, step = 8) => { let t = ''; for (let u = from; u <= to; u += step) t += L(u, 0, u, (u - from) % (step * 5) ? 1.6 : 3); return t; };
  const grid = (cols, rows, x, y, w, h, gx, gy, live) => {
    let s = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += R(x + c * gx, y + r * gy, w, h, 1.5, live && live[0] === r && live[1] === c ? 'fill-live' : 'detail');
    return s;
  };

  const COMPONENTS = {
    'Accordion': () => flat(lines(22, 34, 104, 3)) +
      up(14, 8, 132, 16, 3, 3, T(8, 11, 'Shipping', 8, 'live') + chev(116, 6), Z, ' live') +
      up(14, 58, 132, 15, 3, 3, T(8, 10.5, 'Returns', 8) + Pt('M118 4.5l4 3l-4 3')) +
      up(14, 79, 132, 15, 3, 3, T(8, 10.5, 'Warranty', 8) + Pt('M118 4.5l4 3l-4 3')),
    'Alert': () => up(12, 18, 136, 64, 4, 5, R(0, 0, 4, 64, 2, 'fill-live') + O(17, 16, 6, 'stroke-live') + T(15.3, 19, '!', 8, 'live') + T(30, 19, 'Payment failed', 8) + lines(30, 34, 92, 3)),
    'Avatar': () => up(30, 38, 26, 26, 12, 6, T(6, 16, 'AB', 8) + O(21, 21, 3, 'fill-live'), Z, ' live') + up(52, 38, 26, 26, 12, 6, T(6, 16, 'CD', 8)) + up(74, 38, 26, 26, 12, 6, T(7, 16, 'EF', 8)) + up(96, 38, 26, 26, 12, 6, T(6, 16, '+4', 8)),
    'Badge': () => up(40, 34, 72, 30, 6, 5, T(10, 19, 'Inbox', 9)) + up(100, 28, 20, 14, 7, 6, T(7, 10, '3', 8, 'live'), Z + 5, ' live'),
    'Banner': () => flat(lines(16, 46, 128, 4, 10)) + up(6, 6, 148, 24, 4, 3, O(11, 12, 4, 'stroke-live') + T(20, 15, 'New: dark mode is here', 7.5) + close(134, 9)),
    'Breadcrumb': () => flat(T(14, 46, 'Home', 9) + T(42, 46, '/', 9) + T(52, 46, 'Docs', 9) + T(78, 46, '/', 9) + T(88, 46, 'Button', 9, 'live') + L(88, 50, 120, 50, 'stroke-live') + lines(14, 68, 120, 2, 9)),
    'Button': () => flat(lines(20, 84, 60, 1) + Pt('M128 70l0 12l3 -3l3 5l2 -1l-3 -5l4 0Z', 'fill-live')) + up(38, 30, 84, 34, 6, 10, cap(84, 34, 6) + T(29, 21, 'Save', 11, 'live'), Z, ' live'),
    'Button group': () => up(24, 36, 38, 28, 4, 8, T(10, 17, 'Day', 8)) + up(62, 36, 38, 28, 4, 4, T(6, 17, 'Week', 8, 'live'), Z, ' live') + up(100, 36, 38, 28, 4, 8, T(4, 17, 'Month', 8)),
    'Calendar': () => up(18, 8, 124, 84, 5, 4, T(8, 13, 'December', 8) + Pt('M96 7l-3 3l3 3M108 7l3 3l-3 3') + grid(7, 5, 8, 20, 12, 9, 16, 12, [2, 4])),
    'Card': () => up(22, 10, 116, 80, 6, 6, R(8, 8, 100, 38, 4) + Pt('M8 46L40 22L58 34L78 18L108 42') + O(92, 18, 4) + T(8, 58, 'Card title', 9) + lines(8, 64, 90, 2, 6) + R(70, 68, 38, 8, 2, 'fill-live')),
    'Carousel': () => flat(O(72, 93, 2.5) + O(80, 93, 2.5, 'fill-live') + O(88, 93, 2.5)) +
      up(6, 22, 40, 56, 4, 4, lines(6, 30, 28, 2)) + up(60, 14, 40, 70, 6, 10, R(6, 6, 28, 24, 3) + lines(6, 40, 28, 3), Z, ' live') + up(114, 22, 40, 56, 4, 4, lines(6, 30, 28, 2)),
    'Checkbox': () => flat(T(42, 32, 'Email', 9, 'live') + T(42, 56, 'SMS', 9) + T(42, 80, 'Push', 9)) +
      up(20, 22, 14, 14, 2, 4, check(3, 7), Z, ' live') + up(20, 46, 14, 14, 2, 4) + up(20, 70, 14, 14, 2, 4),
    'Chip': () => up(6, 40, 52, 18, 9, 4, T(8, 12, 'Design', 7.5) + close(39, 6)) + up(62, 40, 42, 18, 9, 4, T(8, 12, 'Code', 7.5, 'live') + close(29, 6), Z, ' live') + up(108, 40, 42, 18, 9, 4, T(8, 12, 'Docs', 7.5) + close(29, 6)),
    'Color picker': () => flat(R(14, 86, 30, 8, 2, 'fill-live') + T(50, 93, '#3A3833', 7)) +
      up(14, 10, 96, 70, 4, 3, grid(6, 4, 6, 6, 12, 12, 15, 15, null) + R(49, 19, 16, 16, 3, 'stroke-live')) +
      up(118, 10, 14, 70, 4, 3, R(3, 6, 8, 58, 3)) + up(114, 36, 22, 8, 2, 5, '', Z + 3, ' live'),
    'Combobox': () => up(20, 10, 120, 20, 4, 4, T(8, 13, 'Comb', 9) + L(33, 5, 33, 15, 'stroke-live caret') + chev(104, 8)) +
      up(20, 40, 120, 52, 4, 3, R(4, 4, 112, 13, 3, 'stroke-live') + T(9, 13, 'Combobox', 8, 'live') + T(9, 30, 'Command palette', 8) + T(9, 45, 'Context menu', 8), Z + 4),
    'Command palette': () => up(14, 8, 132, 84, 6, 5, T(10, 14, '>', 9, 'live') + T(20, 14, 'theme', 9) + L(8, 21, 124, 21) + R(6, 27, 120, 14, 3, 'stroke-live') + T(12, 37, 'Toggle theme', 8, 'live') + T(110, 37, 't', 8) + T(12, 55, 'Open graph', 8) + T(110, 55, 'g', 8) + T(12, 71, 'Search', 8) + T(110, 71, '/', 8)),
    'Context menu': () => flat(lines(14, 18, 120, 4, 10)) +
      up(60, 46, 72, 46, 4, 4, T(8, 12, 'Cut', 8) + R(3, 16, 66, 11, 2, 'stroke-live') + T(8, 24, 'Copy', 8, 'live') + T(8, 38, 'Paste', 8), Z + 10) +
      flat(Pt('M0 0l0 14l4 -4l4 7l3 -1.5l-4 -7l6 0Z', 'fill-live'), Z + 16).replace('<path', '<path transform="translate(46 30)"'),
    'Data table': () => flat(grid(1, 4, 15, 34, 8, 8, 0, 16, null) + L(32, 38, 80, 38) + L(32, 54, 74, 54) + L(32, 70, 84, 70) + L(32, 86, 70, 86) + R(10, 47, 140, 14, 2, 'stroke-live') + check(16, 54, 0.6)) +
      up(10, 10, 140, 18, 2, 4, R(5, 5, 8, 8, 1.5) + T(22, 12, 'Name', 7.5) + T(82, 12, 'Status', 7.5) + Pt('M128 7l3 4l3 -4')) +
      flat([34, 50, 66, 82].map((y, i) => R(92, y, 26, 8, 4, i === 1 ? 'fill-live' : 'detail')).join('')),
    'Date picker': () => up(14, 8, 92, 20, 4, 4, T(8, 13, '12/18/2026', 8.5) + R(74, 5, 10, 10, 2)) +
      up(14, 36, 92, 58, 4, 3, grid(7, 4, 6, 8, 8, 8, 11.5, 12, [2, 4]), Z + 4),
    'Dialog': () => flat(lines(14, 16, 120, 6, 13)) +
      up(30, 22, 100, 60, 6, 5, T(10, 16, 'Delete file?', 9) + lines(10, 27, 70, 2) + R(30, 41, 31, 13, 3) + T(34.5, 50, 'Cancel', 6) + R(64, 41, 31, 13, 3, 'fill-live') + T(68.5, 50, 'Delete', 6, 'on-live'), Z + 14),
    'Disclosure': () => flat(chev(16, 28) + T(30, 34, 'Details', 10, 'live') + L(20, 42, 20, 84) + lines(32, 50, 104, 4, 9)),
    'Divider': () => flat(lines(16, 18, 120, 3) + lines(16, 66, 120, 3)) + up(10, 48, 140, 3, 1, 2, '', Z, ' live'),
    'Drawer': () => flat(lines(12, 16, 64, 6, 12)) +
      up(88, 2, 68, 96, 4, 8, T(8, 14, 'Filters', 9) + close(52, 8) + lines(8, 30, 50, 5, 9) + R(8, 76, 52, 12, 3, 'fill-live') + T(20, 84.5, 'Apply', 7, 'on-live'), Z + 4),
    'Dropdown menu': () => up(16, 10, 62, 20, 4, 5, T(8, 13, 'Options', 8.5) + chev(48, 8)) +
      up(16, 38, 86, 52, 4, 3, T(8, 13, 'Rename', 8) + R(3, 19, 80, 12, 2, 'stroke-live') + T(8, 28, 'Duplicate', 8, 'live') + L(4, 36, 82, 36) + T(8, 47, 'Delete', 8), Z + 5),
    'Empty state': () => flat(R(14, 8, 132, 86, 8, 'dashed') + T(46, 62, 'Nothing here yet', 8)) + up(68, 20, 24, 24, 3, 14) + up(58, 72, 44, 13, 3, 3, T(9, 9, 'Create', 7, 'live'), Z, ' live'),
    'File upload': () => flat(R(16, 14, 128, 74, 8, 'dashed') + Pt('M80 64l0 -16m-7 7l7 -7l7 7', 'stroke-live') + T(52, 78, 'Drop files here', 8)) +
      up(66, 24, 24, 30, 2, 3, lines(5, 8, 14, 3, 5), Z + 26, ' live'),
    'Form field': () => flat(T(18, 20, 'Email', 8.5) + T(18, 80, 'We never share it', 7)) + up(16, 32, 128, 26, 4, 5, T(8, 16, 'name@site.com', 8.5) + L(76, 8, 76, 19, 'stroke-live caret'), Z, ' live'),
    'Header': () => flat(lines(16, 44, 128, 5, 10)) + up(4, 4, 152, 24, 3, 5, R(8, 7, 10, 10, 2, 'fill-live') + T(26, 15, 'Docs', 8, 'live') + L(26, 19, 44, 19, 'stroke-live') + T(52, 15, 'Blog', 8) + T(78, 15, 'About', 8) + R(110, 6, 34, 12, 3) + T(114.5, 14.5, 'Sign in', 6)),
    'Icon': () => {
      const g = [O(13, 13, 7), R(6, 6, 14, 14, 2), Pt('M13 5L21 20L5 20Z'), star(13, 13, 8), Pt('M13 6v14M6 13h14', 'stroke-live'), check(7, 13), O(13, 13, 7) + O(13, 13, 2.5), Pt('M6 18h14M8 18V11a5 5 0 0 1 10 0v7'), Pt('M6 9l7 -4l7 4v10H6Z')];
      let s = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += up(26 + c * 38, 6 + r * 31, 26, 26, 4, r === 1 && c === 1 ? 8 : 4, g[r * 3 + c], Z, r === 1 && c === 1 ? ' live' : '');
      return s;
    },
    'Icon button': () => flat(R(50, 76, 60, 12, 3) + T(60, 85, 'Favorite', 7)) + up(56, 22, 48, 40, 8, 12, cap(48, 40, 8) + star(24, 20, 10, 'stroke-live'), Z, ' live'),
    'Input': () => flat(T(16, 21, 'Label', 8)) + up(14, 34, 132, 30, 5, 6, T(10, 19, 'hello wor', 10) + L(64, 9, 64, 22, 'stroke-live caret'), Z, ' live'),
    'Kbd': () => flat(T(76, 54, '+', 10)) + up(30, 30, 40, 40, 6, 14, cap(40, 40, 6) + T(13, 26, '⌘', 14)) + up(88, 30, 40, 40, 6, 8, cap(40, 40, 6) + T(15, 26, 'K', 14, 'live'), Z, ' live'),
    'Link': () => flat(lines(14, 24, 130, 2, 9) + T(14, 58, 'Read the guide', 10, 'live') + L(14, 62, 98, 62, 'stroke-live') + Pt('M104 55h7m-3 -3l3 3l-3 3', 'stroke-live') + lines(14, 80, 130, 2, 9)),
    'List': () => up(16, 8, 128, 84, 4, 3, Array.from({ length: 5 }, (_, i) => O(10, 12 + i * 16, 2.5, i ? 'detail' : 'fill-live') + L(20, 12 + i * 16, i % 2 ? 80 : 104, 12 + i * 16) + (i < 4 ? L(6, 20 + i * 16, 122, 20 + i * 16) : '')).join('')),
    'Listbox': () => up(30, 8, 100, 84, 4, 4, T(10, 17, 'Small', 8) + R(4, 24, 92, 14, 3, 'stroke-live') + T(10, 34, 'Medium', 8, 'live') + check(80, 31) + T(10, 51, 'Large', 8) + T(10, 68, 'Extra large', 8)),
    'Menu bar': () => up(6, 8, 148, 18, 3, 4, T(8, 12, 'File', 8) + R(28, 3, 24, 12, 2, 'stroke-live') + T(32, 12, 'Edit', 8, 'live') + T(60, 12, 'View', 8) + T(86, 12, 'Help', 8)) +
      up(28, 34, 68, 54, 4, 3, T(8, 13, 'Undo', 8) + T(8, 27, 'Redo', 8) + L(4, 34, 64, 34) + T(8, 46, 'Find', 8), Z + 4),
    'Navigation': () => flat(lines(68, 16, 76, 6, 13)) +
      up(8, 6, 50, 88, 4, 4, ['Home', 'Docs', 'Blog', 'About'].map((t, i) => (i === 1 ? R(5, 6 + i * 18, 40, 13, 2, 'fill-live') : '') + T(10, 15.5 + i * 18, t, 7.5, i === 1 ? 'on-live' : '')).join('')),
    'Number input': () => up(30, 34, 100, 30, 5, 6, T(12, 19, '42', 11, 'live'), Z, ' live') + up(84, 39, 16, 20, 3, 3, T(5, 14, '-', 11), Z + 6) + up(106, 39, 16, 20, 3, 3, T(4, 14, '+', 11), Z + 6),
    'Pagination': () => ['‹', '1', '2', '3', '…', '9', '›'].map((t, i) => up(6 + i * 22, 40, 18, 20, 4, t === '2' ? 3 : 6, T(t.length > 1 || t === '…' ? 5 : 6.5, 13.5, t, 8, t === '2' ? 'live' : ''), Z, t === '2' ? ' live' : '')).join(''),
    'Popover': () => up(18, 58, 44, 20, 4, 6, T(8, 13, 'Share', 8.5)) +
      up(60, 14, 84, 52, 5, 4, T(10, 16, 'Share link', 8.5) + R(10, 24, 64, 12, 3) + T(14, 32.5, 'bible.link/x', 6.5) + R(10, 41, 30, 8, 2, 'fill-live'), Z + 14),
    'Progress': () => flat(T(14, 78, 'Uploading… 64%', 8)) + up(14, 42, 132, 14, 7, 4, `<rect class="fill-live" width="84" height="14" rx="7">${still ? '' : '<animate attributeName="width" values="14;84" keyTimes="0;1" dur="0.9s" calcMode="spline" keySplines="0.22 1 0.36 1"/>'}</rect>`),
    'Radio group': () => flat(T(42, 32, 'Daily', 9) + T(42, 56, 'Weekly', 9, 'live') + T(42, 80, 'Never', 9)) +
      up(20, 22, 14, 14, 7, 3) + up(20, 46, 14, 14, 7, 3, O(7, 7, 3, 'fill-live'), Z, ' live') + up(20, 70, 14, 14, 7, 3),
    'Rating': () => [0, 1, 2, 3, 4].map(i => up(12 + i * 28, 38, 24, 24, 4, i < 3 ? 6 : 3, star(12, 12, 8, i < 3 ? 'fill-live' : 'detail'))).join(''),
    'Search': () => up(14, 36, 132, 28, 14, 6, O(15, 13, 5, 'stroke-live') + L(19, 17, 23, 21, 'stroke-live') + T(30, 17, 'tokens', 9) + L(60, 8, 60, 20, 'stroke-live caret'), Z, ' live'),
    'Segmented control': () => up(14, 36, 132, 28, 6, 4, T(14, 17, 'Day', 8) + T(98, 17, 'Month', 8)) + up(58, 40, 44, 20, 4, 4, T(11, 13, 'Week', 8, 'live'), Z + 4, ' live'),
    'Select': () => flat(T(18, 25, 'Size', 8.5)) + up(16, 38, 128, 26, 5, 6, T(10, 17, 'Medium', 9) + chev(108, 11), Z, ' live'),
    'Skeleton': () => up(14, 14, 132, 72, 6, 4, O(16, 16, 9, 'skel') + R(32, 10, 60, 7, 3, 'skel') + R(32, 21, 40, 6, 3, 'skel') + R(8, 36, 116, 7, 3, 'skel') + R(8, 48, 116, 7, 3, 'skel') + R(8, 60, 70, 7, 3, 'skel')),
    'Slider': () => flat(T(14, 32, 'Volume', 8) + T(128, 32, '60', 8, 'live') + ticks(14, 146, 13.2).replace(/d="M([\d.]+) 0L([\d.]+) ([\d.]+)"/g, (m, a, b, h) => `d="M${a} 64L${b} ${f(64 + +h)}"`)) + up(14, 46, 132, 8, 4, 3, R(0, 0, 80, 8, 4, 'fill-live')) + up(84, 40, 20, 20, 10, 10, '', Z, ' live'),
    'Spinner': () => up(50, 20, 60, 60, 30, 4, O(30, 30, 20) + `<g>${Pt('M30 10A20 20 0 0 1 50 30', 'stroke-live wide')}${still ? '' : '<animateTransform attributeName="transform" type="rotate" from="0 30 30" to="360 30 30" dur="1.2s" repeatCount="indefinite"/>'}</g>` +
      Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, c = Math.cos(a), sn = Math.sin(a); return L(f(30 + c * 25), f(30 + sn * 25), f(30 + c * 27.5), f(30 + sn * 27.5)); }).join('')),
    'Stepper': () => flat(L(30, 50, 130, 50) + L(30, 50, 80, 50, 'stroke-live') + T(20, 76, 'Cart', 7) + T(68, 76, 'Ship', 7, 'live') + T(118, 76, 'Pay', 7)) +
      up(20, 40, 20, 20, 10, 6, check(5.5, 10), Z, ' live') + up(70, 40, 20, 20, 10, 6, T(7.5, 13.5, '2', 8, 'live'), Z, ' live') + up(120, 40, 20, 20, 10, 3, T(7.5, 13.5, '3', 8)),
    'Switch': () => flat(T(40, 86, 'Notifications', 8)) + up(40, 30, 80, 32, 16, 5, R(0, 0, 80, 32, 16, 'fill-live'), Z, ' live') + up(84, 32, 34, 28, 14, 8, '', Z + 5, ' slide'),
    'Table': () => flat(R(10, 10, 140, 80, 4) + [44, 60, 76].map(y => L(10, y, 150, y)).join('') + L(60, 28, 60, 90) + L(110, 28, 110, 90) + [0, 1, 2, 3].map(i => lines(16, 38 + i * 16, 34, 1) + lines(66, 38 + i * 16, 34, 1)).join('')) +
      up(10, 10, 140, 18, 2, 3, T(6, 12, 'Token', 7) + T(56, 12, 'Value', 7) + T(106, 12, 'Use', 7)),
    'Tabs': () => flat(L(14, 32, 146, 32) + L(14, 32, 54, 32, 'stroke-live') + lines(14, 46, 120, 4, 10)) +
      up(14, 14, 40, 18, 3, 6, T(9, 12, 'Code', 8, 'live'), Z, ' live') + up(56, 14, 40, 18, 3, 3, T(6, 12, 'Design', 8)) + up(98, 14, 40, 18, 3, 3, T(9, 12, 'Docs', 8)),
    'Tag': () => up(12, 40, 46, 16, 3, 4, O(7, 8, 2.5, 'fill-live') + T(13, 11, 'stable', 7, 'live'), Z, ' live') + up(62, 40, 40, 16, 3, 4, O(7, 8, 2.5) + T(13, 11, 'beta', 7)) + up(106, 40, 44, 16, 3, 4, O(7, 8, 2.5) + T(13, 11, 'alpha', 7)),
    'Textarea': () => flat(T(16, 12, 'Notes', 8)) + up(14, 24, 132, 66, 5, 4, lines(10, 14, 110, 5, 9) + Pt('M118 62l8 -8M122 64l4 -4'), Z, ' live'),
    'Toast': () => flat(lines(12, 14, 120, 5, 11)) +
      up(70, 62, 82, 28, 5, 5, O(13, 14, 6, 'stroke-live') + check(9.5, 14) + T(24, 17, 'Saved', 8.5) + T(56, 17, 'Undo', 7, 'live'), Z + 10),
    'Toggle button': () => up(24, 34, 36, 34, 5, 4, cap(36, 34, 5) + T(13, 23, 'B', 13, 'live'), Z, ' live') + up(64, 34, 36, 34, 5, 10, cap(36, 34, 5) + T(15, 23, 'I', 13)) + up(104, 34, 36, 34, 5, 10, cap(36, 34, 5) + T(13, 23, 'U', 13) + L(12, 26, 24, 26)),
    'Toolbar': () => up(10, 36, 140, 28, 5, 4, R(8, 8, 12, 12, 2) + T(11.5, 17.5, 'B', 8) + R(26, 8, 12, 12, 2, 'fill-live') + T(30, 17.5, 'I', 8, 'on-live') + R(44, 8, 12, 12, 2) + T(47.5, 17.5, 'U', 8) + L(64, 6, 64, 22) +
      R(72, 8, 12, 12, 2) + L(75, 11.5, 81, 11.5) + L(75, 14, 79, 14) + L(75, 16.5, 81, 16.5) + R(90, 8, 12, 12, 2) + L(93, 11.5, 99, 11.5) + L(95, 14, 99, 14) + L(93, 16.5, 99, 16.5) + L(110, 6, 110, 22) +
      R(118, 8, 12, 12, 2) + Pt('M121 17l3 -3m-1 -2l1.5 -1.5a1.8 1.8 0 0 1 2.5 2.5l-1.5 1.5m-3 1l-1.5 1.5a1.8 1.8 0 0 0 2.5 2.5l1.5 -1.5')),
    'Tooltip': () => up(56, 58, 48, 22, 4, 7, T(12, 14, 'Copy', 8.5)) + up(50, 22, 60, 18, 4, 3, T(8, 12, 'Copy link', 7.5, 'live'), Z + 18, ' live'),
    'Tree view': () => up(14, 6, 132, 88, 4, 3, chev(8, 12) + T(20, 18, 'src', 8) + L(12, 22, 12, 78) + T(24, 34, 'components', 8) + L(28, 38, 28, 54) + R(36, 44, 66, 12, 2, 'stroke-live') + T(40, 53, 'Button.tsx', 8, 'live') + chev(12, 62) + T(24, 70, 'tokens', 8) + T(36, 84, 'color.json', 8) + L(28, 74, 28, 82) + L(28, 82, 33, 82) + L(28, 50, 33, 50)),
    'Visually hidden': () => flat(lines(14, 52, 120, 4, 10)) + up(20, 12, 120, 24, 4, 3, T(10, 15, 'Skip to content', 8.5, 'live'), Z + 8, ' ghost'),
  };

  const cards = () => {
    let s = up(20, 14, 120, 80, 4, 4);
    for (let i = 0; i < 5; i++) {
      const y = 24 + i * 13, live = i === 4 ? ' live' : '';
      s += up(28, y, 104, 3, 1, 24, '', Z + 4, live) + up(30 + i * 19, y, 16, 3, 1, 7, '', Z + 28, live) +
        `<g transform="${FRONT(30 + i * 19, y + 3, Z + 35)}">${T(5, 6, 'ABCDE'[i], 6, i === 4 ? 'live' : '')}</g>`;
    }
    return s;
  };

  const PARTS = {
    'start': () => up(26, 20, 108, 66, 3, 6) + up(30, 22, 100, 62, 3, 12, T(10, 20, 'The Design', 9) + T(10, 32, 'System Bible', 9) + R(82, 0, 6, 40, 1, 'fill-live'), Z + 6) +
      `<g transform="${FRONT(30, 84, Z + 18)}">${[3, 6, 9].map(y => L(4, y, 96, y)).join('')}</g>` +
      `<g transform="${SIDE(130, 84, Z + 18)}">${[3, 6, 9].map(y => L(4, y, 58, y)).join('')}</g>`,
    'new-in-2026': () => up(46, 24, 68, 56, 4, 26, cap(68, 56, 4) + T(10, 16, '2026', 8) + T(14, 42, 'NEW', 14, 'live') + lines(10, 48, 46, 1) + star(56, 13, 5, 'fill-live'), Z, ' live') + flat(star(26, 80, 4) + star(132, 30, 3)),
    'worked-example': () => flat(T(20, 96, 'request → adoption', 7)) + COMPONENTS['Combobox'](),
    'foundations': () => up(30, 20, 100, 60, 4, 4, [0, 1, 2, 3, 4].map(i => R(10 + i * 17, 40, 13, 14, 2, i === 2 ? 'fill-live' : 'detail')).join('')) +
      up(30, 20, 100, 60, 4, 4, T(10, 54, 'Aa', 16) + lines(40, 46, 50, 2, 7), Z + 24) +
      up(30, 20, 100, 60, 4, 4, [4, 8, 12, 18, 26].map((w, i, a) => R(10 + a.slice(0, i).reduce((s, v) => s + v + 6, 0), 20, w, 20, 1)).join(''), Z + 48, ' live'),
    'components': () => {
      const g = [O(18, 16, 6), R(8, 11, 20, 10, 5), check(11, 16), lines(8, 11, 20, 3, 5), star(18, 16, 7, 'stroke-live'), R(8, 9, 20, 14, 2)];
      return [8, 14, 6, 12, 18, 4].map((h, i) => up(16 + (i % 3) * 44, 14 + Math.floor(i / 3) * 40, 36, 32, 4, h, g[i], Z, i === 4 ? ' live' : '')).join('');
    },
    'component-a-z': cards,
    'composition': () => up(20, 20, 120, 60, 6, 6, R(8, 8, 46, 44, 4, 'dashed') + R(64, 8, 48, 20, 4, 'dashed') + R(64, 32, 48, 20, 4, 'dashed')) +
      up(28, 28, 46, 44, 4, 6, '', Z + 26) + up(84, 28, 48, 20, 4, 4, '', Z + 18, ' live') + up(84, 52, 48, 20, 4, 4, '', Z + 30),
    'testing': () => up(16, 14, 96, 74, 4, 4, [0, 1, 2].map(i => check(12, 17 + i * 16, 0.7) + lines(24, 14 + i * 16, 56, 1)).join('') + T(10, 64, '3 passed', 7, 'live')) +
      up(118, 34, 30, 26, 4, 10, '', Z, ' live'),
    'design-to-code': () => flat(L(74, 50, 86, 50, 'stroke-live')) +
      up(10, 16, 64, 68, 4, 4, R(8, 8, 48, 30, 3) + lines(8, 48, 40, 2)) +
      up(86, 16, 64, 68, 4, 4, T(8, 14, '<Button', 7) + T(14, 26, 'size="md"', 7) + T(8, 38, '/>', 7)) +
      up(66, 40, 28, 16, 3, 4, T(6, 10.5, 'token', 6, 'live'), Z + 20, ' live'),
    'architectures': () => flat(L(50, 50, 59, 50, 'stroke-live') + Pt('M56 47l3 3l-3 3', 'stroke-live') + L(100, 50, 109, 50, 'stroke-live') + Pt('M106 47l3 3l-3 3', 'stroke-live')) +
      up(10, 30, 40, 40, 4, 6, T(6, 23, 'tokens', 7, 'live'), Z, ' live') + up(60, 30, 40, 40, 4, 14, T(4, 23, 'packages', 7)) + up(110, 30, 40, 40, 4, 22, T(10, 23, 'apps', 7)),
    'governance': () => up(12, 14, 92, 74, 3, 2, T(8, 14, 'RFC 012', 8) + lines(8, 24, 72, 3, 8) + R(8, 52, 48, 14, 2, 'stroke-live') + T(12.5, 62, 'APPROVED', 7, 'live')) +
      up(114, 36, 32, 32, 4, 8, '', Z, ' live') + up(122, 44, 16, 16, 8, 18, '', Z + 8),
    'decisions': () => flat(Pt('M20 80L60 50L110 28', 'stroke-live') + Pt('M60 50L122 76', 'dashed')) +
      up(10, 70, 20, 20, 10, 4) + up(100, 12, 30, 24, 4, 10, T(11, 15.5, 'A', 9, 'live'), Z, ' live') + up(112, 64, 30, 24, 4, 6, T(11, 15.5, 'B', 9)) + flat(T(76, 30, 'ship', 6.5) + T(84, 74, 'wait', 6.5)),
    'playbooks': () => up(30, 8, 100, 86, 4, 4, [0, 1, 2, 3].map(i => R(10, 17 + i * 16, 10, 10, 2, i < 2 ? 'stroke-live' : 'detail') + (i < 2 ? check(12, 22 + i * 16, 0.65) : '') + L(28, 22 + i * 16, i % 2 ? 68 : 86, 22 + i * 16)).join('')) +
      up(62, 4, 36, 10, 3, 6, '', Z + 4),
    'strategy': () => flat(L(14, 84, 146, 84) + [0, 1, 2, 3].map(i => L(29 + i * 32, 82, 29 + i * 32, 86) + T(23 + i * 32, 95, 'Q' + (i + 1), 7)).join('')) +
      [6, 12, 20, 30].map((h, i) => up(20 + i * 32, 30, 18, 40, 3, h, '', Z, i === 3 ? ' live' : '')).join(''),
    'agentic': () => up(20, 20, 120, 60, 6, 10, T(10, 18, '>', 9, 'live') + T(20, 18, 'make it', 9) + T(20, 31, 'agent-ready', 9) + R(84, 23.5, 5, 9, 0, 'fill-live caret') + lines(10, 44, 90, 2)) +
      up(122, 6, 20, 20, 10, 6, '', Z + 24, ' live'),
    'reference': () => [40, 34, 44, 30, 38, 42, 28, 36].map((h, i) => up(16 + i * 16, 30, 12, 40, 2, h, '', Z, i === 5 ? ' live' : '') +
      `<g transform="${FRONT(16 + i * 16, 70, Z + h)}">${L(3, 6, 9, 6)}${L(3, h - 6, 9, h - 6)}</g>`).join(''),
  };

  const cache = {};
  const plate = box(0, 0, 0, 160, 100, Z, 8) +
    `<g transform="${FRONT(0, 100, Z)}">${ticks(12, 148)}</g><g transform="${SIDE(160, 100, Z)}">${ticks(12, 88)}</g>`;
  const svg = inner => `<svg class="iso" viewBox="-92 -48 236 182" aria-hidden="true">${plate}${inner}</svg>`;
  window.ISO = { f, P, TOP, FRONT, SIDE, box, R, L, Pt, O, T, lines, chev, check, close, cap, ticks };
  window.FIGURES = {
    // Components use their own figure. Parts use theirs, and sections borrow their part's.
    get(kind, name, part) {
      const key = kind === 'component' && COMPONENTS[name] ? 'c:' + name : 'p:' + part;
      if (!(key in cache)) {
        const make = kind === 'component' && COMPONENTS[name] ? COMPONENTS[name] : PARTS[part];
        cache[key] = make ? svg(make()) : '';
      }
      return cache[key];
    },
  };
})();
