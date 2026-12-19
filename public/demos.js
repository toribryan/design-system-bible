// Working isometric figures for Component A–Z pages: each one is the component itself, operable by pointer and keyboard,
// announcing what it just did to screen readers. Drawn with the kit figures.js exposes as window.ISO.
(() => {
  const K = window.ISO;
  if (!K) return;
  const { P, TOP, FRONT, SIDE, box, R, L, Pt, O, T, lines, chev, check, close, cap, ticks } = K;
  const Z = 6, W = 200, D = 120;
  // The type scale every figure draws from.
  const TY = { micro: 6.5, small: 7.5, body: 8.5, title: 10, display: 12 };
  const plate = box(0, 0, 0, W, D, Z, 8) +
    `<g transform="${FRONT(0, D, Z)}">${ticks(12, W - 12)}</g><g transform="${SIDE(W, D, Z)}">${ticks(12, D - 12)}</g>`;
  const flat = inner => `<g transform="${TOP(0, 0, Z)}">${inner}</g>`;
  // Glyphs drawn on a face. Wide shapes turn into L's and plus signs under the projection; these proportions read true.
  const G = {
    chev: (cx, cy, dir = 'down', c = 'stroke-live') => {
      const w = 2.2, h = 2.5, d = { down: `M${cx - w} ${cy - h}L${cx} ${cy + h}L${cx + w} ${cy - h}`, up: `M${cx - w} ${cy + h}L${cx} ${cy - h}L${cx + w} ${cy + h}`,
        right: `M${cx - h} ${cy - w}L${cx + h} ${cy}L${cx - h} ${cy + w}`, left: `M${cx + h} ${cy - w}L${cx - h} ${cy}L${cx + h} ${cy + w}` }[dir];
      return Pt(d, c);
    },
    x: (cx, cy, c = 'stroke-live') => Pt(`M${cx - 3} ${cy - 3}L${cx + 3} ${cy + 3}M${cx + 3} ${cy - 3}L${cx - 3} ${cy + 3}`, c),
    check: (cx, cy, c = 'stroke-live') => Pt(`M${cx - 2.2} ${cy - 0.5}l1.5 3l3 -6`, c),
  };
  const ring = (x, y, w, d, r = 0) => R(x - 3, y - 3, w + 6, d + 6, r + 2, 'dashed');
  // A clickable flat row, drawn in whatever plane it sits in: hover tints it, down presses it, ring marks keyboard focus.
  const row = (act, x, y, w, d, inner, { down = false, ring: focus = false, r = 2 } = {}) =>
    `<g class="hit flatrow${down ? ' down' : ''}" data-act="${act}"><rect class="hl" x="${x}" y="${y}" width="${w}" height="${d}" rx="${r}"/>${inner}${focus ? ring(x, y, w, d, r) : ''}</g>`;
  // A raised part. With an act it is pressable; down plays the press once on this render.
  const part = (x, y, z, w, d, h, r, top = '', { mod = '', act = '', down = false, ring = false } = {}) =>
    `<g${act ? ` class="hit${down ? ' down' : ''}" data-act="${act}"` : ''}>${box(x, y, z, w, d, h, r, mod)}` +
    `<g transform="${TOP(x, y, z + h)}">${top}${ring ? R(-3, -3, w + 6, d + 6, r + 2, 'dashed') : ''}</g></g>`;

  const DEMOS = {
    'Accordion': {
      label: 'An accordion with three sections. Click a header to open it, or use the up and down arrows and Enter.',
      items: ['Shipping', 'Returns', 'Warranty'],
      init: () => ({ open: 0, focus: 0, kb: false }),
      draw(s) {
        let y = s.open < 0 ? 24 : 11.5, out = '';
        this.items.forEach((name, i) => {
          const open = s.open === i, act = 'i' + i;
          out += part(16, y, Z, 168, 20, 5, 3,
            T(8, 13, name, TY.body, open ? 'live' : '') + G.chev(156, 10, open ? 'up' : 'down', open ? 'stroke-live' : 'detail'),
            { mod: open ? ' live' : '', act, down: s.pressed === act, ring: s.kb && s.focus === i });
          y += 20;
          if (open) { out += flat(lines(24, y + 7, 140, 3, 6)); y += 25; }
          y += 6;
        });
        return out;
      },
      act(s, a) {
        if (!a.startsWith('i')) return;
        const i = +a[1];
        s.open = s.open === i ? -1 : i;
        s.focus = i;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowDown' || k === 'ArrowUp') s.focus = (s.focus + (k === 'ArrowDown' ? 1 : 2)) % 3;
        else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : 2;
        else if (k === 'Enter' || k === ' ') this.act(s, 'i' + s.focus);
        else return false;
        s.kb = true;
      },
      read(s) {
        const state = s.open < 0 ? 'all closed' : `${this.items[s.open].toLowerCase()} open · 1 of 3`;
        return s.kb ? `${state} · focus ${this.items[s.focus].toLowerCase()}` : state;
      },
    },

    'Alert': {
      label: 'A payment form whose Pay button fails and shows an alert with a next step. Click Pay or press Enter, click Retry in the alert, and close it with its close button or Escape.',
      init: () => ({ tone: '', tries: 0, note: 'no alert' }),
      draw(s) {
        const bad = s.tone === 'danger', y0 = s.tone ? 15 : 34, ay = y0 + 18, fy = s.tone ? ay + 36 : y0 + 16;
        let out = flat(T(16, y0 + 8, 'Checkout', TY.title, 'live') + T(16, fy + 8, 'Card number', TY.small) +
          R(16, fy + 14, 118, 22, 3) + T(24, fy + 28, '4242 4242 4242', TY.body, 'live'));
        if (s.tone) {
          out += part(16, ay, Z, 168, 34, 3, 5,
            (bad ? R(0, 0, 3, 34, 1.5, 'fill-live') : '') + O(14, 11, 6, 'stroke-live') +
            (bad ? L(14, 7.5, 14, 11.8, 'stroke-live') + O(14, 14.4, 0.9, 'fill-live') : G.check(14, 11)) +
            T(26, 14, bad ? 'Card declined' : 'Payment sent', TY.body, 'live') +
            T(26, 27, bad ? 'Use another card.' : 'A receipt is on its way.', TY.small));
          if (bad) out += part(124, ay + 15, Z + 3, 36, 14, 5, 3, T(6, 10, 'Retry', TY.body, 'live'), { act: 'retry', down: s.pressed === 'retry' });
          out += part(164, ay + 5, Z + 3, 12, 12, 5, 3, G.x(6, 6, 'detail'), { act: 'x', down: s.pressed === 'x' });
        }
        return out + part(140, fy + 14, Z, 44, 22, 5, 4, T(14.9, 14, 'Pay', TY.body, 'live'),
          { mod: ' live', act: 'pay', down: s.pressed === 'pay', ring: s.kb });
      },
      act(s, a) {
        if (a === 'pay') {
          s.tries++;
          s.pressed = a;
          if (s.tone === 'success') { s.note = `paid already · try ${s.tries}`; return; }
          s.note = s.tone ? `declined again · same alert updated, not stacked · try ${s.tries}` : 'danger · role alert · announced at once · retry offered';
          s.tone = 'danger';
        } else if (a === 'retry') { s.tone = 'success'; s.note = 'success · role status · announced politely'; }
        else if (a === 'x') { s.tone = ''; s.note = 'dismissed · focus back on pay'; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'Enter' || k === ' ') this.act(s, 'pay');
        else if (k === 'Escape' && s.tone) this.act(s, 'x');
        else return false;
        s.kb = true;
      },
      read(s) { return s.note; },
    },

    'Avatar': {
      label: 'A group of five people showing three avatars and a +2 overflow. Click an avatar or +2, or use the left and right arrows and Enter to show everyone.',
      people: [['Ana Ruiz', 'AR', 'online', 1], ['Ben Cole', 'BC', 'away', 0], ['Cy Park', 'CP', '', 1], ['Dee Lin', 'DL', 'online', 0], ['Eli Moss', 'EM', '', 0]],
      init: () => ({ open: false, focus: 0 }),
      draw(s) {
        const n = s.open ? 5 : 3, x0 = (200 - 32 - n * 28) / 2, mid = t => 16 - t.length * 2.38;
        let out = '';
        for (let i = 0; i <= n; i++) {
          const foc = s.focus === i, act = i < n ? 'a' + i : 'more', cls = foc ? 'live' : '';
          let top;
          if (i === n) { const t = s.open ? 'Less' : '+2'; top = T(mid(t), 19, t, TY.body, cls); }
          else {
            const [, ini, st, img] = this.people[i];
            top = (img ? O(16, 13, 5) + Pt('M7 26a9 8 0 0 1 18 0') : T(mid(ini), 19, ini, TY.body, cls)) +
              (st ? O(26, 25, 4.5, 'face top') + O(26, 25, 2.8, st === 'online' ? 'fill-live' : 'stroke-live') : '');
          }
          out += part(x0 + i * 28, 34, Z, 32, 32, 4, 16, top, { mod: foc ? ' live' : '', act, down: s.pressed === act, ring: s.kb && foc });
        }
        const p = this.people[s.focus];
        return out + flat(p && s.focus < n ? T(x0, 92, p[0], TY.title, 'live') + T(x0, 104, p[2] ? p[2][0].toUpperCase() + p[2].slice(1) : 'Offline', TY.small)
          : T(x0, 92, s.open ? 'All 5 shown' : '2 more', TY.title, 'live') + T(x0, 104, s.open ? 'Show less' : 'Show everyone', TY.small));
      },
      act(s, a) {
        if (a === 'more') { s.open = !s.open; s.focus = s.open ? 5 : 3; }
        else if (a[0] === 'a') s.focus = +a[1];
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const n = s.open ? 5 : 3;
        if (k === 'ArrowRight' || k === 'ArrowLeft') s.focus = (s.focus + (k === 'ArrowRight' ? 1 : n)) % (n + 1);
        else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : n;
        else if ((k === 'Enter' || k === ' ') && s.focus === n) this.act(s, 'more');
        else return false;
        s.kb = true;
      },
      read(s) {
        const n = s.open ? 5 : 3, shown = s.open ? 'all 5 shown' : '3 shown · 2 behind +2';
        if (s.focus >= n) return `${shown} · focus on ${s.open ? 'show less' : 'show 2 more'}`;
        const [name, , st, img] = this.people[s.focus];
        return `${shown} · ${name.toLowerCase()} · ${st || 'offline'} · ${img ? 'photo' : 'initials fallback'}`;
      },
    },

    'Badge': {
      label: 'A notifications button with an unread count badge. Click Ping or press the up arrow to add messages, and click the bell or press Enter to read them.',
      adds: [1, 2, 9, 40, 70],
      init: () => ({ n: 3, step: 0, reads: 0 }),
      draw(s) {
        const txt = s.n > 99 ? '99+' : String(s.n), w = Math.max(14, txt.length * 4.2 + 8);
        let out = part(38, 30, Z, 60, 60, 6, 8,
          cap(60, 60, 8) + `<g transform="translate(30 30) scale(2) translate(-30 -30)">${Pt('M26 32.5h8M27.2 32.5v-4a2.8 2.8 0 0 1 5.6 0v4M29 34.5h2M30 25.7v-1', 'stroke-live')}</g>`,
          { act: 'bell', down: s.pressed === 'bell', ring: s.kb });
        if (s.n) out += part(92 - w / 2, 27, Z + 6, w, 14, 3, 7, R(0, 0, w, 14, 7, 'fill-live') + T((w - txt.length * 4.2) / 2, 9.6, txt, TY.small, 'on-live'));
        return out + part(114, 49, Z, 48, 22, 5, 4, T(14.5, 14, 'Ping', TY.body, 'live'), { act: 'ping', down: s.pressed === 'ping' });
      },
      act(s, a) {
        if (a === 'ping') s.n += this.adds[s.step++ % 5];
        else if (a === 'bell') { s.n = 0; s.reads++; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowUp') this.act(s, 'ping');
        else if (k === 'Enter' || k === ' ') this.act(s, 'bell');
        else return false;
        s.kb = true;
      },
      read(s) {
        if (!s.n) return `notifications, none unread · badge hidden · read ${s.reads} ${s.reads === 1 ? 'time' : 'times'}`;
        return `notifications, ${s.n} unread${s.n > 99 ? ' · badge shows 99+ · name keeps the real count' : ''}`;
      },
    },

    'Banner': {
      label: 'A maintenance banner above a two page app. Switch pages with the tabs or the left and right arrows, and close the banner with its close button or Escape; it stays closed on every page.',
      pages: ['Home', 'Billing'],
      init: () => ({ page: 0, shut: false, visits: 0 }),
      draw(s) {
        const y = s.shut ? 12 : 50;
        let out = '';
        if (!s.shut) out += part(12, 12, Z, 176, 22, 3, 5,
          Pt('M9 14.8L13 7.2L17 14.8Z', 'stroke-live') + L(13, 10.2, 13, 12.2, 'stroke-live') + O(13, 13.5, 0.55, 'fill-live') +
          T(24, 14, 'Maintenance Sunday', TY.body, 'live') + T(120, 14, 'Status', TY.body) + L(120, 16, 148.6, 16)) +
          part(168, 17, Z + 3, 12, 12, 5, 3, G.x(6, 6, 'detail'), { act: 'x', down: s.pressed === 'x' });
        this.pages.forEach((p, i) => {
          const on = s.page === i;
          out += part(12 + i * 52, y, Z, 46, 16, 5, 3, T((46 - p.length * 4.76) / 2, 11, p, TY.body, on ? 'live' : ''),
            { mod: on ? ' live' : '', act: 'p' + i, down: s.pressed === 'p' + i, ring: s.kb && on });
        });
        return out + flat(T(12, y + 32, this.pages[s.page], TY.title, 'live') + lines(12, y + 40, 164, s.shut ? 6 : 3, 8));
      },
      act(s, a) {
        if (a === 'x') s.shut = true;
        else if (a[0] === 'p') { s.page = +a[1]; s.visits++; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') this.act(s, 'p' + (1 - s.page));
        else if (k === 'Escape' && !s.shut) this.act(s, 'x');
        else return false;
        s.kb = true;
      },
      read(s) {
        const at = `${this.pages[s.page].toLowerCase()} · ${s.visits} ${s.visits === 1 ? 'visit' : 'visits'}`;
        return s.shut ? `${at} · banner closed · remembered under its key` : `${at} · banner shown first in the page`;
      },
    },

    'Breadcrumb': {
      label: 'A breadcrumb trail over a docs page. Click a crumb to go up, the page link to go deeper, or the ellipsis to expand a long trail; the left and right arrows move between links and Enter follows one.',
      names: ['Home', 'Docs', 'Forms', 'Inputs', 'Checkbox'],
      init: () => ({ depth: 2, full: false, focus: 0 }),
      stops(s) {
        const ids = [...Array(s.depth).keys()];
        const crumbs = s.depth > 3 && !s.full ? [0, 'more', s.depth - 1] : ids;
        return crumbs.concat(s.depth < 4 ? ['child'] : []);
      },
      draw(s) {
        const st = this.stops(s), cur = this.names[s.depth];
        let x = 8, trail = '';
        st.filter(c => c !== 'child').forEach(c => {
          const name = c === 'more' ? '…' : this.names[c], w = (c === 'more' ? 6 : name.length * 4.2) + 6, act = c === 'more' ? 'more' : 'c' + c;
          trail += row(act, x, 8, w, 14, T(x + 3, 17.6, name, TY.small) + (c === 'more' ? '' : L(x + 3, 19, x + w - 3, 19)),
            { down: s.pressed === act, ring: s.kb && st[s.focus] === c });
          trail += T(x + w + 2, 17.6, '/', TY.small);
          x += w + 6;
        });
        let out = part(12, 12, Z, 176, 96, 2, 6, trail + T(x + 3, 17.6, cur, TY.small, 'live') +
          T(8, 44, cur, TY.title, 'live') + lines(8, 54, 130, 2, 8));
        if (s.depth < 4) {
          const c = this.names[s.depth + 1], w = c.length * 4.76 + 30;
          out += part(20, 84, Z + 2, w, 16, 5, 3, T(8, 11, c, TY.body, 'live') + G.chev(w - 10, 8, 'right'),
            { act: 'child', down: s.pressed === 'child', ring: s.kb && st[s.focus] === 'child' });
        }
        return out;
      },
      act(s, a) {
        if (a === 'more') s.full = true;
        else if (a === 'child') { s.depth++; s.full = false; }
        else if (a[0] === 'c') { s.depth = +a[1]; s.full = false; }
        else return;
        s.pressed = a;
        s.focus = Math.min(s.focus, this.stops(s).length - 1);
      },
      key(s, k) {
        const st = this.stops(s), n = st.length;
        if (!n) return false;
        if (k === 'ArrowRight' || k === 'ArrowLeft') s.focus = (s.focus + (k === 'ArrowRight' ? 1 : n - 1)) % n;
        else if (k === 'Enter') { const c = st[s.focus]; this.act(s, typeof c === 'number' ? 'c' + c : c); }
        else return false;
        s.kb = true;
      },
      read(s) {
        const trail = this.names.slice(0, s.depth + 1).map(n => n.toLowerCase());
        const hidden = s.depth > 3 && !s.full ? ' · middle collapsed' : '';
        const f = s.kb ? this.stops(s)[s.focus] : null;
        const at = f == null ? '' : ` · focus ${f === 'more' ? 'more' : f === 'child' ? 'page link' : trail[f]}`;
        return `${trail.length} ${trail.length === 1 ? 'level' : 'levels'} · current ${trail[s.depth]}, not a link${hidden}${at}`;
      },
    },

    'Button group': {
      label: 'An attached split button: Save, plus an arrow that opens other ways to save. Click Save or press Enter; click the arrow or press the down arrow to open the menu, then Enter picks and Escape closes.',
      opts: ['Save as draft', 'Save and close'],
      init: () => ({ open: false, focus: 0, last: '', n: 0, note: '' }),
      draw(s) {
        let out = part(12, 12, Z, 176, 96, 2, 6, T(8, 18, 'Proposal', TY.title, 'live') + lines(8, 30, 110, 4, 8) +
          T(8, 84, s.last || 'Unsaved', TY.small, s.last ? 'live' : '') + (s.open ? R(80, 18, 88, 40, 5, 'dashed') : '')) +
          part(108, 82, Z + 2, 50, 22, 5, 4, T(15.5, 14, 'Save', TY.body, 'live'), { mod: ' live', act: 'save', down: s.pressed === 'save', ring: s.kb && !s.open }) +
          part(158, 82, Z + 2, 22, 22, 5, 4, G.chev(11, 11, 'down'), { mod: s.open ? ' live' : '', act: 'menu', down: s.pressed === 'menu' });
        if (!s.open) return out;
        return out + part(92, 30, Z + 26, 88, 40, 3, 5, this.opts.map((o, i) => {
          const on = s.focus === i, y = 4 + i * 16;
          return row('opt' + i, 4, y, 80, 16, (on ? R(4, y, 80, 16, 3, 'stroke-live') : '') + T(8, y + 11, o, TY.body, on ? 'live' : ''),
            { down: s.pressed === 'opt' + i, ring: s.kb && on, r: 3 });
        }).join(''));
      },
      act(s, a) {
        s.note = '';
        if (a === 'save') { s.open = false; s.last = 'Saved'; s.n++; }
        else if (a === 'menu') { s.open = !s.open; s.focus = 0; }
        else if (a.startsWith('opt')) { s.open = false; s.last = ['Saved as draft', 'Saved and closed'][+a[3]]; s.n++; }
        else { if (s.open) { s.open = false; s.note = 'menu closed by outside click'; } return; }
        s.pressed = a;
      },
      key(s, k) {
        if (s.open) {
          if (k === 'ArrowDown' || k === 'ArrowUp') s.focus = 1 - s.focus;
          else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : 1;
          else if (k === 'Enter' || k === ' ') this.act(s, 'opt' + s.focus);
          else if (k === 'Escape') { s.open = false; s.note = 'menu closed · focus back on the arrow'; }
          else return false;
        } else if (k === 'ArrowDown') this.act(s, 'menu');
        else if (k === 'Enter' || k === ' ') this.act(s, 'save');
        else return false;
        s.kb = true;
      },
      read(s) {
        if (s.open) return `menu open · ${this.opts[s.focus].toLowerCase()} · ${s.focus + 1} of 2`;
        return s.note || `${(s.last || 'unsaved').toLowerCase()} · ${s.n} ${s.n === 1 ? 'save' : 'saves'} · main action stays save`;
      },
    },

    'Button': {
      label: 'A Save button beside a project name field. Click it or press Enter to save; clicks during saving are blocked.',
      init: () => ({ phase: 'idle', saves: 0, blocked: 0 }),
      draw(s) {
        const face = s.phase === 'loading'
          ? '<circle class="stroke-live spin" cx="27" cy="11" r="5" stroke-dasharray="22 10"/>'
          : s.phase === 'saved' ? G.check(13.6, 11) + T(20.6, 14, 'Saved', TY.body, 'live') : T(17.5, 14, 'Save', TY.body, 'live');
        return part(12, 24, Z, 176, 72, 2, 6, T(8, 18, 'New project', TY.title, 'live') + T(8, 32, 'Project name', TY.small)) +
          part(20, 66, Z + 2, 100, 22, 3, 3, T(8, 14.5, 'Q3 roadmap', TY.body, 'live') + L(57, 5, 57, 17, 'stroke-live')) +
          part(126, 66, Z + 2, 54, 22, 5, 4, face, { mod: ' live', act: 'save', down: s.pressed === 'save', ring: s.kb });
      },
      act(s, a, redraw) {
        if (a !== 'save') return;
        if (s.phase === 'loading') { s.blocked++; return; }
        clearTimeout(s.t);
        s.phase = 'loading'; s.saves++; s.blocked = 0; s.pressed = a;
        s.t = setTimeout(() => {
          s.phase = 'saved'; redraw();
          s.t = setTimeout(() => { s.phase = 'idle'; redraw(); }, 1600);
        }, 1400);
      },
      key(s, k, redraw) {
        if (k !== 'Enter' && k !== ' ') return false;
        s.kb = true;
        this.act(s, 'save', redraw);
      },
      read(s) {
        if (s.phase === 'loading') return `saving · width held · ${s.blocked} extra ${s.blocked === 1 ? 'click' : 'clicks'} blocked`;
        if (s.phase === 'saved') return `saved · ${s.saves} total`;
        return s.saves ? `ready · ${s.saves} saved` : 'ready';
      },
    },

    'Calendar': {
      label: 'A month calendar for booking one day, with the week starting Monday. Click a day or the month arrows, or use the arrow keys, Page Up and Page Down for months, Home and End for the week, and Enter to pick.',
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      init: () => ({ f: new Date(2026, 11, 17), sel: '', note: '' }),
      draw(s) {
        const y0 = s.f.getFullYear(), m = s.f.getMonth(), lead = (new Date(y0, m, 1).getDay() + 6) % 7, days = new Date(y0, m + 1, 0).getDate();
        let grid = T(12, 14, `${this.months[m]} ${y0}`, TY.title, 'live') + 'MTWTFSS'.split('').map((c, i) => T(20 + i * 22, 29, c, TY.micro)).join('');
        for (let d = 1; d <= days; d++) {
          const i = lead + d - 1, x = 12 + (i % 7) * 22, y = 32 + ((i / 7) | 0) * 10.5;
          const on = s.sel === `${y0}-${m}-${d}`, off = d % 10 === 4, act = 'd' + d, tx = T(x + 10 - String(d).length * 1.82, y + 6.8, String(d), TY.micro, on ? 'on-live' : '');
          grid += row(act, x, y, 20, 9, (off ? `<g opacity="0.4">${R(x, y, 20, 9, 2)}${tx}${L(x + 4, y + 4.5, x + 16, y + 4.5)}</g>` : R(x, y, 20, 9, 2, on ? 'fill-live' : 'detail') + tx),
            { down: s.pressed === act, ring: s.kb && d === s.f.getDate() });
        }
        return part(12, 12, Z, 176, 96, 2, 6, grid) +
          part(140, 16, Z + 2, 14, 14, 5, 3, G.chev(7, 7, 'left'), { act: 'prev', down: s.pressed === 'prev' }) +
          part(162, 16, Z + 2, 14, 14, 5, 3, G.chev(7, 7, 'right'), { act: 'next', down: s.pressed === 'next' });
      },
      move(s, days, months = 0) {
        const y = s.f.getFullYear(), m = s.f.getMonth() + months;
        s.f = months ? new Date(y, m, Math.min(s.f.getDate(), new Date(y, m + 1, 0).getDate())) : new Date(y, s.f.getMonth(), s.f.getDate() + days);
      },
      pick(s) {
        const d = s.f.getDate();
        if (d % 10 === 4) { s.note = ' · unavailable, fully booked'; return; }
        s.sel = `${s.f.getFullYear()}-${s.f.getMonth()}-${d}`;
        s.note = ' · picked';
      },
      act(s, a) {
        s.note = '';
        if (a === 'prev' || a === 'next') this.move(s, 0, a === 'next' ? 1 : -1);
        else if (a[0] === 'd') { s.f = new Date(s.f.getFullYear(), s.f.getMonth(), +a.slice(1)); this.pick(s); }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        const dow = (s.f.getDay() + 6) % 7, step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -dow, End: 6 - dow }[k];
        if (step !== undefined) this.move(s, step);
        else if (k === 'PageUp' || k === 'PageDown') this.move(s, 0, k === 'PageDown' ? 1 : -1);
        else if (k === 'Enter' || k === ' ') this.pick(s);
        else return false;
        s.kb = true;
      },
      read(s) {
        const day = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][s.f.getDay()], [y, m, d] = s.sel.split('-');
        const picked = s.sel ? `${this.months[m].toLowerCase()} ${d}` : 'none';
        return `${day} ${this.months[s.f.getMonth()].toLowerCase()} ${s.f.getDate()} ${s.f.getFullYear()}${s.note} · picked ${picked}`;
      },
    },

    'Card': {
      label: 'Two project cards whose titles are stretched links, each with its own bookmark button. Click a card to open it or its bookmark to save it; the left and right arrows move between the four stops and Enter activates.',
      items: [['Checkout', '2 days ago'], ['Onboarding', 'Last week']],
      init: () => ({ open: -1, saved: [false, false], focus: 0, note: 'nothing open' }),
      draw(s) {
        return this.items.map(([t, m], i) => {
          const x = 12 + i * 92, on = s.open === i, c = 'c' + i, b = 'b' + i;
          return part(x, 12, Z, 84, 96, 3, 6,
            R(8, 8, 68, 40, 3) + Pt('M8 44L28 28L40 36L56 20L76 38') + O(62, 20, 3) + T(8, 62, t, TY.body, 'live') +
            (on ? L(8, 64.5, 8 + t.length * 4.76, 64.5, 'stroke-live') : '') + T(8, 74, m, TY.small),
            { mod: on ? ' live' : '', act: c, down: s.pressed === c, ring: s.kb && s.focus === i * 2 }) +
            part(x + 60, 84, Z + 3, 16, 16, 5, 3, Pt('M5 3.5h6v9.5l-3 -2.5l-3 2.5Z', s.saved[i] ? 'fill-live' : 'stroke-live'),
              { act: b, down: s.pressed === b, ring: s.kb && s.focus === i * 2 + 1 });
        }).join('');
      },
      act(s, a) {
        const i = +a[1], t = (this.items[i] || [''])[0].toLowerCase();
        if (a[0] === 'c') { s.open = i; s.note = `opened ${t} · read as one link named ${t}`; }
        else if (a[0] === 'b') { s.saved[i] = !s.saved[i]; s.note = `${t} ${s.saved[i] ? 'saved' : 'unsaved'} · card not opened`; }
        else return;
        s.focus = a[0] === 'c' ? i * 2 : i * 2 + 1;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowLeft') { s.focus = (s.focus + (k === 'ArrowRight' ? 1 : 3)) % 4; s.note = `focus ${s.focus % 2 ? 'bookmark' : 'title link'} on ${this.items[s.focus >> 1][0].toLowerCase()}`; }
        else if (k === 'Enter') this.act(s, (s.focus % 2 ? 'b' : 'c') + (s.focus >> 1));
        else return false;
        s.kb = true;
      },
      read(s) { return s.note; },
    },

    'Carousel': {
      label: 'A four slide photo carousel with previous, next, dots and a play button. Click the controls, or use the left and right arrows and Space to play; it stops at the last slide, and moving it yourself stops autoplay.',
      pics: [
        Pt('M4 38L34 20L50 28L78 12L120 36') + O(100, 14, 4),
        O(62, 23, 11) + O(62, 23, 5),
        [0, 1, 2].map(c => R(15 + c * 34, 10, 26, 26, 2)).join(''),
        lines(20, 13, 84, 4, 7),
      ],
      init: () => ({ i: 0, play: false, note: '' }),
      draw(s) {
        const arrow = (act, x, dir, on) => part(x, 37, Z, 18, 20, 5, 4, G.chev(9, 10, dir, on ? 'stroke-live' : 'detail'), { act, down: s.pressed === act });
        let out = arrow('prev', 14, 'left', s.i > 0) +
          part(38, 18, Z, 124, 58, 2, 6, R(4, 4, 116, 38, 2) + this.pics[s.i] +
            T(116, 52.6, `${s.i + 1} of 4`, TY.small, 'live').replace('<text', '<text text-anchor="end"')) +
          arrow('next', 168, 'right', s.i < 3);
        let dots = '';
        for (let k = 0; k < 4; k++) dots += row('g' + k, 38 + k * 14, 88, 10, 10, O(43 + k * 14, 93, 3, k === s.i ? 'fill-live' : 'detail'), { r: 5, down: s.pressed === 'g' + k });
        return out + flat(dots) + part(132, 84, Z, 30, 18, 5, 4, s.play ? Pt('M12 5v8M18 5v8', 'stroke-live') : Pt('M12 5l7 4l-7 4Z', 'stroke-live'),
          { mod: s.play ? ' live' : '', act: 'play', down: s.pressed === 'play', ring: s.kb });
      },
      go(s, i) {
        const was = s.play;
        clearTimeout(s.t); s.play = false;
        s.note = i < 0 || i > 3 ? (i < 0 ? 'first slide · previous does nothing' : 'last slide · no loop') : was ? 'autoplay stopped · you took over' : '';
        s.i = Math.max(0, Math.min(3, i));
      },
      act(s, a, redraw) {
        if (a === 'prev' || a === 'next') this.go(s, s.i + (a === 'next' ? 1 : -1));
        else if (a[0] === 'g') this.go(s, +a[1]);
        else if (a === 'play') {
          clearTimeout(s.t); s.note = '';
          s.play = !s.play;
          if (s.play) {
            if (s.i === 3) s.i = 0;
            const tick = () => {
              s.i++;
              if (s.i < 3) s.t = setTimeout(tick, 2400); else { s.play = false; s.note = 'stopped at the last slide'; }
              redraw();
            };
            s.t = setTimeout(tick, 2400);
          }
        } else return;
        s.pressed = a;
      },
      key(s, k, redraw) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') this.act(s, k === 'ArrowRight' ? 'next' : 'prev');
        else if (k === 'Home' || k === 'End') this.act(s, k === 'Home' ? 'g0' : 'g3');
        else if (k === ' ' || k === 'Enter') this.act(s, 'play', redraw);
        else return false;
        s.kb = true;
      },
      read(s) { return `slide ${s.i + 1} of 4 · ${s.play ? 'playing' : 'paused'}${s.note ? ' · ' + s.note : ''}`; },
    },

    'Checkbox': {
      label: 'A select all checkbox over three notification options. Click a box or its label, or use the up and down arrows and Space to toggle; Enter does not toggle.',
      items: ['Mentions', 'Replies', 'Follows'],
      init: () => ({ on: [true, false, true], focus: 0, note: '' }),
      draw(s) {
        const n = s.on.filter(Boolean).length, all = n === 3 ? 'on' : n ? 'mixed' : 'off';
        const mark = (x, y, st) => st === 'off' ? R(x, y, 10, 10, 2) : R(x, y, 10, 10, 2, 'stroke-live') +
          (st === 'on' ? G.check(x + 5, y + 5.5) : L(x + 2, y + 5, x + 8, y + 5, 'stroke-live wide'));
        const item = (i, y, indent, label, st) => row('r' + i, 4, y, 112, 14, mark(8 + indent, y + 2, st) + T(24 + indent, y + 10, label, TY.body, st === 'off' ? '' : 'live'),
          { down: s.pressed === 'r' + i, ring: s.kb && s.focus === i });
        let rows = item(0, 8, 0, 'All notifications', all) + L(8, 26, 112, 26);
        this.items.forEach((name, i) => { rows += item(i + 1, 30 + i * 18, 12, name, s.on[i] ? 'on' : 'off'); });
        return part(40, 16, Z, 120, 88, 2, 6, rows);
      },
      act(s, a) {
        if (a[0] !== 'r') return;
        const i = +a[1];
        if (i) s.on[i - 1] = !s.on[i - 1];
        else s.on = s.on.fill(!s.on.every(Boolean));
        s.focus = i; s.note = ''; s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowDown' || k === 'ArrowUp') { s.focus = (s.focus + (k === 'ArrowDown' ? 1 : 3)) % 4; s.note = ''; }
        else if (k === ' ') this.act(s, 'r' + s.focus);
        else if (k === 'Enter') s.note = ' · enter submits the form · space toggles';
        else return false;
        s.kb = true;
      },
      read(s) {
        const n = s.on.filter(Boolean).length, all = n === 3 ? 'checked' : n ? 'mixed' : 'unchecked';
        const f = s.focus ? `${this.items[s.focus - 1].toLowerCase()} ${s.on[s.focus - 1] ? 'checked' : 'unchecked'}` : `select all ${all}`;
        return `${f} · ${n} of 3${s.focus ? ` · select all ${all}` : ''}${s.note}`;
      },
    },

    'Chip': {
      label: 'A recipient field holding removable chips. Click the x on a chip to remove it; in the field, Backspace highlights the last chip and a second Backspace removes it, Enter adds a recipient.',
      pool: ['Ada', 'Lin', 'Kay', 'Max', 'Sam', 'Joe'],
      init: () => ({ chips: ['Ada', 'Lin', 'Kay'], next: 3, sel: -1, note: '' }),
      draw(s) {
        let x = 20, out = flat(T(14, 20, 'To', TY.small) + lines(14, 74, 172, 4, 9)) +
          part(14, 28, Z, 172, 28, 3, 4, '', { act: 'field', mod: s.sel < 0 ? ' live' : '', down: s.pressed === 'field' });
        s.chips.forEach((name, i) => {
          const on = s.sel === i, cls = on ? 'stroke-live' : 'detail';
          out += part(x, 34, Z + 3, 37, 16, 5, 8, T(6, 11, name, TY.body, on ? 'live' : '') +
            row('x' + i, 24, 3, 10, 10, G.x(29, 8, cls), { r: 5, down: s.pressed === 'x' + i }),
            { act: 'c' + i, mod: on ? ' live' : '', down: s.pressed === 'c' + i, ring: s.kb && on });
          x += 41;
        });
        if (s.chips.length < 4 && s.sel < 0) out += `<g transform="${TOP(0, 0, Z + 3)}">${(s.chips.length ? '' : T(x + 2.5, 45, 'Add people', TY.body)) + L(x, 36, x, 48, 'stroke-live caret')}</g>`;
        return out;
      },
      remove(s, i) {
        s.note = `removed ${s.chips[i].toLowerCase()}`;
        s.chips.splice(i, 1);
        s.sel = -1;
      },
      act(s, a) {
        s.note = '';
        if (a === 'field') s.sel = -1;
        else if (!s.chips[+a.slice(1)]) return;
        else if (a[0] === 'c') s.sel = +a.slice(1);
        else if (a[0] === 'x') this.remove(s, +a.slice(1));
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const n = s.chips.length;
        s.note = '';
        if (k === 'Backspace' || k === 'Delete') {
          if (s.sel >= 0) this.remove(s, s.sel);
          else if (n && k === 'Backspace') s.sel = n - 1;
          else return false;
        } else if (k === 'ArrowLeft' && n) s.sel = s.sel < 0 ? n - 1 : Math.max(0, s.sel - 1);
        else if (k === 'ArrowRight' && s.sel >= 0) s.sel = s.sel + 1 < n ? s.sel + 1 : -1;
        else if (k === 'Enter' && s.sel < 0) {
          if (n >= 4) s.note = 'field full';
          else { s.chips.push(this.pool[s.next % this.pool.length]); s.next++; s.note = `added ${s.chips[n].toLowerCase()}`; }
        } else if (k === 'Escape' && s.sel >= 0) s.sel = -1;
        else return false;
        s.kb = true;
      },
      read(s) {
        const count = `${s.chips.length} ${s.chips.length === 1 ? 'recipient' : 'recipients'}`;
        if (s.sel >= 0) return `${s.chips[s.sel].toLowerCase()} highlighted · backspace removes it · ${count}`;
        return [s.note, count, 'focus in field'].filter(Boolean).join(' · ');
      },
    },

    'Color picker': {
      label: 'A lightness and saturation area with a hex field, a text contrast check and named swatches. Click a cell or swatch, or move the marker with the arrow keys.',
      swatches: [['Ink', 4, 4], ['Sea', 3, 2], ['Fog', 1, 0]],
      init: () => ({ c: 3, r: 2, src: 'area' }),
      color(s) {
        const sat = s.c / 5, l = 0.9 - s.r * 0.2, a = sat * Math.min(l, 1 - l);
        const ch = n => { const k = (n + 210 / 30) % 12; return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
        const rgb = [ch(0), ch(8), ch(4)];
        const lin = v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        const lum = 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
        return { hex: '#' + rgb.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase(), ratio: 1.05 / (lum + 0.05) };
      },
      draw(s) {
        const { hex, ratio } = this.color(s), pass = ratio >= 4.5;
        let cells = '';
        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
          const x = 5 + c * 14, y = 5 + r * 14, act = `a${c}${r}`;
          cells += row(act, x, y, 10, 10, R(x, y, 10, 10, 2) + (r ? lines(x + 2, y + 3, 6, r, 2) : ''), { down: s.pressed === act });
        }
        const act = `a${s.c}${s.r}`;
        let out = part(14, 26, Z, 90, 76, 2, 5, cells) +
          part(18 + s.c * 14, 30 + s.r * 14, Z + 2, 12, 12, 5, 6, O(6, 6, 3, 'fill-live'), { act, mod: ' live', down: s.pressed === act, ring: s.kb });
        out += flat(T(110, 22, 'Hex', TY.small) + T(110, 55, 'Text on white', TY.small) + T(110, 69, ratio.toFixed(1) + ':1', TY.display, 'live') +
          (pass ? G.check(155, 65.5) : G.x(155, 65, 'detail')) + T(162, 68, 'AA', TY.small, pass ? 'live' : '')) +
          part(110, 28, Z, 74, 16, 3, 4, T(8, 11, hex, TY.body, 'live'));
        this.swatches.forEach(([name], i) => {
          const on = s.src === name, act = 's' + i;
          out += part(110 + i * 26, 82, Z, 22, 14, 5, 3, T(6, 9.6, name, TY.small, on ? 'live' : ''), { act, mod: on ? ' live' : '', down: s.pressed === act });
        });
        return out;
      },
      act(s, a) {
        if (a[0] === 'a') { s.c = +a[1]; s.r = +a[2]; s.src = 'area'; }
        else if (a[0] === 's') { const [name, c, r] = this.swatches[+a[1]]; s.c = c; s.r = r; s.src = name; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
        if (!d) return false;
        s.c = Math.max(0, Math.min(5, s.c + d[0]));
        s.r = Math.max(0, Math.min(4, s.r + d[1]));
        s.src = 'area';
        s.kb = true;
      },
      read(s) {
        const { hex, ratio } = this.color(s);
        return [s.src === 'area' ? `saturation ${s.c * 20} lightness ${90 - s.r * 20}` : `swatch ${s.src.toLowerCase()}`,
          hex.toLowerCase(), `${ratio.toFixed(1)} to 1 on white`, ratio >= 4.5 ? 'passes aa' : 'fails aa for text'].join(' · ');
      },
    },

    'Combobox': {
      label: 'A country combobox that filters as you type. Type letters, use the down and up arrows to highlight while focus stays in the input, Enter to choose, Escape to close and then clear.',
      items: ['Canada', 'Chile', 'China', 'Denmark', 'Egypt', 'Kenya'],
      init: () => ({ q: 'C', open: true, hi: -1, value: '', note: '' }),
      list(s) { return this.items.filter(c => c.toLowerCase().includes(s.q.toLowerCase())); },
      draw(s) {
        const list = this.list(s), top = Math.max(0, s.hi - 2), shown = list.slice(top, top + 3), cx = 8 + s.q.length * 5.3;
        let out = flat(T(24, 16, 'Country', TY.small)) +
          part(24, 28, Z, 152, 14, 3, 4, (s.q ? T(8, 10, s.q, TY.body, 'live') : T(10.5, 10, 'Start typing', TY.body)) + L(cx, 3.5, cx, 10.5, 'stroke-live caret') +
            G.chev(141, 7, s.open ? 'up' : 'down'), { act: 'input', mod: ' live', down: s.pressed === 'input', ring: s.kb });
        if (!s.open) return out;
        const d = Math.max(shown.length, 1) * 11 + 4;
        const rows = shown.length ? shown.map((name, j) => {
          const i = top + j, y = 2 + j * 11, on = s.hi === i;
          return row('o' + i, 2, y, 148, 11, (on ? R(2, y, 148, 11, 2, 'stroke-live') : '') + T(8, y + 8.5, name, TY.body, on ? 'live' : '') + (s.value === name ? G.check(135, y + 6) : ''),
            { down: s.pressed === 'o' + i });
        }).join('') : T(8, 10.5, 'No matches', TY.body);
        return out + flat(R(24, 71, 152, d, 4, 'dashed')) + part(24, 71, Z + 24, 152, d, 3, 4, rows);
      },
      choose(s, name) { s.value = s.q = name; s.open = false; s.hi = -1; s.note = ''; },
      act(s, a) {
        s.note = '';
        if (a === 'input') { s.open = !s.open; s.hi = -1; }
        else if (a[0] === 'o' && this.list(s)[+a.slice(1)]) this.choose(s, this.list(s)[+a.slice(1)]);
        else if (a === 'outside' && s.open) s.open = false;
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const list = this.list(s);
        s.note = '';
        if (k.length === 1 && /[a-z ]/i.test(k)) { if (s.q.length < 14) s.q += s.q ? k : k.toUpperCase(); s.open = true; s.hi = -1; }
        else if (k === 'Backspace') { s.q = s.q.slice(0, -1); s.open = true; s.hi = -1; }
        else if (k === 'ArrowDown' || k === 'ArrowUp') {
          if (!s.open) { s.open = true; s.hi = -1; }
          if (list.length) s.hi = k === 'ArrowDown' ? (s.hi + 1) % list.length : (s.hi <= 0 ? list.length : s.hi) - 1;
        } else if (k === 'Enter') {
          if (s.open && s.hi >= 0) this.choose(s, list[s.hi]);
          else s.note = 'nothing highlighted · form not submitted';
        } else if (k === 'Escape') {
          if (s.open) s.open = false; else { s.q = ''; s.value = ''; }
        } else return false;
        s.kb = true;
      },
      read(s) {
        const list = this.list(s);
        if (s.note) return s.note;
        if (s.open) return [`${list.length || 'no'} ${list.length === 1 ? 'result' : 'results'}`, s.hi >= 0 ? `${list[s.hi].toLowerCase()} highlighted` : `typed ${s.q.toLowerCase() || 'nothing'}`, 'focus in input'].join(' · ');
        return s.value ? `${s.value.toLowerCase()} selected · closed` : s.q ? 'closed · escape again clears' : 'empty · closed';
      },
    },

    'Command palette': {
      label: 'A file list with a command palette. Press slash or click Search to open it, type to filter, use the arrows and Enter to run a command, Escape to close.',
      cmds: [['New file', 'n'], ['Duplicate', 'd'], ['Delete file', 'x'], ['Sort by name', 's']],
      init: () => ({ open: false, q: '', hi: 0, files: 3, sorted: false, note: '' }),
      list(s) {
        const q = s.q.toLowerCase(), hits = this.cmds.filter(([n]) => n.toLowerCase().includes(q));
        return hits.filter(([n]) => n.toLowerCase().startsWith(q)).concat(hits.filter(([n]) => !n.toLowerCase().startsWith(q)));
      },
      draw(s) {
        const rows = Array.from({ length: s.files }, (_, i) => R(20, 14 + i * 12, 8, 8, 2) + L(36, 18 + i * 12, s.sorted ? 96 + i * 14 : [168, 120, 176, 104, 144, 132][i], 18 + i * 12)).join('');
        let out = `<g${s.open ? ' opacity="0.4"' : ''}>${flat(rows)}` +
          part(20, 92, Z, 66, 16, 5, 4, T(8, 11, 'Search', TY.body) + R(50, 3, 10, 10, 2) + T(53.5, 10.6, '/', TY.small), { act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open }) + '</g>';
        if (!s.open) return out;
        const list = this.list(s), cx = 20 + s.q.length * 5.3;
        const items = list.map(([name, sc], i) => {
          const on = s.hi === i, act = 'c' + i, y = 22 + i * 12;
          return row(act, 4, y, 132, 12, (on ? R(4, y, 132, 12, 2, 'stroke-live') : '') + T(8, y + 9, name, TY.body, on ? 'live' : '') + R(121, y + 2, 10, 8, 2) + T(124, y + 8.6, sc, TY.small),
            { down: s.pressed === act });
        }).join('');
        return out + flat(R(30, 12, 140, 74, 6, 'dashed')) +
          part(30, 12, Z + 30, 140, 74, 3, 6, O(10.5, 8.5, 3, 'stroke-live') + L(12.7, 10.7, 15, 13, 'stroke-live') + (s.q ? T(20, 12, s.q, TY.body, 'live') : T(22.5, 12, 'Search actions', TY.body)) +
            L(cx, 5.5, cx, 12.5, 'stroke-live caret') + L(4, 18, 136, 18) + (list.length ? items : T(8, 31, 'No results', TY.body)));
      },
      run(s, name) {
        if (name === 'Delete file') s.files = Math.max(0, s.files - 1);
        else if (name === 'Sort by name') s.sorted = !s.sorted;
        else s.files = Math.min(6, s.files + 1);
        s.open = false;
        s.note = `ran ${name.toLowerCase()} · focus back on search`;
      },
      act(s, a) {
        s.note = '';
        if (!s.open && a === 'trigger') { s.open = true; s.q = ''; s.hi = 0; }
        else if (s.open && a[0] === 'c' && this.list(s)[+a[1]]) this.run(s, this.list(s)[+a[1]][0]);
        else if (s.open && a === 'outside') { s.open = false; s.note = 'closed'; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        if (!s.open) {
          if (k === '/' || k === 'Enter' || k === ' ') { s.open = true; s.q = ''; s.hi = 0; s.kb = true; return; }
          return false;
        }
        const n = this.list(s).length;
        if (k.length === 1 && /[a-z ]/i.test(k)) { if (s.q.length < 12) s.q += k; s.hi = 0; }
        else if (k === 'Backspace') { s.q = s.q.slice(0, -1); s.hi = 0; }
        else if (k === 'ArrowDown' || k === 'ArrowUp') { if (n) s.hi = (s.hi + (k === 'ArrowDown' ? 1 : n - 1)) % n; }
        else if (k === 'Enter') { if (n) this.run(s, this.list(s)[s.hi][0]); }
        else if (k === 'Escape') { s.open = false; s.note = 'closed · focus back on search'; }
        else if (k === 'Tab') s.note = 'focus stays in the palette';
        else return false;
        s.kb = true;
      },
      read(s) {
        if (!s.open) return [s.note, `${s.files} ${s.files === 1 ? 'file' : 'files'}`, s.sorted ? 'sorted' : ''].filter(Boolean).join(' · ');
        const list = this.list(s);
        return [s.note, list.length ? `${list.length} results · ${list[s.hi][0].toLowerCase()} highlighted` : `no results for ${s.q.toLowerCase()}`].filter(Boolean).join(' · ');
      },
    },

    'Context menu': {
      label: 'File rows, each with a more button that opens the same menu right click would. Click a row or its more button, or press Shift F10 or the Menu key; arrows and Enter pick, Escape closes.',
      items: ['Rename', 'Duplicate', 'Delete'],
      init: () => ({ files: ['Plan', 'Notes', 'Brief'], row: 0, open: false, hi: 0, made: 0, note: '' }),
      draw(s) {
        let rows = '';
        s.files.forEach((name, i) => {
          const on = s.row === i, y = 8 + i * 18;
          rows += row('r' + i, 4, y, 138, 14, (on ? R(4, y, 138, 14, 2, s.open ? 'detail' : 'stroke-live') : '') + R(8, y + 4, 6, 6, 1.5) + T(20, y + 10, name, TY.body, on ? 'live' : ''),
            { down: s.pressed === 'r' + i, ring: s.kb && on && !s.open });
          rows += row('m' + i, 150, y + 2, 16, 10, R(150, y + 2, 16, 10, 3, on && s.open ? 'stroke-live' : 'detail') +
            [154.5, 158, 161.5].map(x => O(x, y + 7, 1, on && s.open ? 'fill-live' : 'detail')).join(''), { down: s.pressed === 'm' + i, r: 3 });
        });
        if (!s.files.length) rows += row('new', 4, 8, 162, 14, R(4, 8, 162, 14, 2, 'dashed') + T(20, 18, 'New file', TY.body), { down: s.pressed === 'new' });
        let out = part(14, 18, Z, 172, 84, 2, 6, rows);
        if (!s.open) return out;
        const y = 18 + Math.min(8 + s.row * 18, 38);
        const menu = this.items.map((t, i) => {
          const on = s.hi === i, iy = 3 + i * 12;
          return row('i' + i, 3, iy, 58, 12, (on ? R(3, iy, 58, 12, 2, 'stroke-live') : '') + T(8, iy + 9, t, TY.body, on ? 'live' : ''), { down: s.pressed === 'i' + i });
        }).join('');
        return out + `<g transform="${TOP(0, 0, Z + 2)}">${R(92, y, 64, 42, 4, 'dashed')}</g>` + part(92, y, Z + 26, 64, 42, 3, 4, menu);
      },
      run(s, i) {
        const name = s.files[s.row];
        if (i === 0) { s.files[s.row] = name + ' v2'; s.note = `renamed ${name.toLowerCase()}`; }
        else if (i === 1) { if (s.files.length < 4) s.files.splice(s.row + 1, 0, name + ' copy'); s.note = `duplicated ${name.toLowerCase()}`; }
        else { s.files.splice(s.row, 1); s.row = Math.max(0, s.row - 1); s.note = `deleted ${name.toLowerCase()}`; }
        s.open = false;
      },
      act(s, a) {
        if ((a[0] === 'r' || a[0] === 'm') && !s.files[+a[1]]) return;
        s.note = '';
        if (s.open && a[0] === 'i') this.run(s, +a[1]);
        else if (s.open && a[0] !== 'm') { s.open = false; s.note = 'menu closed'; if (a[0] !== 'r') return; s.row = +a[1]; }
        else if (a[0] === 'r') s.row = +a[1];
        else if (a === 'new') { s.files.push('Untitled'); s.row = 0; }
        else if (a[0] === 'm') { s.row = +a[1]; s.open = !s.open || s.via !== a; s.hi = 0; s.via = a; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        if (s.open) {
          if (k === 'ArrowDown' || k === 'ArrowUp') s.hi = (s.hi + (k === 'ArrowDown' ? 1 : 2)) % 3;
          else if (k === 'Enter' || k === ' ') this.run(s, s.hi);
          else if (k === 'Escape') { s.open = false; s.note = `menu closed · focus back on ${s.files[s.row].toLowerCase()}`; }
          else return false;
        } else if (!s.files.length) return false;
        else if (k === 'ArrowDown' || k === 'ArrowUp') s.row = Math.max(0, Math.min(s.files.length - 1, s.row + (k === 'ArrowDown' ? 1 : -1)));
        else if (k === 'ContextMenu' || k === 'F10') { s.open = true; s.hi = 0; s.via = 'key'; }
        else return false;
        s.kb = true;
      },
      read(s) {
        const name = (s.files[s.row] || '').toLowerCase();
        if (s.open) return `menu for ${name} · ${this.items[s.hi].toLowerCase()} · opened by ${s.via === 'key' ? 'keyboard' : 'more button'}`;
        return [s.note, name ? `${name} selected` : 'no files', `${s.files.length} ${s.files.length === 1 ? 'file' : 'files'}`].filter(Boolean).join(' · ');
      },
    },

    'Data table': {
      label: 'An orders table with a sortable Total column and row checkboxes. Click Total to sort and checkboxes to select; arrows move between the header and rows, Space or Enter acts.',
      rows: [['a', 'Ada', 1240], ['b', 'Lin', 86.5], ['c', 'Kay', 420], ['d', 'Max', 9]],
      init: () => ({ sort: 'none', sel: [], f: 0 }),
      order(s) {
        const r = this.rows.slice();
        return s.sort === 'none' ? r : r.sort((a, b) => s.sort === 'asc' ? a[2] - b[2] : b[2] - a[2]);
      },
      draw(s) {
        const n = s.sel.length, end = (x, y, str, size, cls) => T(x, y, str, size, cls).replace('<text', '<text text-anchor="end"');
        const box = (y, st) => st ? R(8, y, 10, 10, 2, 'stroke-live') + (st === 'on' ? G.check(13, y + 5.5) : L(10, y + 5, 16, y + 5, 'stroke-live wide')) : R(8, y, 10, 10, 2);
        const up = Pt('M154 11.5V4.5M152 6.5l2 -2l2 2', s.sort === 'asc' ? 'stroke-live' : 'detail'), dn = Pt('M158 4.5V11.5M156 9.5l2 2l2 -2', s.sort === 'desc' ? 'stroke-live' : 'detail');
        const arrow = s.sort === 'asc' ? up : s.sort === 'desc' ? dn : up + dn;
        let inner = row('all', 5, 1, 16, 14, box(3, n === 4 ? 'on' : n ? 'mixed' : ''), { down: s.pressed === 'all' }) + T(26, 10.6, 'Customer', TY.small) +
          row('sort', 112, 1, 52, 14, end(148, 10.6, 'Total', TY.small, s.sort === 'none' ? '' : 'live') + arrow, { down: s.pressed === 'sort', ring: s.kb && s.f === 0 }) + L(4, 16, 168, 16);
        this.order(s).forEach(([id, name, total], i) => {
          const y = 18 + i * 15, on = s.sel.includes(id), act = 'r' + id;
          inner += row(act, 5, y, 16, 14, box(y + 2, on ? 'on' : ''), { down: s.pressed === act, ring: s.kb && s.f === i + 1 }) +
            T(26, y + 10, name, TY.body, on ? 'live' : '') + end(152, y + 10, total.toLocaleString('en-US', { minimumFractionDigits: 2 }), TY.body, on ? 'live' : '');
        });
        inner += L(4, 80, 168, 80) + (n ? R(8, 83, 50, 10, 3, 'fill-live') + T(12, 90.6, `${n} selected`, TY.small, 'on-live') : T(8, 90.6, '4 orders', TY.small));
        return part(14, 12, Z, 172, 96, 2, 5, inner);
      },
      toggle(s, id) { s.sel = s.sel.includes(id) ? s.sel.filter(x => x !== id) : s.sel.concat(id); },
      act(s, a) {
        if (a === 'sort') s.sort = s.sort === 'asc' ? 'desc' : 'asc';
        else if (a === 'all') s.sel = s.sel.length === 4 ? [] : this.rows.map(r => r[0]);
        else if (a[0] === 'r') this.toggle(s, a[1]);
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowDown' || k === 'ArrowUp') s.f = Math.max(0, Math.min(4, s.f + (k === 'ArrowDown' ? 1 : -1)));
        else if (k === 'Home' || k === 'End') s.f = k === 'Home' ? 0 : 4;
        else if (k === 'Enter' || k === ' ') this.act(s, s.f ? 'r' + this.order(s)[s.f - 1][0] : 'sort');
        else return false;
        s.kb = true;
      },
      read(s) {
        const parts = [s.sort === 'none' ? 'unsorted' : `total ${s.sort === 'asc' ? 'ascending' : 'descending'}`, `${s.sel.length} of 4 selected`];
        if (s.kb) parts.push(s.f ? `focus ${this.order(s)[s.f - 1][1].toLowerCase()}` : 'focus total header');
        return parts.join(' · ');
      },
    },

    'Date picker': {
      label: 'A date field you can type into, with a calendar button. Type digits to enter a date, or click the button or press Enter to open the calendar, then pick a day, change month with its arrows or Page Up and Page Down, move with the arrow keys and press Enter; Escape closes.',
      init: () => ({ v: new Date(2026, 11, 18), cur: new Date(2026, 11, 18), buf: '', open: false, err: false, note: '', at: 'field' }),
      fmt: d => [d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('/') + '/' + d.getFullYear(),
      draw(s) {
        let shown = this.fmt(s.v), i = 0;
        if (s.buf) shown = 'MM/DD/YYYY'.replace(/[MDY]/g, c => s.buf[i++] || c);
        let out = flat(T(24, 26, 'New booking', TY.title) + lines(24, 38, 152, 3, 9) + T(24, 79, 'Start date', TY.small) +
          T(124, 99.6, s.err ? 'Not a real date' : 'MM/DD/YYYY', TY.small, s.err ? 'live' : '')) +
          part(24, 90, Z, 74, 14, 3, 3, T(8, 10, shown, TY.body, s.buf || !s.open ? 'live' : ''),
            { act: 'field', mod: !s.open && s.at === 'field' ? ' live' : '', down: s.pressed === 'field', ring: s.kb && !s.open && s.at === 'field' }) +
          part(102, 90, Z, 16, 14, 5, 3, R(4, 3.5, 8, 7, 1.5, s.open ? 'stroke-live' : 'detail') + L(4, 5.5, 12, 5.5, s.open ? 'stroke-live' : 'detail'),
            { act: 'btn', mod: s.open ? ' live' : '', down: s.pressed === 'btn', ring: s.kb && !s.open && s.at === 'btn' });
        if (!s.open) return out;
        const c = s.cur, y0 = c.getFullYear(), m0 = c.getMonth(), lead = new Date(y0, m0, 1).getDay(), days = new Date(y0, m0 + 1, 0).getDate();
        const month = c.toLocaleString('en-US', { month: 'long' }) + ' ' + y0;
        let cal = T(6, 9.5, month, TY.small, 'live') +
          row('pm', 76, 1.5, 10, 10, G.chev(81, 6.5, 'left'), { down: s.pressed === 'pm' }) +
          row('nm', 90, 1.5, 10, 10, G.chev(95, 6.5, 'right'), { down: s.pressed === 'nm' });
        for (let d = 1; d <= days; d++) {
          const k = lead + d - 1, x = 5 + (k % 7) * 13.5, y = 12.5 + Math.floor(k / 7) * 8, act = 'd' + d;
          const sel = s.v.getFullYear() === y0 && s.v.getMonth() === m0 && s.v.getDate() === d, foc = c.getDate() === d;
          cal += row(act, x, y, 13.5, 8, (sel ? R(x, y, 13.5, 8, 2, 'fill-live') : '') +
            T(x + (13.5 - String(d).length * 3.64) / 2, y + 6.3, String(d), TY.micro, sel ? 'on-live' : foc ? 'live' : ''), { down: s.pressed === act, ring: s.kb && foc });
        }
        return out + flat(R(24, 12, 104, 61, 5, 'dashed')) + part(24, 12, Z + 26, 104, 61, 3, 5, cal);
      },
      pick(s, d) { s.v = new Date(d); s.cur = new Date(d); s.open = false; s.buf = ''; s.err = false; s.at = 'btn'; s.note = 'picked · focus back on the button'; },
      act(s, a) {
        s.note = '';
        if (a === 'btn') { s.open = !s.open; s.cur = new Date(s.v); s.at = 'btn'; }
        else if (a === 'field') { s.open = false; s.at = 'field'; }
        else if ((a === 'pm' || a === 'nm') && s.open) s.cur = new Date(s.cur.getFullYear(), s.cur.getMonth() + (a === 'pm' ? -1 : 1), Math.min(s.cur.getDate(), 28));
        else if (a[0] === 'd' && s.open) this.pick(s, new Date(s.cur.getFullYear(), s.cur.getMonth(), +a.slice(1)));
        else if (a === 'outside' && s.open) s.open = false;
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        if (s.open) {
          const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[k], c = s.cur;
          if (step) c.setDate(c.getDate() + step);
          else if (k === 'PageUp' || k === 'PageDown') s.cur = new Date(c.getFullYear(), c.getMonth() + (k === 'PageUp' ? -1 : 1), Math.min(c.getDate(), 28));
          else if (k === 'Home' || k === 'End') c.setDate(c.getDate() + (k === 'Home' ? -c.getDay() : 6 - c.getDay()));
          else if (k === 'Enter' || k === ' ') this.pick(s, c);
          else if (k === 'Escape') { s.open = false; s.at = 'btn'; s.note = 'closed · focus back on the button'; }
          else return false;
        } else if (/^\d$/.test(k)) {
          s.buf = s.buf.length >= 8 ? k : s.buf + k; s.err = false; s.at = 'field';
          if (s.buf.length === 8) {
            const [m, d, y] = [s.buf.slice(0, 2), s.buf.slice(2, 4), s.buf.slice(4)].map(Number), t = new Date(y, m - 1, d);
            if (t.getMonth() === m - 1 && t.getDate() === d) { s.v = t; s.buf = ''; s.note = 'typed'; } else s.err = true;
          }
        } else if (k === 'Backspace' && s.buf) { s.buf = s.buf.slice(0, -1); s.err = false; }
        else if (k === 'Enter' || k === ' ' || k === 'ArrowDown') { s.open = true; s.cur = new Date(s.v); }
        else return false;
        s.kb = true;
      },
      read(s) {
        const day = d => d.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).toLowerCase().replace(/,/g, '');
        if (s.open) return `calendar open · ${day(s.cur)}`;
        if (s.err) return `${s.buf.slice(0, 2)}/${s.buf.slice(2, 4)}/${s.buf.slice(4)} is not a real date`;
        if (s.buf) return `typing · ${s.buf.length} of 8 digits`;
        return [s.note, day(s.v)].filter(Boolean).join(' · ');
      },
    },

    'Dialog': {
      label: 'A file list with a Delete button that opens a confirm dialog. Tab moves between Cancel and Delete, Escape cancels.',
      init: () => ({ open: false, focus: 0, deleted: false, note: '' }),
      draw(s) {
        const page = s.deleted
          ? R(20, 14, 160, 62, 5, 'dashed') + T(84, 48, 'No files', TY.body)
          : [0, 1, 2, 3].map(i => R(20, 16 + i * 16, 10, 10, 2) + L(38, 21 + i * 16, i % 2 ? 140 : 176, 21 + i * 16)).join('');
        let out = `<g${s.open ? ' opacity="0.4"' : ''}>${flat(page)}` +
          part(20, 92, Z, 60, 16, 5, 4, T(s.deleted ? 13.5 : 15.7, 11, s.deleted ? 'Restore' : 'Delete', TY.body, 'live'),
            { act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open }) + '</g>';
        if (!s.open) return out;
        out += flat(R(44, 12, 136, 76, 6, 'dashed'));
        out += part(44, 12, Z + 30, 136, 76, 3, 6, T(10, 16, 'Delete “Q3 roadmap”?', TY.title, 'live') + T(10, 27, 'This removes 14 files.', TY.small) + T(10, 36, 'You can’t undo this.', TY.small));
        out += part(84, 66, Z + 33, 42, 14, 5, 3, T(7, 10, 'Cancel', TY.body), { act: 'cancel', down: s.pressed === 'cancel', ring: s.focus === 0 });
        out += part(130, 66, Z + 33, 40, 14, 5, 3, R(0, 0, 40, 14, 3, 'fill-live') + T(5.7, 10, 'Delete', TY.body, 'on-live'),
          { act: 'delete', down: s.pressed === 'delete', ring: s.focus === 1 });
        return out;
      },
      act(s, a) {
        s.note = '';
        if (s.open) {
          if (a === 'cancel') { s.open = false; s.note = 'cancelled · focus back on delete'; }
          else if (a === 'delete') { s.open = false; s.deleted = true; s.note = 'deleted · focus moved to the list'; }
          else { s.note = 'outside click ignored · alert dialog'; return; }
        } else if (a === 'trigger') {
          if (s.deleted) { s.deleted = false; s.note = 'restored'; }
          else { s.open = true; s.focus = 0; }
        } else return;
        s.pressed = a;
      },
      key(s, k) {
        s.kb = true;
        if (s.open) {
          if (k === 'Tab') { s.focus = 1 - s.focus; s.note = ''; }
          else if (k === 'Escape') this.act(s, 'cancel');
          else if (k === 'Enter' || k === ' ') this.act(s, s.focus ? 'delete' : 'cancel');
          else return false;
        } else if (k === 'Enter' || k === ' ') this.act(s, 'trigger');
        else return false;
      },
      read(s) {
        if (s.open) return s.note || `open · focus on ${s.focus ? 'delete' : 'cancel'} · page inert`;
        return s.note || 'closed';
      },
    },

    'Disclosure': {
      label: 'A product description with a Show more button above the reviews. Click it or press Enter or Space to reveal the rest below it; the label changes to Show less, the button stays put and the reviews move down.',
      init: () => ({ open: false, n: 0 }),
      draw(s) {
        const label = s.open ? 'Show less' : 'Show more';
        const ry = s.open ? 108 : 84;
        let page = T(14, 18, 'Description', TY.title, 'live') + lines(14, 27, 172, 2, 8);
        if (s.open) page += L(15, 70, 15, 94) + lines(22, 72, 164, 3, 10);
        page += T(14, ry, 'Reviews', TY.body, 'live') + (s.open ? '' : lines(14, ry + 10, 172, 2, 9));
        return flat(page) +
          part(14, 46, Z, 70, 16, 5, 4, T(8, 11, label, TY.body, 'live') + G.chev(59, 8, s.open ? 'up' : 'down'),
            { mod: s.open ? ' live' : '', act: 'toggle', down: s.pressed === 'toggle', ring: s.kb });
      },
      act(s, a) {
        if (a !== 'toggle') return;
        s.open = !s.open; s.n++;
        s.pressed = a;
      },
      key(s, k) {
        if (k !== 'Enter' && k !== ' ') return false;
        s.kb = true;
        this.act(s, 'toggle');
      },
      read(s) {
        if (!s.n) return 'collapsed · button reads show more';
        return s.open ? `expanded · 3 lines shown below · button reads show less · toggled ${s.n}` : `collapsed · button reads show more · toggled ${s.n}`;
      },
    },

    'Divider': {
      label: 'A sign in form with an email field and a passkey button split by a divider. Click the divider or press Enter, Space or the arrow keys to switch between a plain line, a labeled or, and whitespace only.',
      modes: ['line', 'label', 'space'],
      init: () => ({ m: 0, n: 0 }),
      draw(s) {
        const mode = this.modes[s.m], gap = mode === 'space' ? 6 : 0, o = { act: 'div', down: s.pressed === 'div', ring: s.kb, mod: ' live' };
        let out = flat(T(14, 20, 'Work email', TY.body, 'live')) +
          part(14, 30, Z, 172, 18, 3, 3, T(8, 12, 'name@work.com', TY.body)) +
          part(14, 86 + gap, Z, 172, 18, 5, 4, T(8, 12, 'Continue with passkey', TY.body, 'live'));
        if (mode === 'line') out += part(14, 65, Z, 172, 3, 1, 1.5, '', o);
        else if (mode === 'label') out += part(14, 65, Z, 76, 3, 1, 1.5, '', o) + part(110, 65, Z, 76, 3, 1, 1.5, '', o) + flat(T(95.2, 69.5, 'or', TY.body, 'live'));
        else out += part(14, 65 + gap / 2, Z, 172, 3, 0.5, 1.5, '', { ...o, mod: ' ghost' });
        return out;
      },
      act(s, a) {
        if (a !== 'div') return;
        s.m = (s.m + 1) % 3; s.n++;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowLeft' || k === 'ArrowUp') s.m = (s.m + 2) % 3;
        else if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'Enter' || k === ' ') s.m = (s.m + 1) % 3;
        else return false;
        s.n++; s.kb = true;
      },
      read(s) {
        return ['plain line · decorative · hidden from screen readers', 'labeled or · role separator · read aloud', 'whitespace only · nothing drawn or announced'][s.m] + ` · ${s.n} ${s.n === 1 ? 'change' : 'changes'}`;
      },
    },

    'Drawer': {
      label: 'An order list with a non modal details drawer. Click an order or press Enter to open it; the list stays usable, so the up and down arrows switch orders while it is open. The close button or Escape closes it.',
      orders: [['#1041', 'Ada', '3 items', 'Shipped'], ['#1042', 'Lin', '1 item', 'Packed'], ['#1043', 'Kay', '5 items', 'Shipped'], ['#1044', 'Max', '2 items', 'New']],
      init: () => ({ open: false, row: 1, note: '' }),
      draw(s) {
        const w = s.open ? 64 : 172;
        let rows = '';
        this.orders.forEach(([id, name, items, st], i) => {
          const y = 6 + i * 18, fill = s.open && s.row === i, c = fill ? 'on-live' : '';
          if (i) rows += L(8, y - 2, w - 8, y - 2);
          rows += row('r' + i, 4, y, w - 8, 14, (fill ? R(4, y, w - 8, 14, 2, 'fill-live') : '') +
            T(8, y + 10, id, TY.body, fill ? 'on-live' : 'live') + T(40, y + 10, name, TY.body, c) +
            (s.open ? '' : T(84, y + 10, items, TY.body, c) + T(130, y + 10, st, TY.small, c)),
            { down: s.pressed === 'r' + i, ring: s.kb && s.row === i });
        });
        let out = flat(T(14, 20, 'Orders', TY.title, 'live')) + part(14, 28, Z, w, 80, 2, 5, rows);
        if (!s.open) return out;
        const [id, name, items, st] = this.orders[s.row];
        out += flat(R(110, 12, 78, 96, 5, 'dashed')) +
          part(110, 12, Z + 24, 78, 96, 3, 5, T(8, 15, 'Order ' + id.slice(1), TY.body, 'live') + L(0, 24, 78, 24) +
            T(8, 38, name, TY.body) + T(8, 50, `${items} · ${st}`, TY.small) + lines(8, 62, 62, 2, 8) +
            R(8, 74, 62, 14, 3) + T(24.7, 84, 'Refund', TY.body, 'live'));
        return out + part(170, 15, Z + 27, 14, 14, 3, 3, G.x(7, 7, 'detail'), { act: 'close', down: s.pressed === 'close' });
      },
      act(s, a) {
        s.note = '';
        if (a[0] === 'r') { s.note = s.open && s.row !== +a[1] ? 'drawer stayed open' : ''; s.row = +a[1]; s.open = true; }
        else if (a === 'close' && s.open) { s.open = false; s.note = 'closed · focus back on the row'; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        if (k === 'ArrowDown' || k === 'ArrowUp') { s.row = Math.max(0, Math.min(3, s.row + (k === 'ArrowDown' ? 1 : -1))); if (s.open) s.note = 'drawer stayed open'; }
        else if ((k === 'Enter' || k === ' ') && !s.open) s.open = true;
        else if (k === 'Escape' && s.open) { s.open = false; s.note = 'closed · focus back on the row'; }
        else return false;
        s.kb = true;
      },
      read(s) {
        const id = this.orders[s.row][0].slice(1);
        return [s.open ? `order ${id} open · list still usable` : `order ${id} focused`, s.note].filter(Boolean).join(' · ');
      },
    },

    'Dropdown menu': {
      label: 'A file list with an Actions menu button. Click it or press Enter to open, use the up and down arrows or a letter to move, Enter to choose, and Escape to close.',
      items: [{ n: 'Pin' }, { n: 'Duplicate', k: '⌘D' }, { n: 'Move', off: true }, { n: 'Delete' }],
      names: ['brief.pdf', 'budget.xlsx', 'notes.md', 'logo.svg'],
      init: () => ({ open: false, focus: 0, files: 2, pinned: false, note: '' }),
      draw(s) {
        const rows = s.files
          ? Array.from({ length: s.files }, (_, i) => {
            const y = 6 + i * 18;
            return (i ? L(8, y - 2, 68, y - 2) : '') + R(8, y + 3, 7, 8, 1.5) + T(20, y + 10, this.names[i], TY.body, 'live') +
              (i === 0 && s.pinned ? O(64, y + 7, 2.5, 'fill-live') : '');
          }).join('')
          : R(6, 6, 64, 68, 4, 'dashed') + T(19, 43, 'No files', TY.body);
        let out = flat(T(14, 20, 'Files', TY.title, 'live')) + part(14, 28, Z, 76, 80, 2, 5, rows) +
          part(116, 90, Z, 72, 18, 5, 4, T(8, 12, 'Actions', TY.body, 'live') + G.chev(60, 9, s.open ? 'up' : 'down'),
            { act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open });
        if (!s.open) return out;
        let menu = L(8, 45, 68, 45);
        this.items.forEach((it, i) => {
          const y = 4 + i * 13 + (i === 3 ? 5 : 0), on = s.focus === i, act = it.off ? '' : 'i' + i, c = on ? 'on-live' : '';
          const inner = (on ? R(4, y, 68, 12, 3, 'fill-live') : '') + T(8, y + 9, it.n, TY.body, c) +
            (i === 0 && s.pinned ? O(64, y + 6, 2.5, on ? 'face' : 'fill-live') : '') + (it.k ? T(56, y + 9, it.k, TY.small, c) : '');
          menu += it.off ? `<g opacity="0.4">${inner}</g>` : row(act, 4, y, 68, 12, inner, { r: 3, down: s.pressed === act });
        });
        return out + flat(R(112, 12, 76, 64, 5, 'dashed')) + part(112, 12, Z + 28, 76, 64, 3, 5, menu);
      },
      step(s, from, dir) {
        let i = from;
        do i = (i + dir + 4) % 4; while (this.items[i].off);
        return i;
      },
      choose(s, i) {
        const n = this.items[i].n;
        if (i === 0) s.pinned = !s.pinned;
        if (i === 1) s.files = Math.min(4, s.files + 1);
        if (i === 3) s.files = Math.max(0, s.files - 1);
        s.open = false;
        s.note = `${n.toLowerCase()} · closed · focus on actions`;
      },
      act(s, a) {
        s.note = '';
        if (a === 'trigger') { s.open = !s.open; s.focus = 0; }
        else if (s.open && a[0] === 'i') this.choose(s, +a[1]);
        else if (s.open) { s.open = false; s.note = 'outside click · closed'; return; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        if (!s.open) {
          if (k === 'Enter' || k === ' ' || k === 'ArrowDown') { s.open = true; s.focus = 0; }
          else if (k === 'ArrowUp') { s.open = true; s.focus = 3; }
          else return false;
        } else if (k === 'ArrowDown' || k === 'ArrowUp') s.focus = this.step(s, s.focus, k === 'ArrowDown' ? 1 : -1);
        else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : 3;
        else if (k === 'Enter' || k === ' ') this.choose(s, s.focus);
        else if (k === 'Escape') { s.open = false; s.note = 'escape · closed · focus on actions'; }
        else if (/^[a-z]$/i.test(k)) {
          let i = s.focus;
          for (let n = 0; n < 4; n++) { i = this.step(s, i, 1); if (this.items[i].n[0].toLowerCase() === k.toLowerCase()) { s.focus = i; break; } }
        } else return false;
        s.kb = true;
      },
      read(s) {
        const files = `${s.files} ${s.files === 1 ? 'file' : 'files'}${s.pinned ? ' · pinned' : ''}`;
        if (s.open) return `open · focus ${this.items[s.focus].n.toLowerCase()} · move disabled`;
        return `${s.note || 'closed'} · ${files}`;
      },
    },

    'Empty state': {
      label: 'A project list with an Archived filter and a New button. Click New, a row to remove it, or the filter to see each empty state; Enter runs the main action, Delete removes a row, F toggles the filter.',
      names: ['Q3 roadmap', 'Onboarding', 'Pricing'],
      init: () => ({ n: 0, filter: false, made: 0 }),
      kind: s => s.filter ? 'no results' : s.n ? 'list' : s.made ? 'cleared' : 'first use',
      draw(s) {
        const kind = this.kind(s);
        let out = part(14, 12, Z, 54, 16, 5, 8, T(8, 11, 'Archived', TY.body, 'live'), { mod: s.filter ? ' live' : '', act: 'filter', down: s.pressed === 'filter' }) +
          part(146, 12, Z, 40, 16, 5, 4, Pt('M8 8h6M11 5v6', 'stroke-live') + T(18, 11, 'New', TY.body, 'live'),
            { act: 'new', down: s.pressed === 'new', ring: s.kb && kind === 'list' });
        if (kind === 'list') {
          let rows = '';
          for (let i = 0; i < s.n; i++) {
            const y = 6 + i * 20;
            rows += (i ? L(8, y - 2, 164, y - 2) : '') + row('r' + i, 4, y, 164, 16, R(8, y + 4, 8, 8, 2) + T(24, y + 11, this.names[i], TY.body, 'live') + G.x(155, y + 8, 'detail'),
              { down: s.pressed === 'r' + i });
          }
          return out + part(14, 40, Z, 172, 68, 2, 5, rows);
        }
        const copy = { 'first use': ['No projects yet', 'Make one to start', 'Create'], 'cleared': ['All cleared', 'Nothing left to review', 'New project'], 'no results': ['No matches', 'Filter: Archived', 'Clear filter'] }[kind];
        const icon = kind === 'no results' ? O(39.2, 69.2, 2.8) + L(41.2, 71.2, 43.2, 73.2) : kind === 'cleared' ? G.check(40, 70.5, 'detail') : Pt('M36 67h2.7l1.3 1.3h4v5.4h-8Z');
        out += flat(R(14, 40, 172, 68, 6, 'dashed') + O(40, 70, 12) + icon + T(62, 56, copy[0], TY.title, 'live') + T(62, 67, copy[1], TY.small));
        return out + part(62, 84, Z, copy[2].length * TY.body * 0.56 + 16, 16, 5, 4, T(8, 11, copy[2], TY.body, 'live'),
          { mod: kind === 'no results' ? '' : ' live', act: 'cta', down: s.pressed === 'cta', ring: s.kb });
      },
      act(s, a) {
        if (a === 'filter') s.filter = !s.filter;
        else if (a === 'new') { s.n = Math.min(3, s.n + 1); s.made++; }
        else if (a === 'cta') { if (s.filter) s.filter = false; else { s.n = 1; s.made++; } }
        else if (a[0] === 'r') s.n--;
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'Enter' || k === ' ') this.act(s, this.kind(s) === 'list' ? 'new' : 'cta');
        else if ((k === 'Delete' || k === 'Backspace') && s.n && !s.filter) this.act(s, 'r' + (s.n - 1));
        else if (k === 'f' || k === 'F') this.act(s, 'filter');
        else return false;
        s.kb = true;
      },
      read(s) {
        const kind = this.kind(s);
        if (kind === 'list') return `${s.n} ${s.n === 1 ? 'project' : 'projects'}${s.n === 3 ? ' · list full' : ''}`;
        if (kind === 'no results') return `no results · filter archived shown · clear filter offered${s.n ? ` · ${s.n} hidden` : ''}`;
        return kind === 'cleared' ? `cleared · ${s.made} made · new project offered` : 'first use · create offered';
      },
    },

    'File upload': {
      label: 'A dropzone with a Browse button and a file list. Click Browse or press Enter to pick the next file, click a row or press Delete to remove it, and Escape cancels uploads in progress.',
      queue: [['brief.pdf', '2 MB'], ['photo.heic', '3 MB', 'Not PDF or PNG'], ['deck.pdf', '24 MB', 'Over 10 MB'], ['notes.png', '1 MB']],
      init: () => ({ files: [], next: 0, note: 'empty' }),
      draw(s) {
        const n = s.files.length, ld = n ? 8 + n * 16 : 0, dd = n ? 90 - ld : 96, cy = 12 + dd / 2;
        let out = flat(R(14, 12, 172, dd, 6, 'dashed') + Pt(`M26 ${cy + 4}v-8m-3.5 3.5l3.5 -3.5l3.5 3.5`) +
          T(40, cy - 1, 'Drop files here', TY.body, 'live') + T(40, cy + 9, 'PDF or PNG · 10 MB', TY.small)) +
          part(132, cy - 9, Z, 46, 18, 5, 4, T(8, 12, 'Browse', TY.body, 'live'), { act: 'browse', down: s.pressed === 'browse', ring: s.kb });
        if (!n) return out;
        let rows = '';
        s.files.forEach((f, i) => {
          const y = 4 + i * 16, a = 'x' + f.id;
          const st = f.err ? O(70, y + 6.5, 4, 'stroke-live') + T(68.4, y + 9.1, '!', TY.small, 'live') + T(78, y + 9.5, f.err, TY.small, 'live')
            : f.st === 'cancelled' ? T(66, y + 9.5, 'Cancelled', TY.small)
            : f.p < 100 ? R(66, y + 4.5, 72, 4, 2) + (f.p ? R(66, y + 4.5, f.p * 0.72, 4, 2, 'fill-live') : '')
            : G.check(69, y + 7) + T(78, y + 9.5, f.size, TY.small);
          rows += (i ? L(8, y - 2, 164, y - 2) : '') + row(a, 4, y, 164, 13, R(8, y + 2.5, 6, 8, 1.5) + T(20, y + 9.5, f.name, TY.body, 'live') + st + G.x(155, y + 6.5, 'detail'),
            { down: s.pressed === a });
        });
        return out + part(14, 108 - ld, Z, 172, ld, 2, 5, rows);
      },
      tick(s, redraw) {
        clearTimeout(s.t);
        if (!s.files.some(f => f.st === 'up')) return;
        s.t = setTimeout(() => {
          s.files.forEach(f => { if (f.st === 'up') { f.p += 25; if (f.p >= 100) { f.st = 'done'; s.note = `${f.name} uploaded`; } else s.note = `${f.name} ${f.p}%`; } });
          redraw(); this.tick(s, redraw);
        }, 450);
      },
      act(s, a, redraw) {
        if (a === 'browse') {
          const [name, size, err] = this.queue[s.next++ % 4];
          s.files = [...s.files, { id: s.next, name, size, err, p: 0, st: err ? 'rejected' : 'up' }].slice(-3);
          s.note = err ? `${name} rejected before upload · ${err.toLowerCase()}` : `${name} accepted · uploading`;
          this.tick(s, redraw);
        } else if (a[0] === 'x') {
          const f = s.files.find(f => f.id === +a.slice(1));
          if (!f) return;
          s.files = s.files.filter(g => g !== f);
          s.note = `${f.name} ${f.st === 'up' ? 'cancelled and ' : ''}removed`;
        } else return;
        s.pressed = a;
      },
      key(s, k, redraw) {
        if (k === 'Enter' || k === ' ') this.act(s, 'browse', redraw);
        else if ((k === 'Delete' || k === 'Backspace') && s.files.length) this.act(s, 'x' + s.files[s.files.length - 1].id, redraw);
        else if (k === 'Escape' && s.files.some(f => f.st === 'up')) {
          s.files.forEach(f => { if (f.st === 'up') f.st = 'cancelled'; });
          s.note = 'uploads cancelled';
        } else return false;
        s.kb = true;
      },
      read(s) {
        const done = s.files.filter(f => f.st === 'done').length;
        return `${s.note} · ${s.files.length} listed · ${done} done`;
      },
    },

    'Form field': {
      label: 'A required Work email field with a Next button. Click the field or type to enter text, then click Next or press Enter to leave it; errors wait for the first blur, then update as you type.',
      sample: 'ana@mail.com',
      init: () => ({ v: '', focus: false, touched: false }),
      error(s) {
        if (!s.touched) return '';
        if (!s.v) return 'Enter your email';
        return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(s.v) ? '' : 'Enter a full email';
      },
      draw(s) {
        const err = this.error(s), w = s.v.length * TY.body * 0.53;
        const msg = err ? O(18, 63, 4, 'stroke-live') + T(16.6, 65.6, '!', TY.small, 'live') + T(26, 66, err, TY.body, 'live') : T(14, 66, 'We’ll send the invite here', TY.small);
        return flat(T(14, 18, 'Work email', TY.body, 'live') + T(66, 18, 'Required', TY.small) + msg) +
          part(14, 30, Z, 172, 20, 3, 4, (s.v ? T(8, 13, s.v, TY.body, 'live') : '') + (s.focus ? L(8.5 + w, 5, 8.5 + w, 15, 'stroke-live') : ''),
            { mod: s.focus || err ? ' live' : '', act: 'field', down: s.pressed === 'field', ring: s.kb && s.focus }) +
          part(150, 86, Z, 36, 18, 5, 4, T(8, 12, 'Next', TY.body, 'live'), { act: 'next', down: s.pressed === 'next', ring: s.kb && !s.focus });
      },
      act(s, a) {
        if (a === 'field') {
          if (s.focus) s.v = s.v === this.sample ? '' : this.sample.slice(0, s.v.length + 1);
          s.focus = true;
        } else if (a === 'next' || (a === 'outside' && s.focus)) { s.focus = false; s.touched = true; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'Enter') { if (s.focus) this.act(s, 'next'); else s.focus = true; }
        else if (k === 'Backspace' && s.focus) s.v = s.v.slice(0, -1);
        else if (k.length === 1 && k !== ' ' && s.focus && s.v.length < 26) s.v += k;
        else if (k === ' ' && !s.focus) this.act(s, 'next');
        else return false;
        s.kb = true;
      },
      read(s) {
        const err = this.error(s);
        const where = s.focus ? 'focused' : 'blurred';
        const v = s.v ? s.v.replace(/@/g, ' at ') : 'empty';
        if (err) return `${where} · ${v} · invalid · ${err.toLowerCase()}`;
        return `${where} · ${v} · ${s.touched ? 'valid' : 'not checked yet'}`;
      },
    },

    'Header': {
      label: 'A sticky site header over a page. Click a nav link to change the current page; click the page or use the arrow keys, Page Down and Home to scroll, and the header condenses but stays.',
      nav: ['Home', 'Docs', 'Blog'],
      init: () => ({ cur: 0, y: 0 }),
      draw(s) {
        const d = s.y ? 18 : 26, cy = d / 2, off = s.y * 14, vis = y => y - 7 > d + 4 && y < 92;
        let body = '';
        if (vis(40 - off)) body += T(8, 40 - off, this.nav[s.cur], TY.title, 'live');
        for (let i = 0; i < 10; i++) {
          const y = 52 + i * 9 - off;
          if (vis(y + 6)) body += L(8, y, i % 3 === 2 ? 110 : 170, y);
        }
        let out = part(10, 12, Z, 180, 96, 2, 5, body, { act: 'page', down: s.pressed === 'page', ring: s.kb });
        let bar = R(8, cy - 5, 10, 10, 3) + O(13, cy, 2.5);
        this.nav.forEach((n, i) => {
          const on = s.cur === i, x = 26 + i * 31, tw = n.length * TY.body * 0.56;
          bar += row('n' + i, x, cy - 7, 29, 14, T(x + 5, cy + 3, n, TY.body, on ? 'live' : '') + (on ? L(x + 5, cy + 5.5, x + 5 + tw, cy + 5.5, 'stroke-live') : ''),
            { down: s.pressed === 'n' + i });
        });
        out += part(10, 12, Z + 2, 180, d, 3, 5, bar);
        return out + part(131, 12 + cy - 6, Z + 5, 49, 12, 3, 3, T(8, 9, 'Sign in', TY.body, 'live'));
      },
      act(s, a) {
        if (a[0] === 'n') { s.cur = +a[1]; s.y = 0; }
        else if (a === 'page') s.y = (s.y + 1) % 4;
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowDown' || k === 'PageDown' || k === ' ') s.y = Math.min(3, s.y + 1);
        else if (k === 'ArrowUp' || k === 'PageUp') s.y = Math.max(0, s.y - 1);
        else if (k === 'Home' || k === 'End') s.y = k === 'Home' ? 0 : 3;
        else return false;
        s.kb = true;
      },
      read(s) {
        const page = `${this.nav[s.cur].toLowerCase()} is current page`;
        return s.y ? `${page} · scrolled ${s.y} · header condensed and pinned` : `${page} · top · header full height`;
      },
    },

    'Icon button': {
      label: 'A comment with three icon buttons: favorite, reply and delete. Click one, or use the left and right arrows and Enter; the label shows as a tooltip on focus as well as hover, and Escape hides it.',
      btns: ['fav', 'reply', 'del'],
      init: () => ({ focus: 0, tip: false, fav: false, replies: 0, gone: false }),
      lab: (s, i) => i === 0 && s.fav ? 'Unfavorite' : i === 2 && s.gone ? 'Restore comment' : ['Favorite', 'Reply', 'Delete comment'][i],
      draw(s) {
        const icons = [
          Pt('M14 10.2L15.03 12.98L17.99 13.1L15.66 14.94L16.47 17.8L14 16.15L11.53 17.8L12.34 14.94L10.01 13.1L12.97 12.98Z', s.fav ? 'fill-live' : 'stroke-live'),
          Pt('M18 17.5v-2.3a2.3 2.3 0 0 0 -2.3 -2.3h-5.7m2.3 -2.3l-2.3 2.3l2.3 2.3', 'stroke-live'),
          Pt('M10 11.5h8M11.5 11.5V10.3h5v1.2M11 11.5l.6 6.5h4.8l.6 -6.5', 'stroke-live'),
        ];
        let out = flat(s.gone ? R(14, 12, 172, 22, 5, 'dashed') + T(24, 26, 'Comment deleted', TY.body)
          : O(21, 17, 6) + T(34, 20, 'Sam', TY.body, 'live') + T(54, 20, '2h', TY.small) + L(34, 29, 186, 29) + (s.replies ? T(150, 20, `${s.replies} ${s.replies === 1 ? 'reply' : 'replies'}`, TY.small) : ''));
        this.btns.forEach((a, i) => {
          out += part(58 + i * 36, 76, Z, 28, 28, 5, 6, icons[i], { mod: i === 0 && s.fav ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && s.focus === i });
        });
        if (s.tip) {
          const t = this.lab(s, s.focus), w = t.length * TY.body * 0.56 + 16, x = 72 + s.focus * 36 - w / 2;
          out += flat(R(x, 60, w, 14, 3, 'dashed')) + part(x, 60, Z + 24, w, 14, 3, 3, T(8, 10, t, TY.body, 'live'));
        }
        return out;
      },
      act(s, a, redraw) {
        const i = this.btns.indexOf(a);
        if (i < 0) { s.tip = false; return; }
        if (a === 'fav') s.fav = !s.fav;
        if (a === 'reply') s.replies++;
        if (a === 'del') s.gone = !s.gone;
        s.focus = i; s.tip = true; s.pressed = a;
        clearTimeout(s.t);
        s.t = setTimeout(() => { s.tip = false; redraw(); }, 1800);
      },
      key(s, k, redraw) {
        if (k === 'ArrowRight' || k === 'ArrowLeft') { s.focus = (s.focus + (k === 'ArrowRight' ? 1 : 2)) % 3; s.tip = true; clearTimeout(s.t); }
        else if (k === 'Enter' || k === ' ') this.act(s, this.btns[s.focus], redraw);
        else if (k === 'Escape' && s.tip) s.tip = false;
        else return false;
        s.kb = true;
      },
      read(s) {
        const b = this.lab(s, s.focus).toLowerCase();
        const st = `${s.fav ? 'favorited' : 'not favorited'} · ${s.replies} ${s.replies === 1 ? 'reply' : 'replies'}${s.gone ? ' · comment deleted' : ''}`;
        return `${s.tip ? `tooltip ${b}` : 'no tooltip'} · ${st}`;
      },
    },

    'Icon': {
      label: 'Four nav icons under a magnified 24 unit keyline grid. Click an icon or use the left and right arrows; the selected icon switches from outline to filled.',
      names: ['Home', 'Alerts', 'Starred', 'Saved'],
      init: () => ({ sel: 0 }),
      glyph(i, on, k = 1) {
        const c = on ? 'fill-live' : 'stroke-live';
        const star = Array.from({ length: 10 }, (_, j) => {
          const a = -Math.PI / 2 + j * Math.PI / 5, r = j % 2 ? 4 : 9;
          return `${j ? 'L' : 'M'}${(12 + Math.cos(a) * r).toFixed(2)} ${(12.5 + Math.sin(a) * r).toFixed(2)}`;
        }).join('') + 'Z';
        const d = ['M4 11l8 -7l8 7v9h-5v-6h-6v6H4Z', 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4Z', star, 'M6 3h12v18l-6 -5l-6 5Z'][i];
        return `<g transform="scale(${k})">${Pt(d, c)}${i === 1 ? Pt('M10 21h4', 'stroke-live') : ''}</g>`;
      },
      draw(s) {
        let grid = '';
        for (let u = 0; u <= 24; u += 2) grid += L(14 + u * 2.5, 12, 14 + u * 2.5, 72) + L(14, 12 + u * 2.5, 74, 12 + u * 2.5);
        let out = flat(`<g opacity="0.45">${grid}</g>` + R(19, 17, 50, 50, 2, 'dashed') + `<g transform="translate(14 12)">${this.glyph(s.sel, false, 2.5)}</g>` +
          T(92, 22, this.names[s.sel], TY.title, 'live') + T(92, 34, '24 grid · 2 stroke', TY.small) +
          `<g transform="translate(92 42)">${this.glyph(s.sel, false)}</g>` + `<g transform="translate(126 42)">${this.glyph(s.sel, true)}</g>` +
          T(92, 76, 'Outline', TY.small) + T(126, 76, 'Filled', TY.small));
        this.names.forEach((n, i) => {
          const on = s.sel === i;
          out += part(14 + i * 44, 90, Z, 40, 18, 5, 4, `<g transform="translate(13 2.5) scale(0.55)">${this.glyph(i, on)}</g>`,
            { mod: on ? ' live' : '', act: 'i' + i, down: s.pressed === 'i' + i, ring: s.kb && on });
        });
        return out;
      },
      act(s, a) {
        if (a[0] !== 'i') return;
        s.sel = +a[1];
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowLeft') s.sel = (s.sel + (k === 'ArrowRight' ? 1 : 3)) % 4;
        else if (k === 'Home' || k === 'End') s.sel = k === 'Home' ? 0 : 3;
        else return false;
        s.kb = true;
      },
      read(s) {
        return `${this.names[s.sel].toLowerCase()} selected · filled · ${this.names.filter((_, i) => i !== s.sel).join(', ').toLowerCase()} outline`;
      },
    },

    'Input': {
      label: 'A text input with three types and the phone keyboard each one brings up. Click a type or use the left and right arrows to switch, click the keyboard or type to enter text, Backspace deletes.',
      types: [['Email', 'email', 'ana@mail.com'], ['Phone', 'tel', '555 0134'], ['Amount', 'decimal', '42.50']],
      init: () => ({ t: 0, v: '' }),
      pad(t) {
        if (t === 0) {
          let k = '';
          [10, 9, 7].forEach((n, r) => { for (let i = 0; i < n; i++) k += R(3 + (10 - n) * 6.8 + i * 13.6, 3 + r * 10, 12, 8, 1.5); });
          return k + R(3, 33, 24, 8, 1.5, 'stroke-live') + T(12.9, 39.6, '@', TY.small, 'live') + R(30, 33, 76, 8, 1.5) +
            R(109, 33, 28, 8, 1.5, 'stroke-live') + T(121.9, 39.6, '.', TY.small, 'live');
        }
        const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', t === 1 ? '+' : '.', '0', 'del'];
        return keys.map((c, i) => {
          const x = 4 + (i % 3) * 44.5, y = 2 + Math.floor(i / 3) * 10.3, hot = c === '.' || c === '+';
          return R(x, y, 42, 8.6, 1.5, hot ? 'stroke-live' : 'detail') + T(x + 21 - c.length * 1.82, y + 6.6, c, TY.micro, hot ? 'live' : '');
        }).join('');
      },
      draw(s) {
        const [, , sample] = this.types[s.t], w = s.v.length * TY.body * 0.56;
        let out = this.types.map(([n], i) => {
          const on = s.t === i, act = 't' + i;
          return part(20 + i * 42, 12, Z, 38, 14, on ? 2 : 5, 3, T(19 - n.length * 2.38, 9.98, n, TY.body, on ? 'live' : ''),
            { mod: on ? ' live' : '', act, down: s.pressed === act, ring: s.kb && on });
        }).join('');
        out += part(20, 38, Z, 160, 18, 3, 3, T(9, 11.98, s.v || sample, TY.body, s.v ? 'live' : '') + L(8 + w, 4.5, 8 + w, 13.5, 'stroke-live'), { mod: ' live' });
        return out + part(30, 66, Z, 140, 42, 2, 5, this.pad(s.t), { act: 'pad', down: s.pressed === 'pad' });
      },
      act(s, a) {
        if (a[0] === 't') { s.t = +a[1]; s.v = ''; }
        else if (a === 'pad') { const x = this.types[s.t][2]; s.v = s.v === x ? '' : x.slice(0, s.v.length + 1); }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowLeft') { s.t = (s.t + (k === 'ArrowRight' ? 1 : 2)) % 3; s.v = ''; }
        else if (k === 'Backspace') s.v = s.v.slice(0, -1);
        else if (k.length === 1 && s.v.length < 26) s.v += k;
        else return false;
        s.kb = true;
      },
      read(s) {
        const [n, mode] = this.types[s.t];
        return `${n.toLowerCase()} · inputmode ${mode} · ${s.v ? s.v.replace(/@/g, ' at ') : 'empty'}`;
      },
    },

    'Kbd': {
      label: 'A Search menu item with its shortcut, a Mac or Windows switch, and the two keys. Click a platform or use the left and right arrows; click the keys, or press Enter to hold the modifier and K to finish the shortcut.',
      init: () => ({ mac: true, held: false, k: false, runs: 0, note: '' }),
      draw(s) {
        const mod = s.mac ? '⌘' : 'Ctrl', mw = s.mac ? 12 : 20, fired = s.k && s.held;
        const seg = (x, w, on, n, a) => part(x, 12, Z, w, 14, on ? 2 : 5, 3, T(w / 2 - n.length * 2.38, 9.98, n, TY.body, on ? 'live' : ''),
          { mod: on ? ' live' : '', act: a, down: s.pressed === a });
        let out = seg(14, 34, s.mac, 'Mac', 'mac') + seg(52, 52, !s.mac, 'Windows', 'win');
        out += flat(R(14, 36, 172, 20, 4, fired ? 'stroke-live' : 'detail') + O(25, 45.5, 3.5) + L(27.5, 48, 30.5, 51) + T(36, 48.98, 'Search', TY.body, fired ? 'live' : '') +
          R(162 - mw, 40, mw, 12, 3) + T(162 - mw / 2 - mod.length * 2.1, 48.6, mod, TY.small) + R(166, 40, 12, 12, 3) + T(169.9, 48.6, 'K', TY.small) +
          T(96.6, 97.2, '+', TY.display));
        const key = (x, w, down, n, a) => part(x, 78, Z, w, 30, down ? 3 : 8, 5, R(2.5, 2.5, w - 5, 25, 3) + T(w / 2 - n.length * 3.36, 19.2, n, TY.display, down ? 'live' : ''),
          { mod: down ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && a === 'mod' && !s.held });
        const kw = s.mac ? 34 : 44;
        return out + key(82 - kw, kw, s.held, mod, 'mod') + key(118, 34, s.k, 'K', 'k');
      },
      release(s, redraw) {
        clearTimeout(s.t);
        s.t = setTimeout(() => { s.held = false; s.k = false; redraw(); }, 900);
      },
      act(s, a, redraw) {
        s.note = '';
        if (a === 'mac' || a === 'win') { s.mac = a === 'mac'; s.held = s.k = false; }
        else if (a === 'mod') { s.held = !s.held; s.k = false; }
        else if (a === 'k') {
          s.k = true;
          if (s.held) { s.runs++; s.note = 'search opened'; } else s.note = 'k typed · no shortcut';
          this.release(s, redraw);
        } else return;
        s.pressed = a;
      },
      key(s, k, redraw) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') this.act(s, s.mac ? 'win' : 'mac', redraw);
        else if (k === 'Enter' || k === ' ') this.act(s, 'mod', redraw);
        else if (k === 'k' || k === 'K') this.act(s, 'k', redraw);
        else return false;
        s.kb = true;
      },
      read(s) {
        const said = s.mac ? 'command k' : 'control k';
        return [s.mac ? 'mac' : 'windows', `reads as ${said}`, s.held ? `${said.split(' ')[0]} held` : '', s.note, s.runs ? `${s.runs} opened` : ''].filter(Boolean).join(' · ');
      },
    },

    'Link': {
      label: 'An article with an inline link, an external link and an Underline switch. Click a link to follow it, or use the up and down arrows and Enter; Escape closes the new tab.',
      names: { inline: 'billing settings', ext: 'status page', line: 'underline switch', back: 'back link' },
      init: () => ({ page: 'article', focus: 0, tab: false, line: true, visits: 0 }),
      targets(s) { return s.page === 'article' ? ['inline', 'ext', 'line'] : ['back', 'line']; },
      draw(s) {
        const f = s.kb ? this.targets(s)[s.focus] : '', cw = TY.body * 0.47;
        const link = (a, x, y, str, under, icon = 0, extra = '') => {
          const w = str.length * cw;
          return row(a, x - 3, y - 9, w + icon + 6, 12, T(x, y, str, TY.body, 'live') + (under ? L(x, y + 2, x + w, y + 2, 'stroke-live') : '') + extra,
            { down: s.pressed === a, ring: f === a });
        };
        let page;
        if (s.page === 'article') {
          const lx = 33, rx = lx + 16 * cw + 2.5;
          page = lines(14, 14, 172, 2, 10) + T(14, 44, 'See', TY.body) + link('inline', lx, 44, 'billing settings', s.line) + T(rx, 44, 'for plans.', TY.body) +
            lines(14, 58, 172, 2, 10) + link('ext', 14, 92, 'Status page', false, 12, Pt('M68 94V86M65 89l3 -3l3 3', 'stroke-live'));
        } else page = T(14, 22, 'Billing', TY.title, 'live') + lines(14, 36, 172, 4, 10) + link('back', 14, 92, 'Back to article', s.line);
        let out = flat(page) + part(124, 84, Z, 62, 18, s.line ? 3 : 5, 4, T(8, 12, 'Underline', TY.body, s.line ? 'live' : '') + (s.line ? L(8, 14, 8 + 9 * cw, 14, 'stroke-live') : ''),
          { mod: s.line ? ' live' : '', act: 'line', down: s.pressed === 'line', ring: f === 'line' });
        if (s.tab) out += flat(R(100, 12, 86, 54, 5, 'dashed')) + part(100, 12, Z + 28, 86, 54, 3, 5,
          R(4, 4, 46, 12, 3, 'stroke-live') + T(8, 12.98, 'Status', TY.small, 'live') + G.x(42, 10, 'detail') + L(0, 19, 86, 19) + R(8, 26, 50, 6, 3, 'skel') + lines(8, 40, 70, 2, 7), { act: 'tab' });
        return out;
      },
      act(s, a) {
        if (s.tab && a !== 'ext') { s.tab = false; s.pressed = a; return; }
        if (a === 'inline') { s.page = 'billing'; s.visits++; s.focus = 0; }
        else if (a === 'back') { s.page = 'article'; s.focus = 0; }
        else if (a === 'ext') s.tab = true;
        else if (a === 'line') s.line = !s.line;
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const t = this.targets(s);
        if (k === 'ArrowDown' || k === 'ArrowUp') s.focus = (Math.min(s.focus, t.length - 1) + (k === 'ArrowDown' ? 1 : t.length - 1)) % t.length;
        else if (k === 'Enter' || k === ' ') this.act(s, t[Math.min(s.focus, t.length - 1)]);
        else if (k === 'Escape' && s.tab) s.tab = false;
        else return false;
        s.kb = true;
      },
      read(s) {
        const where = s.tab ? 'status page in new tab · announced as opens in new tab' : s.page === 'article' ? `article${s.visits ? ' · billing visited' : ''}` : 'billing settings page';
        return `${where} · ${s.line ? 'links underlined' : 'links by color only · fails use of color'}${s.kb ? ` · focus ${this.names[this.targets(s)[Math.min(s.focus, this.targets(s).length - 1)]]}` : ''}`;
      },
    },

    'List': {
      label: 'A list of four people with a separate remove button on each row. Click a row to open it, its x to remove it, Add to bring one back; arrows move, Enter opens, Delete removes.',
      people: [['Ada Park', 'Admin'], ['Ben Ito', 'Editor'], ['Cy Moss', 'Viewer'], ['Di Lane', 'Editor']],
      init: () => ({ ids: [0, 1, 2, 3], open: -1, focus: 0, note: '' }),
      draw(s) {
        const n = s.ids.length, d = n ? n * 16 + 5 : 40, top = Math.round((D - d - 24) / 2), at = (x, y, g) => `<g transform="translate(${x} ${y})">${g}</g>`;
        let rows = n ? '' : R(6, 6, 138, 28, 3, 'dashed') + T(55.3, 22.98, 'No people', TY.body);
        s.ids.forEach((id, i) => {
          const y = 4 + i * 16, [name, role] = this.people[id], open = s.open === id;
          if (i) rows += L(4, y - 1.5, 122, y - 1.5);
          rows += row('r' + id, 4, y, 118, 13, at(4, y, (open ? R(0, 0, 118, 13, 3, 'stroke-live') : '') +
            O(8.5, 6.5, 3.5, open ? 'fill-live' : 'detail') + T(17, 9.48, name, TY.body, open ? 'live' : '') + T(76, 9.13, role, TY.small)),
            { down: s.pressed === 'r' + id, ring: s.kb && s.focus === i });
          rows += row('x' + id, 128, y + 1, 13, 11, at(128, y + 1, R(0, 0, 13, 11, 3, 'detail') + G.x(6.5, 5.5, 'detail')), { down: s.pressed === 'x' + id, r: 3 });
        });
        const full = n === 4, add = part(25, top + d + 8, Z, 44, 16, 5, 4, T(14.8, 10.98, 'Add', TY.body, full ? '' : 'live'), { act: 'add', down: s.pressed === 'add' });
        return part(25, top, Z, 150, d, 2, 5, rows) + (full ? `<g opacity="0.4">${add}</g>` : add);
      },
      act(s, a) {
        s.note = '';
        const id = +a.slice(1), name = (this.people[id] || [''])[0].toLowerCase();
        if (a[0] === 'r') { s.open = s.open === id ? -1 : id; s.focus = s.ids.indexOf(id); }
        else if (a[0] === 'x') {
          s.ids = s.ids.filter(v => v !== id);
          if (s.open === id) s.open = -1;
          s.focus = Math.max(0, Math.min(s.focus, s.ids.length - 1));
          s.note = 'removed ' + name;
        } else if (a === 'add') {
          const back = [0, 1, 2, 3].find(v => !s.ids.includes(v));
          if (back === undefined) { s.note = 'nothing to add'; return; }
          s.ids = [...s.ids, back].sort();
          s.note = 'added ' + this.people[back][0].toLowerCase();
        } else return;
        s.pressed = a;
      },
      key(s, k) {
        const n = s.ids.length;
        if (!n && (k === 'Enter' || k === ' ')) this.act(s, 'add');
        else if (!n) return false;
        else if (k === 'ArrowDown' || k === 'ArrowUp') { s.focus = (s.focus + (k === 'ArrowDown' ? 1 : n - 1)) % n; s.note = ''; }
        else if (k === 'Enter' || k === ' ') this.act(s, 'r' + s.ids[s.focus]);
        else if (k === 'Delete' || k === 'Backspace') this.act(s, 'x' + s.ids[s.focus]);
        else return false;
        s.kb = true;
      },
      read(s) {
        const n = s.ids.length, count = `list · ${n} ${n === 1 ? 'item' : 'items'}`;
        if (s.note) return `${s.note} · ${count}`;
        const open = s.open < 0 ? '' : ` · ${this.people[s.open][0].toLowerCase()} open`;
        return count + open + (s.kb && n ? ` · focus ${this.people[s.ids[s.focus]][0].toLowerCase()}` : '');
      },
    },

    'Listbox': {
      label: 'A multi select list of reviewers, with one unavailable. Click an option to toggle it; up and down arrows move focus, Space toggles, and a letter jumps to a name.',
      opts: ['Ana Ruiz', 'Ben Ito', 'Cy Moss', 'Dee Lane', 'Eli Ford'], off: 2,
      init: () => ({ sel: [1], focus: 0, note: '' }),
      draw(s) {
        let rows = '';
        this.opts.forEach((name, i) => {
          const on = s.sel.includes(i), act = 'p' + i, y = 6 + i * 17;
          const top = R(6, 2, 10, 10, 2, on ? 'stroke-live' : 'detail') + (on ? G.check(11, 7) : '') + T(22, 9.98, name + (i === this.off ? ' (away)' : ''), TY.body, on ? 'live' : '');
          if (i) rows += L(8, y - 1.5, 112, y - 1.5);
          const inner = `<g transform="translate(8 ${y})">${(on ? R(0, 0, 104, 14, 3, 'stroke-live') : '') + top}</g>`;
          rows += i === this.off ? `<g opacity="0.4">${inner}</g>` : row(act, 8, y, 104, 14, inner, { r: 3, down: s.pressed === act, ring: s.kb && s.focus === i });
        });
        return part(40, 12, Z, 120, 96, 2, 5, rows);
      },
      act(s, a) {
        s.note = '';
        if (a[0] !== 'p') return;
        const i = +a[1];
        s.focus = i;
        s.sel = s.sel.includes(i) ? s.sel.filter(v => v !== i) : [...s.sel, i].sort();
        s.pressed = a;
      },
      key(s, k) {
        const step = d => { let i = s.focus; do i = (i + d + 5) % 5; while (i === this.off); s.focus = i; };
        s.note = '';
        if (k === 'ArrowDown' || k === 'ArrowUp') step(k === 'ArrowDown' ? 1 : -1);
        else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : 4;
        else if (k === ' ' || k === 'Enter') this.act(s, 'p' + s.focus);
        else if (/^[a-z]$/i.test(k)) {
          const i = this.opts.findIndex((o, j) => j !== this.off && o[0].toLowerCase() === k.toLowerCase());
          if (i < 0) s.note = `no name starts with ${k.toLowerCase()}`; else s.focus = i;
        } else return false;
        s.kb = true;
      },
      read(s) {
        const names = s.sel.map(i => this.opts[i].toLowerCase()).join(' and ');
        const sel = s.sel.length ? `${s.sel.length} selected · ${names}` : 'none selected';
        const focus = s.kb ? ` · focus ${this.opts[s.focus].toLowerCase()}` : '';
        return (s.note ? s.note + ' · ' : '') + sel + focus;
      },
    },

    'Menu bar': {
      label: 'An editor menu bar with File, Edit and View over a document. Click a menu, then an item to run it; left and right arrows move across menus and open the next one once a menu is open, Escape closes.',
      menus: [['File', ['New', 'Open', 'Save']], ['Edit', ['Undo', 'Redo', 'Select all']], ['View', ['Grid', 'Zoom in', 'Zoom out']]],
      init: () => ({ open: -1, menu: 0, item: 0, lines: 3, grid: false, zoom: 100, all: false, last: '' }),
      draw(s) {
        const z = s.zoom / 100, at = (x, y, g) => `<g transform="translate(${x} ${y})">${g}</g>`;
        let doc = R(14, 38, 172, 70, 4);
        if (s.grid) for (let g = 1; g < 8; g++) doc += L(14 + g * 21.5, 38, 14 + g * 21.5, 108, 'dashed');
        for (let i = 0; i < s.lines; i++) doc += L(26, 52 + i * 12 * z, 26 + (i % 2 ? 80 : 110) * z, 52 + i * 12 * z, s.all ? 'stroke-live' : 'detail');
        const bar = this.menus.map(([name], i) => {
          const act = 'm' + i, on = s.open === i, x = 4 + i * 38;
          return row(act, x, 3, 34, 12, at(x, 3, (on ? R(0, 0, 34, 12, 3, 'stroke-live') : '') + T(6, 8.98, name, TY.body, on ? 'live' : '')),
            { r: 3, down: s.pressed === act, ring: s.kb && s.open < 0 && s.menu === i });
        }).join('');
        let out = flat(doc) + part(14, 12, Z, 172, 18, 2, 4, bar);
        if (s.open < 0) return out;
        const x = 18 + s.open * 38, items = this.menus[s.open][1].map((t, j) => {
          const act = 'i' + j, y = 4 + j * 13;
          return row(act, 4, y, 64, 12, at(4, y, T(6, 8.98, t, TY.body) + (s.open === 2 && !j && s.grid ? G.check(54, 6) : '')),
            { r: 3, down: s.pressed === act, ring: s.kb && s.item === j });
        }).join('');
        return out + flat(R(x, 56, 72, 44, 4, 'dashed')) + part(x, 56, Z + 24, 72, 44, 3, 4, items);
      },
      run(s, j) {
        const t = this.menus[s.open][1][j];
        s.all = t === 'Select all';
        if (t === 'New') s.lines = 0;
        else if (t === 'Open') s.lines = 3;
        else if (t === 'Undo') s.lines = Math.max(0, s.lines - 1);
        else if (t === 'Redo') s.lines = Math.min(4, s.lines + 1);
        else if (t === 'Grid') s.grid = !s.grid;
        else if (t === 'Zoom in') s.zoom = Math.min(125, s.zoom + 25);
        else if (t === 'Zoom out') s.zoom = Math.max(75, s.zoom - 25);
        s.last = 'ran ' + t.toLowerCase();
        s.open = -1;
      },
      act(s, a) {
        if (a[0] === 'm') { const i = +a[1]; s.open = s.open === i ? -1 : i; s.menu = i; s.item = 0; s.last = ''; }
        else if (a[0] === 'i' && s.open >= 0) this.run(s, +a[1]);
        else if (s.open >= 0) { s.open = -1; s.last = 'closed'; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const open = s.open >= 0;
        if (k === 'ArrowLeft' || k === 'ArrowRight') { s.menu = (s.menu + (k === 'ArrowRight' ? 1 : 2)) % 3; if (open) { s.open = s.menu; s.item = 0; } s.last = ''; }
        else if (open && (k === 'ArrowDown' || k === 'ArrowUp')) s.item = (s.item + (k === 'ArrowDown' ? 1 : 2)) % 3;
        else if (k === 'Enter' || k === ' ' || k === 'ArrowDown') { if (open) this.run(s, s.item); else { s.open = s.menu; s.item = 0; s.last = ''; } }
        else if (open && k === 'Escape') { s.open = -1; s.last = 'closed'; }
        else return false;
        s.kb = true;
      },
      read(s) {
        const m = this.menus;
        if (s.open >= 0) return `${m[s.open][0].toLowerCase()} menu open · ` + (s.kb ? m[s.open][1][s.item].toLowerCase() : '3 items');
        const view = `zoom ${s.zoom}%${s.grid ? ' · grid on' : ''} · ${s.lines} lines`;
        return (s.last ? s.last + ' · ' : '') + (s.kb ? `focus ${m[s.menu][0].toLowerCase()} · ` : '') + view;
      },
    },

    'Navigation': {
      label: 'A sidebar with Home, a Projects group, Settings and a collapse toggle. Click a link to make it the current page, Projects to expand it, Collapse for an icon rail that names the focused item in a tooltip; arrows move, Enter activates.',
      names: { home: 'Home', projects: 'Projects', active: 'Active', archived: 'Archived', settings: 'Settings', collapse: 'Collapse' },
      init: () => ({ cur: 'home', open: false, rail: false, focus: 0, note: '' }),
      rows(s) {
        return ['home', 'projects', ...(s.open && !s.rail ? ['active', 'archived'] : []), 'settings', 'collapse'];
      },
      icon(k, live, x) {
        const c = live ? 'stroke-live' : 'detail';
        if (k === 'home') return Pt(`M${x + 1} 6.5l4 -3.6l4 3.6v4h-8Z`, c);
        if (k === 'projects') return Pt(`M${x + 1} 3h3l1.2 1.2h3.8v6h-8Z`, c);
        return O(x + 5, 6.5, 3.8, c) + O(x + 5, 6.5, 1.3, c);
      },
      draw(s) {
        const rows = this.rows(s), w = s.rail ? 16 : 72, cx = s.rail ? 96 : 108, at = (y, g) => `<g transform="translate(6 ${y - 0.5})">${g}</g>`;
        let items = '';
        rows.forEach((k, r) => {
          const y = k === 'collapse' ? 78 : 5 + r * 13, cur = k === s.cur || (k === 'projects' && (s.rail || !s.open) && (s.cur === 'active' || s.cur === 'archived'));
          const sub = k === 'active' || k === 'archived', ix = s.rail ? 3 : 5;
          const glyph = k === 'collapse' ? G.chev(s.rail ? 8 : 10, 6.5, s.rail ? 'right' : 'left', 'detail') : sub ? O(22, 6.5, 1.2) : this.icon(k, cur, ix);
          const label = s.rail ? '' : T(sub ? 26 : 20, 9.48, this.names[k], TY.body, cur ? 'live' : '');
          const caret = k === 'projects' && !s.rail ? G.chev(63, 6.5, s.open ? 'down' : 'right', 'detail') : '';
          if (k === 'collapse') items += L(6, 73, w + 6, 73);
          items += row(k, 6, y, w, 12, at(y, (cur ? R(0, 0.5, w, 12, 3, 'stroke-live') + R(0, 3, 2, 7, 1, 'fill-live') : '') + glyph + label + caret),
            { r: 3, down: s.pressed === k, ring: s.kb && s.focus === r });
        });
        let out = flat(T(cx, 30, this.names[s.cur], TY.title, 'live') + lines(cx, 46, 188 - 12 - cx, 5, 10)) + part(12, 12, Z, w + 12, 96, 2, 5, items);
        const fk = rows[s.focus];
        if (s.rail && fk && fk !== 'collapse') {
          const y = 17 + s.focus * 13 - 1, tw = Math.round(this.names[fk].length * TY.small * 0.56 + 12);
          out += flat(R(68, y + 26, tw, 14, 3, 'dashed')) + part(68, y + 26, Z + 24, tw, 14, 2, 3, T(6, 9.63, this.names[fk], TY.small, 'live'));
        }
        return out;
      },
      act(s, a) {
        if (!(a in this.names)) return;
        s.note = '';
        if (a === 'collapse') { s.rail = !s.rail; s.note = s.rail ? 'collapsed to rail' : 'expanded'; }
        else if (a === 'projects' && s.rail) { s.rail = false; s.open = true; s.note = 'expanded to show projects'; }
        else if (a === 'projects') { s.open = !s.open; s.note = s.open ? 'projects expanded' : 'projects collapsed'; }
        else s.cur = a;
        const rows = this.rows(s);
        s.focus = Math.max(0, rows.indexOf(a));
        s.pressed = a;
      },
      key(s, k) {
        const rows = this.rows(s), n = rows.length;
        if (k === 'ArrowDown' || k === 'ArrowUp') { s.focus = (s.focus + (k === 'ArrowDown' ? 1 : n - 1)) % n; s.note = ''; }
        else if (k === 'Enter' || k === ' ') this.act(s, rows[s.focus]);
        else return false;
        s.kb = true;
      },
      read(s) {
        const fk = this.rows(s)[s.focus], where = `${this.names[s.cur].toLowerCase()} current`;
        const tip = s.rail && s.kb && fk !== 'collapse' ? ` · tooltip ${this.names[fk].toLowerCase()}` : '';
        return (s.note ? s.note + ' · ' : '') + where + (s.kb ? ` · focus ${this.names[fk].toLowerCase()}` : '') + tip;
      },
    },

    'Number input': {
      label: 'A guests field from 1 to 12 with minus and plus buttons. Click the buttons, or use up and down arrows for 1, Page Up and Page Down for 5, Home and End for the limits.',
      init: () => ({ v: 2, note: '' }),
      draw(s) {
        const min = s.v === 1, max = s.v === 12, btn = (x, act, d, off) => {
          const p = part(x, 49, Z + 3, 20, 20, 5, 4, Pt(d, off ? 'detail' : 'stroke-live'), { act, down: s.pressed === act });
          return off ? `<g opacity="0.4">${p}</g>` : p;
        };
        let ticks = '';
        for (let i = 0; i < 12; i++) ticks += R(30 + i * 12, 92, 9, 6, 2, i < s.v ? 'fill-live' : 'detail');
        const v = String(s.v);
        return flat(T(30, 28, 'Guests', TY.body) + ticks) +
          part(30, 44, Z, 140, 30, 3, 5, T(70 - v.length * 3.36, 19.2, v, TY.display, 'live'), { ring: s.kb }) +
          btn(36, 'dec', 'M6 10h8', min) + btn(144, 'inc', 'M6 10h8M10 6v8', max);
      },
      set(s, v) {
        const to = Math.max(1, Math.min(12, v));
        s.note = to === s.v ? (v > s.v ? 'already at max' : 'already at min') : '';
        s.v = to;
      },
      act(s, a) {
        if (a !== 'dec' && a !== 'inc') return;
        this.set(s, s.v + (a === 'inc' ? 1 : -1));
        s.pressed = a;
      },
      key(s, k) {
        const by = { ArrowUp: 1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[k];
        if (by) this.set(s, s.v + by);
        else if (k === 'Home' || k === 'End') this.set(s, k === 'Home' ? 1 : 12);
        else return false;
        s.kb = true;
      },
      read(s) {
        const edge = s.v === 12 ? ' · at max · plus disabled' : s.v === 1 ? ' · at min · minus disabled' : '';
        return (s.note ? s.note + ' · ' : '') + `${s.v} ${s.v === 1 ? 'guest' : 'guests'}` + edge;
      },
    },

    'Pagination': {
      label: 'Search results with a pager over 9 pages. Click a page number, previous or next; left and right arrows move along the pager and Enter opens a page, after which focus moves to the results.',
      init: () => ({ p: 1, f: 1, moved: false, note: '' }),
      slots(p) {
        const mid = p <= 4 ? [1, 2, 3, 4, 5, '…', 9] : p >= 6 ? [1, '…', 5, 6, 7, 8, 9] : [1, '…', p - 1, p, p + 1, '…', 9];
        return ['prev', ...mid, 'next'];
      },
      off(s, t) { return t === '…' || (t === 'prev' && s.p === 1) || (t === 'next' && s.p === 9); },
      draw(s) {
        let res = T(14, 18, `Results ${(s.p - 1) * 10 + 1} to ${s.p * 10} of 90`, TY.small) + (s.moved ? R(10, 8, 180, 68, 4, 'dashed') : '');
        for (let i = 0; i < 4; i++) res += R(14, 28 + i * 12, 8, 8, 2) + L(28, 32 + i * 12, 88 + ((s.p * 37 + i * 53) % 90), 32 + i * 12);
        let out = flat(res);
        this.slots(s.p).forEach((t, i) => {
          const x = 16 + i * 19, cur = t === s.p, act = typeof t === 'number' ? 'p' + t : t, off = this.off(s, t);
          if (t === '…') { out += flat(T(x + 4.5, 102, '…', TY.body)); return; }
          const face = t === 'prev' ? G.chev(7.5, 9, 'left', 'detail') : t === 'next' ? G.chev(7.5, 9, 'right', 'detail') : T(7.5 - String(t).length * 2.38, 11.98, String(t), TY.body, cur ? 'live' : '');
          const p = part(x, 88, Z, 15, 18, cur ? 2 : 5, 3, face, { mod: cur ? ' live' : '', act: off ? '' : act, down: s.pressed === act, ring: s.kb && !s.moved && s.f === i });
          out += off ? `<g opacity="0.4">${p}</g>` : p;
        });
        return out;
      },
      go(s, p) {
        s.note = p === s.p ? 'already on this page' : '';
        s.p = p; s.moved = true;
        s.f = this.slots(p).indexOf(p);
      },
      act(s, a) {
        if ((a === 'prev' || a === 'next') && this.off(s, a)) return;
        if (a === 'prev' || a === 'next') this.go(s, s.p + (a === 'next' ? 1 : -1));
        else if (/^p\d$/.test(a)) this.go(s, +a.slice(1));
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const sl = this.slots(s.p);
        if (k === 'ArrowLeft' || k === 'ArrowRight') {
          let i = s.f;
          do i += k === 'ArrowRight' ? 1 : -1; while (i > 0 && i < 8 && this.off(s, sl[i]));
          if (i >= 0 && i <= 8 && !this.off(s, sl[i])) s.f = i;
          s.moved = false; s.note = '';
        } else if (k === 'Enter' || k === ' ') {
          const t = s.moved ? null : sl[s.f];
          if (t === null) return false;
          this.act(s, typeof t === 'number' ? 'p' + t : t);
        } else return false;
        s.kb = true;
      },
      read(s) {
        const t = this.slots(s.p)[s.f], f = t === 'prev' ? 'previous' : t === 'next' ? 'next' : 'page ' + t;
        const where = s.moved ? 'focus on results' : s.kb ? 'focus ' + f : '';
        return [s.note, `page ${s.p} of 9`, s.p === 1 ? 'previous disabled' : s.p === 9 ? 'next disabled' : '', where].filter(Boolean).join(' · ');
      },
    },

    'Popover': {
      label: 'A page with a Share button that opens a share popover, and a Pin button. Click Share or press Enter to open it with focus on Copy; Escape or a click outside closes it, and the page stays usable while it is open.',
      init: () => ({ open: false, copied: false, pinned: false, note: '' }),
      draw(s) {
        const pin = s.pinned ? 'Pinned' : 'Pin';
        let out = flat(lines(20, 14, 160, 4, 11) + (s.open ? R(70, 44, 116, 56, 5, 'dashed') : '')) +
          part(20, 86, Z, 50, 20, s.open ? 3 : 5, 4, T(13.1, 12.98, 'Share', TY.body), { act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open }) +
          part(130, 86, Z, 46, 20, s.pinned ? 3 : 5, 4, T(23 - pin.length * 2.38, 12.98, pin, TY.body, s.pinned ? 'live' : ''), { mod: s.pinned ? ' live' : '', act: 'pin', down: s.pressed === 'pin' });
        if (!s.open) return out;
        out += part(70, 44, Z + 24, 116, 56, 3, 5, T(10, 14, 'Share link', TY.body, 'live') + R(10, 22, 60, 13, 3) + T(15, 31.13, 'bible.link/q3', TY.small) + T(10, 48, 'Anyone with the link', TY.small));
        const cp = s.copied ? 'Copied' : 'Copy';
        out += part(146, 66, Z + 27, 34, 13, 4, 3, T(17 - cp.length * 2.38, 9.48, cp, TY.body, 'live'), { mod: ' live', act: 'copy', down: s.pressed === 'copy', ring: s.kb });
        return out + part(169, 47, Z + 27, 14, 14, 3, 3, G.x(7, 7, 'detail'), { act: 'close', down: s.pressed === 'close' });
      },
      act(s, a) {
        s.note = '';
        if (a === 'trigger') { s.open = !s.open; s.copied = false; if (!s.open) s.note = 'closed · focus on share'; }
        else if (a === 'copy' && s.open) s.copied = true;
        else if (a === 'close' && s.open) { s.open = false; s.note = 'closed · focus back on share'; }
        else if (a === 'pin') {
          s.pinned = !s.pinned;
          s.note = (s.open ? 'popover closed by outside click · ' : '') + (s.pinned ? 'pinned' : 'unpinned');
          s.open = false;
        } else if (a === 'outside' && s.open) { s.open = false; s.note = 'closed by outside click'; return; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (s.open && k === 'Escape') { s.open = false; s.note = 'closed by escape · focus back on share'; }
        else if (k === 'Enter' || k === ' ') this.act(s, s.open ? 'copy' : 'trigger');
        else return false;
        s.kb = true;
      },
      read(s) {
        if (s.open) return s.copied ? 'link copied · still open' : 'open · focus on copy · page still usable';
        return s.note || (s.pinned ? 'closed · pinned' : 'closed');
      },
    },

    'Progress': {
      label: 'An upload progress bar with Start and Cancel. Click Start or press Enter to run it, the same button pauses and resumes; Cancel or Escape stops it and keeps where it got to.',
      init: () => ({ v: 0, phase: 'idle' }),
      tick(s, redraw) {
        clearTimeout(s.t);
        s.t = setTimeout(() => {
          if (s.phase !== 'run') return;
          s.v = Math.min(100, s.v + 5);
          if (s.v === 100) s.phase = 'done'; else this.tick(s, redraw);
          redraw();
        }, 160);
      },
      draw(s) {
        const busy = s.phase === 'run' || s.phase === 'paused', w = t => t.length * TY.body * 0.56, pct = s.v + '%';
        const title = { idle: '3 files ready', run: 'Uploading 3 files', paused: 'Upload paused', done: 'Uploaded 3 files', cancelled: 'Upload cancelled' }[s.phase];
        const label = { idle: 'Start', run: 'Pause', paused: 'Resume', done: 'Again', cancelled: 'Retry' }[s.phase];
        const fill = s.v ? R(0, 0, Math.max(6, s.v * 1.6), 12, 3, s.phase === 'cancelled' ? 'dashed' : 'fill-live') : '';
        const mx = (64 - w(label) - (s.phase === 'done' ? 9 : 0)) / 2;
        const cancel = part(90, 74, Z, 64, 20, 5, 4, T((64 - w('Cancel')) / 2, 13, 'Cancel', TY.body), { act: 'cancel', down: s.pressed === 'cancel' });
        return flat(T(20, 28, title, TY.body, s.phase === 'done' ? 'live' : '') + T(180 - w(pct), 28, pct, TY.body, 'live')) +
          part(20, 46, Z, 160, 12, 3, 3, fill) +
          part(20, 74, Z, 64, 20, 5, 4, (s.phase === 'done' ? G.check(mx + 3, 10) : '') + T(mx + (s.phase === 'done' ? 9 : 0), 13, label, TY.body, 'live'),
            { act: 'main', down: s.pressed === 'main', ring: s.kb }) +
          (busy ? cancel : `<g opacity="0.4">${cancel}</g>`);
      },
      act(s, a, redraw) {
        if (a === 'main') {
          if (s.phase === 'run') { s.phase = 'paused'; clearTimeout(s.t); }
          else { if (s.phase !== 'paused') s.v = 0; s.phase = 'run'; this.tick(s, redraw); }
        } else if (a === 'cancel' && (s.phase === 'run' || s.phase === 'paused')) { s.phase = 'cancelled'; clearTimeout(s.t); }
        else return;
        s.pressed = a;
      },
      key(s, k, redraw) {
        if (k === 'Enter' || k === ' ') this.act(s, 'main', redraw);
        else if (k === 'Escape' && (s.phase === 'run' || s.phase === 'paused')) this.act(s, 'cancel', redraw);
        else return false;
        s.kb = true;
      },
      read(s) {
        if (s.phase === 'run') return s.v < 25 ? 'uploading · started' : `uploading · past ${Math.floor(s.v / 25) * 25}%`;
        if (s.phase === 'paused') return `paused at ${s.v}%`;
        if (s.phase === 'done') return 'upload complete · 3 files';
        if (s.phase === 'cancelled') return `cancelled at ${s.v}% · retry starts over`;
        return 'ready · 0%';
      },
    },

    'Radio group': {
      label: 'A billing cycle choice with Monthly, Yearly and a sold out Lifetime option. Click an option to choose it; arrow keys move and select at once, skipping the sold out one.',
      opts: [['Monthly', '$12 per seat'], ['Yearly', '2 months free'], ['Lifetime', 'Sold out']],
      init: () => ({ v: 0, note: '' }),
      draw(s) {
        let rows = T(8, 12, 'Billing cycle', TY.body, 'live');
        this.opts.forEach(([name, desc], i) => {
          const on = s.v === i, y = 20 + i * 20;
          const inner = R(4, y, 152, 16, 3, on ? 'stroke-live' : 'detail') + O(17, y + 8, 4, on ? 'stroke-live' : 'detail') + (on ? O(17, y + 8, 2, 'fill-live') : '') +
            T(28, y + 11, name, TY.body, on ? 'live' : '') + T(148 - desc.length * TY.small * 0.56, y + 10.6, desc, TY.small);
          rows += i === 2 ? `<g opacity="0.4">${inner}</g>` : row('r' + i, 4, y, 152, 16, inner, { down: s.pressed === 'r' + i, ring: s.kb && on, r: 3 });
        });
        const total = s.v ? '$120 billed yearly' : '$12 billed monthly';
        return part(20, 12, Z, 160, 80, 2, 6, rows) + flat(T(20, 108, total, TY.body));
      },
      act(s, a) {
        if (a !== 'r0' && a !== 'r1') return;
        const i = +a[1];
        s.note = s.v === i ? `${this.opts[i][0].toLowerCase()} already selected · a radio can’t be cleared` : '';
        s.v = i;
        s.pressed = a;
      },
      key(s, k) {
        if (['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(k)) {
          const fwd = k === 'ArrowDown' || k === 'ArrowRight';
          s.note = fwd === (s.v === 1) ? 'lifetime skipped · sold out' : '';
          s.v = 1 - s.v;
        }
        else if (k === ' ') this.act(s, 'r' + s.v);
        else return false;
        s.kb = true;
      },
      read(s) {
        const [name, desc] = this.opts[s.v];
        return s.note || `${name.toLowerCase()} selected · ${desc.toLowerCase()}`;
      },
    },

    'Rating': {
      label: 'A five star rating with a live average. Click a star to rate, click it again or Clear to remove your rating; left and right arrows change it, Home and End jump, Delete clears.',
      init: () => ({ v: 0, note: '' }),
      star(cx, cy, r, c) {
        return Pt(Array.from({ length: 10 }, (_, i) => {
          const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
          return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`;
        }).join('') + 'Z', c);
      },
      avg(s) { return s.v ? ((4.5 * 210 + s.v) / 211).toFixed(2) : '4.50'; },
      draw(s) {
        let out = flat(T(20, 28, 'Rate this article', TY.body, 'live') + T(20, 84, `${this.avg(s)} average, ${s.v ? 211 : 210} ratings`, TY.small));
        for (let i = 0; i < 5; i++) {
          const on = i < s.v, act = 's' + (i + 1);
          out += part(20 + i * 26, 44, Z, 22, 22, 5, 4, this.star(11, 11, 4, on ? 'fill-live' : 'detail'),
            { mod: on ? ' live' : '', act, down: s.pressed === act, ring: s.kb && i === Math.max(s.v, 1) - 1 });
        }
        const clear = part(152, 44, Z, 36, 22, 5, 4, T((36 - 5 * TY.body * 0.56) / 2, 14, 'Clear', TY.body, 'live'), { act: 'clear', down: s.pressed === 'clear' });
        return out + (s.v ? clear : `<g opacity="0.4">${clear}</g>`);
      },
      set(s, v) { s.note = v === 0 && s.v ? 'rating cleared' : ''; s.v = Math.max(0, Math.min(5, v)); },
      act(s, a) {
        if (a === 'clear') this.set(s, 0);
        else if (/^s\d$/.test(a)) this.set(s, s.v === +a[1] ? 0 : +a[1]);
        else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowUp') this.set(s, s.v + 1);
        else if (k === 'ArrowLeft' || k === 'ArrowDown') this.set(s, Math.max(1, s.v - 1));
        else if (k === 'Home' || k === 'End') this.set(s, k === 'Home' ? 1 : 5);
        else if (k === 'Delete' || k === 'Backspace' || k === '0') this.set(s, 0);
        else if (/^[1-5]$/.test(k)) this.set(s, +k);
        else return false;
        s.kb = true;
      },
      read(s) {
        const you = s.v ? `${s.v} of 5 stars` : 'not rated';
        return (s.note ? s.note + ' · ' : '') + `${you} · average ${this.avg(s)} from ${s.v ? 211 : 210} ratings`;
      },
    },

    'Search': {
      label: 'A search field over a results list. Type letters to search, Backspace to edit, arrows and Enter to open a result, Escape or the clear button to empty it; clicking the field types a sample query.',
      words: ['tokens', 'toast', 'tooltip', 'table', 'tabs', 'theme', 'text'],
      init: () => ({ q: 'to', active: -1, note: '', kb: false }),
      hits(s) { return s.q ? this.words.filter(w => w.includes(s.q)) : []; },
      draw(s) {
        const hits = this.hits(s), n = hits.length, x = 24.5 + s.q.length * TY.body * 0.56, count = `${n} ${n === 1 ? 'result' : 'results'}`;
        let out = part(20, 12, Z, 160, 22, 3, 4,
          O(12, 10.5, 3, 'stroke-live') + L(14.2, 12.7, 16.5, 15, 'stroke-live') + T(s.q ? 24 : 26, 14, s.q || 'Search orders', TY.body, s.q ? 'live' : '') +
          L(s.q ? x : 24, 6, s.q ? x : 24, 16, 'stroke-live') +
          (s.q ? T(134 - count.length * TY.small * 0.56, 13.6, count, TY.small) + row('clear', 138, 4, 14, 14, G.x(145, 11, 'detail'), { down: s.pressed === 'clear' }) : ''),
          { act: 'field', down: s.pressed === 'field', ring: s.kb && s.active < 0 && n > 0 });
        if (!s.q) return out + flat(R(20, 42, 160, 44, 4, 'dashed') + T(28, 56, 'Recent searches', TY.small) + T(28, 74, 'tokens', TY.body));
        if (!n) return out + flat(R(20, 42, 160, 58, 4, 'dashed') + T(28, 54, `No results for “${s.q}”`, TY.body)) +
          part(28, 72, Z, 72, 18, 5, 4, T((72 - 12 * TY.body * 0.56) / 2, 12, 'Clear search', TY.body, 'live'), { act: 'clear', down: s.pressed === 'clear', ring: s.kb });
        const shown = hits.slice(0, 4);
        const rows = shown.map((w, i) => {
          const on = i === s.active, y = 4 + i * 14;
          return row('r' + i, 4, y, 152, 12, (on ? R(4, y, 152, 12, 3, 'fill-live') : '') + T(8, y + 9, w, TY.body, on ? 'on-live' : ''),
            { down: s.pressed === 'r' + i, ring: s.kb && on, r: 3 });
        }).join('');
        return out + part(20, 42, Z, 160, shown.length * 14 + 6, 2, 5, rows);
      },
      act(s, a) {
        s.note = '';
        if (a === 'field') s.q = 'tox'.startsWith(s.q) && s.q.length < 3 ? 'tox'.slice(0, s.q.length + 1) : 't';
        else if (a === 'clear') s.q = '';
        else if (a[0] === 'r' && this.hits(s)[+a[1]]) { s.q = this.hits(s)[+a[1]]; s.note = 'opened ' + s.q; }
        else return;
        s.active = -1;
        s.pressed = a;
      },
      key(s, k) {
        const n = Math.min(this.hits(s).length, 4);
        if (/^[a-z]$/.test(k)) { if (s.q.length < 10) s.q += k; s.active = -1; s.note = ''; }
        else if (k === 'Backspace' && s.q) { s.q = s.q.slice(0, -1); s.active = -1; s.note = ''; }
        else if (k === 'Escape' && s.q) this.act(s, 'clear');
        else if ((k === 'ArrowDown' || k === 'ArrowUp') && n) s.active = k === 'ArrowDown' ? (s.active + 1) % n : s.active <= 0 ? n - 1 : s.active - 1;
        else if (k === 'Enter' && s.q) { if (s.active >= 0) this.act(s, 'r' + s.active); else if (!n) this.act(s, 'clear'); else s.note = 'submitted ' + s.q; }
        else return false;
        s.kb = true;
      },
      read(s) {
        if (!s.q) return 'empty · recent searches shown';
        const hits = this.hits(s), n = hits.length;
        const base = n ? `${s.q} · ${n} ${n === 1 ? 'result' : 'results'}` : `${s.q} · no results · clear offered`;
        return [s.note, base, s.active >= 0 && hits[s.active] + ' highlighted'].filter(Boolean).join(' · ');
      },
    },

    'Segmented control': {
      label: 'A Day, Week, Month segmented control above a calendar. Click a segment, or use the left and right arrows, which select as they move like a radio group.',
      items: ['Day', 'Week', 'Month'],
      init: () => ({ v: 1, kb: false }),
      draw(s) {
        let view = '', segs = '';
        if (s.v === 0) {
          for (let i = 0; i < 5; i++) view += T(24, 54.6 + i * 12, String(9 + i), TY.small) + L(40, 52 + i * 12, 176, 52 + i * 12);
          view += R(44, 55, 100, 18, 3, 'face top') + T(52, 66.6, 'Standup', TY.small);
        }
        if (s.v === 1) for (let i = 0; i < 7; i++) view += R(25 + i * 22, 48, 18, 56, 3) + (i % 3 ? '' : R(27 + i * 22, 54 + i * 4, 14, 14, 2));
        if (s.v === 2) for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) view += R(25 + c * 22, 48 + r * 12, 18, 9, 2) + (r === 2 && c === 3 ? R(27 + c * 22, 50 + r * 12, 14, 5, 1) : '');
        this.items.forEach((t, i) => {
          if (i === s.v) return;
          segs += row('s' + i, 3 + i * 50, 3, 48, 16, T(3 + i * 50 + (48 - t.length * TY.body * 0.56) / 2, 14, t, TY.body), { down: s.pressed === 's' + i, r: 3 });
        });
        const t = this.items[s.v];
        return flat(view) + part(23, 14, Z, 154, 22, 3, 6, segs) +
          part(26 + s.v * 50, 17, Z + 3, 48, 16, 2, 3, T((48 - t.length * TY.body * 0.56) / 2, 11, t, TY.body, 'live'),
            { mod: ' live', act: 's' + s.v, down: s.pressed === 's' + s.v, ring: s.kb });
      },
      act(s, a) {
        if (a[0] !== 's') return;
        s.v = +a[1];
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowDown') s.v = (s.v + 1) % 3;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') s.v = (s.v + 2) % 3;
        else if (k === 'Home' || k === 'End') s.v = k === 'Home' ? 0 : 2;
        else return false;
        s.kb = true;
      },
      read(s) {
        return `${this.items[s.v].toLowerCase()} · ${s.v + 1} of 3 · showing ${['9 to 1', '7 days', '5 weeks'][s.v]}`;
      },
    },

    'Select': {
      label: 'A Role select with a Save button. Click the trigger or press Enter, Space or Down to open, arrows and Enter to choose, a letter to jump, Escape to close; saving with no role shows an error.',
      items: ['Viewer', 'Editor', 'Admin', 'Owner'],
      init: () => ({ open: false, v: -1, active: 0, note: '', kb: false }),
      find(k, from) {
        for (let j = 1; j <= 4; j++) { const i = (from + j + 4) % 4; if (this.items[i][0].toLowerCase() === k) return i; }
        return -1;
      },
      draw(s) {
        const val = s.v < 0 ? 'Choose a role' : this.items[s.v], bad = s.note === 'required';
        let out = flat(T(20, 24, 'Role', TY.body) + (s.open ? '' : bad ? O(50, 45, 4, 'stroke-live') + T(48.8, 47.8, '!', TY.small, 'live') + T(58, 48, 'Pick a role to save', TY.body, 'live')
          : s.note === 'saved' ? G.check(50, 45) + T(58, 48, 'Saved', TY.body, 'live') : ''));
        out += part(46, 12, Z, 100, 18, 5, 4, T(8, 12, val, TY.body, s.v < 0 ? '' : 'live') + G.chev(88, 9, s.open ? 'up' : 'down'),
          { mod: bad ? ' live' : '', act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open });
        out += part(148, 82, Z, 40, 20, 5, 4, T((40 - 4 * TY.body * 0.56) / 2, 13, 'Save', TY.body, 'live'), { act: 'save', down: s.pressed === 'save' });
        if (!s.open) return out;
        const rows = this.items.map((t, i) => {
          const on = i === s.active, y = 2 + i * 11;
          return row('o' + i, 4, y, 92, 11, (on ? R(4, y, 92, 11, 3, 'stroke-live') : '') + T(8, y + 8.5, t, TY.body, on || i === s.v ? 'live' : '') + (i === s.v ? G.check(86, y + 5.5) : ''),
            { down: s.pressed === 'o' + i, ring: s.kb && on, r: 3 });
        }).join('');
        return out + flat(R(46, 60, 100, 48, 5, 'dashed')) + part(46, 60, Z + 24, 100, 48, 3, 5, rows);
      },
      act(s, a) {
        if (a === 'trigger') { s.open = !s.open; s.active = Math.max(s.v, 0); s.note = ''; }
        else if (/^o\d$/.test(a)) { s.v = +a[1]; s.open = false; s.note = ''; }
        else if (a === 'save') { s.open = false; s.note = s.v < 0 ? 'required' : 'saved'; }
        else if (s.open) { s.open = false; s.note = 'closed'; return; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const letter = /^[a-z]$/.test(k) ? this.find(k, s.open ? s.active : s.v) : -2;
        if (!s.open) {
          if (k === 'Enter' || k === ' ' || k === 'ArrowDown' || k === 'ArrowUp') { s.open = true; s.active = Math.max(s.v, 0); s.note = ''; }
          else if (letter >= 0) { s.v = letter; s.note = ''; }
          else return false;
        } else if (k === 'ArrowDown' || k === 'ArrowUp') s.active = Math.max(0, Math.min(3, s.active + (k === 'ArrowDown' ? 1 : -1)));
        else if (k === 'Home' || k === 'End') s.active = k === 'Home' ? 0 : 3;
        else if (k === 'Enter' || k === ' ') this.act(s, 'o' + s.active);
        else if (k === 'Escape') { s.open = false; s.note = 'closed'; }
        else if (letter >= 0) s.active = letter;
        else return false;
        s.kb = true;
      },
      read(s) {
        const role = s.v < 0 ? 'no role' : this.items[s.v].toLowerCase();
        if (s.open) return `open · ${this.items[s.active].toLowerCase()} highlighted${s.active === s.v ? ' · selected' : ''}`;
        if (s.note === 'required') return 'not saved · role required · placeholder is not a value';
        if (s.note === 'saved') return `saved · ${role}`;
        return `${role} · ${s.note === 'closed' ? 'closed, value kept' : 'closed'}`;
      },
    },

    'Skeleton': {
      label: 'A team list with Reload and Offline buttons. Reload swaps the rows for skeletons of the same shape; when offline the load ends in an error with Retry. Left and right arrows move between the buttons, Enter presses.',
      names: [['Ana Ruiz', 'Design'], ['Ben Okafor', 'Engineering'], ['Cy Park', 'Research']],
      init: () => ({ phase: 'loaded', offline: false, focus: 0, kb: false }),
      draw(s) {
        const top = s.phase === 'error'
          ? O(15, 12, 6, 'stroke-live') + T(13.8, 14.8, '!', TY.small, 'live') + T(28, 15, 'Couldn’t load the team', TY.body, 'live') + T(28, 28, 'Check your connection', TY.small)
          : this.names.map(([n, role], i) => {
            const y = 4 + i * 22, rx = 152 - role.length * TY.small * 0.56;
            return (i ? L(8, y - 1, 152, y - 1) : '') + (s.phase === 'loading'
              ? O(15, y + 10.5, 7, 'skel') + R(28, y + 7.5, n.length * 4.8, 6, 3, 'skel') + R(rx, y + 8.5, 152 - rx, 5, 2.5, 'skel')
              : O(15, y + 10.5, 7) + T(28, y + 13.5, n, TY.body, 'live') + T(rx, y + 13.1, role, TY.small));
          }).join('');
        const off = s.offline, lab = s.phase === 'error' ? 'Retry' : 'Reload', w = t => t.length * TY.body * 0.56;
        return part(20, 12, Z, 160, 72, 2, 6, top) +
          part(20, 92, Z, 56, 16, 5, 4, T((56 - w(lab)) / 2, 11, lab, TY.body, 'live'),
            { act: 'reload', down: s.pressed === 'reload', ring: s.kb && s.focus === 0 }) +
          part(124, 92, Z, 56, 16, 5, 4, (off ? R(0, 0, 56, 16, 4, 'fill-live') : '') + T((56 - w('Offline')) / 2, 11, 'Offline', TY.body, off ? 'on-live' : ''),
            { mod: off ? ' live' : '', act: 'net', down: s.pressed === 'net', ring: s.kb && s.focus === 1 });
      },
      act(s, a, redraw) {
        if (a === 'net') s.offline = !s.offline;
        else if (a === 'reload') {
          if (s.phase === 'loading') return;
          clearTimeout(s.t);
          s.phase = 'loading';
          s.t = setTimeout(() => { s.phase = s.offline ? 'error' : 'loaded'; redraw(); }, 1500);
        } else return;
        s.focus = a === 'net' ? 1 : 0;
        s.pressed = a;
      },
      key(s, k, redraw) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') s.focus = 1 - s.focus;
        else if (k === 'Enter' || k === ' ') this.act(s, s.focus ? 'net' : 'reload', redraw);
        else return false;
        s.kb = true;
      },
      read(s) {
        const net = s.offline ? 'offline' : 'online';
        const focus = s.kb ? ` · focus ${s.focus ? 'offline' : 'reload'}` : '';
        if (s.phase === 'loading') return `loading · busy · skeleton matches the rows · ${net}${focus}`;
        if (s.phase === 'error') return `failed · retry shown, no endless skeleton · ${net}${focus}`;
        return `loaded · 3 members · ${net}${focus}`;
      },
    },

    'Slider': {
      label: 'A \u00240 to \u0024500 price range slider with two thumbs. Click a thumb to focus it or a mark to jump the nearest thumb; arrows step by 10, Page Up and Down by 50, Home and End go to the ends, and the thumbs never cross.',
      init: () => ({ v: [100, 350], th: 0, note: '', kb: false }),
      set(s, v) {
        const i = s.th, lo = i ? s.v[0] + 50 : 0, hi = i ? 500 : s.v[1] - 50;
        s.v[i] = Math.max(lo, Math.min(hi, v));
        s.note = v === s.v[i] ? '' : v < 0 || v > 500 ? 'at the end' : 'held 50 apart, thumbs cannot cross';
      },
      draw(s) {
        const X = v => 24 + v * 0.304, [a, b] = s.v, val = `\u0024${a} to \u0024${b}`;
        let out = flat(T(20, 30, 'Price', TY.body) + T(180 - val.length * TY.body * 0.56, 30, val, TY.body, 'live'));
        out += part(20, 52, Z, 160, 8, 3, 3, R(X(a) - 20, 0, X(b) - X(a), 8, 0, 'fill-live'));
        s.v.forEach((v, i) => {
          out += part(X(v) - 7, 49, Z, 14, 14, 8, 7, i === s.th ? O(7, 7, 2.5, 'fill-live') : '', { mod: i === s.th ? ' live' : '', act: 't' + i, down: s.pressed === 't' + i, ring: s.kb && i === s.th });
        });
        [0, 1, 2, 3, 4, 5].forEach(m => {
          const t = '\u0024' + m * 100;
          out += part(X(m * 100) - 12, 78, Z, 24, 12, 5, 3, T((24 - t.length * TY.small * 0.56) / 2, 8.6, t, TY.small), { act: 'm' + m, down: s.pressed === 'm' + m });
        });
        return out;
      },
      act(s, a) {
        if (a[0] === 't') { s.th = +a[1]; s.note = ''; }
        else if (a[0] === 'm') { const m = +a[1] * 100; s.th = Math.abs(m - s.v[0]) <= Math.abs(m - s.v[1]) ? 0 : 1; this.set(s, m); }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        const step = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10, PageUp: 50, PageDown: -50 }[k];
        if (step) this.set(s, s.v[s.th] + step);
        else if (k === 'Home' || k === 'End') this.set(s, k === 'Home' ? -1 : 501);
        else return false;
        s.kb = true;
      },
      read(s) {
        return [`\u0024${s.v[0]} to \u0024${s.v[1]}`, `${s.th ? 'maximum' : 'minimum'} thumb`, s.note].filter(Boolean).join(' · ');
      },
    },

    'Spinner': {
      label: 'A results panel with Quick and Slow load buttons. The spinner waits 300ms before it shows, so the quick load never flashes it. Click a button, or use the left and right arrows and Enter.',
      init: () => ({ phase: 'done', speed: '', shown: false, focus: 0, kb: false }),
      draw(s) {
        const list = T(8, 14, 'Results', TY.body, 'live') + lines(8, 28, 144, 4, 10);
        const body = s.phase === 'spin'
          ? `<circle class="stroke-live spin" cx="46" cy="34" r="9" stroke-dasharray="26 12"/>` + T(61, 36.6, 'Loading results', TY.small)
          : s.phase === 'wait' ? `<g opacity="0.4">${list}</g>` : list;
        let out = part(20, 12, Z, 160, 68, 2, 6, body);
        ['quick', 'slow'].forEach((a, i) => {
          const t = i ? 'Slow' : 'Quick';
          out += part(i ? 120 : 20, 92, Z, 60, 16, 5, 4, T((60 - t.length * TY.body * 0.56) / 2, 11, t, TY.body, 'live'),
            { act: a, down: s.pressed === a, ring: s.kb && s.focus === i });
        });
        return out;
      },
      act(s, a, redraw) {
        if (a !== 'quick' && a !== 'slow') return;
        clearTimeout(s.t); clearTimeout(s.t2);
        s.speed = a; s.phase = 'wait'; s.shown = false; s.focus = a === 'slow' ? 1 : 0; s.pressed = a;
        const done = () => { s.phase = 'done'; redraw(); };
        if (a === 'quick') s.t = setTimeout(done, 150);
        else {
          s.t = setTimeout(() => { s.phase = 'spin'; s.shown = true; redraw(); }, 300);
          s.t2 = setTimeout(done, 2200);
        }
      },
      key(s, k, redraw) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') s.focus = 1 - s.focus;
        else if (k === 'Enter' || k === ' ') this.act(s, s.focus ? 'slow' : 'quick', redraw);
        else return false;
        s.kb = true;
      },
      read(s) {
        const focus = s.kb ? ` · focus ${s.focus ? 'slow' : 'quick'}` : '';
        if (s.phase === 'wait') return `${s.speed} load · waiting 300ms before any spinner${focus}`;
        if (s.phase === 'spin') return `loading results · announced once${focus}`;
        return (s.speed ? `${s.speed} load done · spinner ${s.shown ? 'shown' : 'never shown'}` : 'results loaded') + focus;
      },
    },

    'Stepper': {
      label: 'A four step checkout stepper with a Next button. Click Next or press Enter to finish a step, click an earlier step or press the left arrow to go back; steps past the next one stay locked.',
      steps: ['Cart', 'Ship', 'Pay', 'Review'],
      init: () => ({ cur: 1, max: 1, placed: false, note: '', kb: false }),
      draw(s) {
        const xs = [20, 63, 106, 149], last = s.placed ? 3 : s.max, w = t => t.length * TY.body * 0.56;
        let out = flat([0, 1, 2].map(i => L(xs[i] + 20, 34, xs[i + 1], 34, i < last ? 'stroke-live' : 'detail')).join('') +
          this.steps.map((n, i) => T(xs[i] + 10 - w(n) / 2, 62, n, TY.body, i === s.cur && !s.placed ? 'live' : '')).join('') +
          (s.note ? T(20, 94, s.note, TY.body, 'live') : ''));
        this.steps.forEach((n, i) => {
          const cur = i === s.cur && !s.placed, done = s.placed || (i < s.max && !cur), locked = i > s.max;
          const p = part(xs[i], 24, Z, 20, 20, 5, 10, done ? G.check(10, 10) : T(10 - w(String(i + 1)) / 2, 13, String(i + 1), TY.body, cur ? 'live' : ''),
            { mod: cur ? ' live' : '', act: 's' + i, down: s.pressed === 's' + i, ring: s.kb && cur });
          out += locked ? `<g opacity="0.4">${p}</g>` : p;
        });
        const t = s.placed ? 'Restart' : s.cur === 3 ? 'Place order' : 'Next';
        return out + part(120, 80, Z, 60, 22, 5, 4, T((60 - w(t)) / 2, 14, t, TY.body, 'live'), { act: 'next', down: s.pressed === 'next' });
      },
      act(s, a) {
        s.note = '';
        if (a === 'next') {
          if (s.placed) { s.cur = 0; s.max = 0; s.placed = false; }
          else if (s.cur === 3) { s.placed = true; s.note = 'Order placed'; }
          else { s.cur++; s.max = Math.max(s.max, s.cur); }
        } else if (a[0] === 's') {
          const i = +a[1];
          if (s.placed) s.note = 'Order placed';
          else if (i > s.max) s.note = `Finish ${this.steps[s.max].toLowerCase()} first`;
          else s.cur = i;
        } else return;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'Enter') this.act(s, 'next');
        else if (k === 'ArrowRight' && s.cur < 3) this.act(s, 's' + (s.cur + 1));
        else if (k === 'ArrowLeft' && s.cur > 0) this.act(s, 's' + (s.cur - 1));
        else if (k === 'Home') this.act(s, 's0');
        else return false;
        s.kb = true;
      },
      read(s) {
        if (s.placed) return 'order placed · 4 of 4 complete';
        const base = `step ${s.cur + 1} of 4 · ${this.steps[s.cur].toLowerCase()} · ${s.max} complete`;
        return s.note ? `blocked · ${s.note.toLowerCase()} · ${base}` : base;
      },
    },

    'Switch': {
      label: 'A Dark mode switch under a page preview. Click it or press Space; the preview changes at once while the thumb shows the setting saving.',
      init: () => ({ on: false, saving: false, kb: false }),
      draw(s) {
        const c = s.on ? 'skel' : 'detail';
        const page = (s.on ? `<rect class="fill-live" width="160" height="44" rx="6"/>` : '') + T(8, 26, 'Aa', TY.display, s.on ? 'on-live' : 'live') +
          R(36, 11, 80, 5, 2.5, c) + R(36, 20, 108, 5, 2.5, c) + R(36, 29, 60, 5, 2.5, c);
        return part(20, 14, Z, 160, 44, 2, 6, page) + flat(T(20, 90, 'Dark mode', TY.body, 'live')) +
          part(116, 72, Z, 64, 30, 5, 15, s.on ? `<rect class="fill-live" width="64" height="30" rx="15"/><rect class="skel" x="15" y="10" width="2" height="10" rx="1"/>` : O(47, 15, 4),
            { mod: s.on ? ' live' : '', act: 'sw', down: s.pressed === 'sw', ring: s.kb }) +
          part(s.on ? 151 : 119, 75, Z + 5, 26, 24, 3, 12, s.saving ? `<circle class="stroke-live spin" cx="13" cy="12" r="6" stroke-dasharray="26 12"/>` : '',
            { mod: s.on ? ' live' : '', act: 'sw', down: s.pressed === 'sw' });
      },
      act(s, a, redraw) {
        if (a !== 'sw') return;
        s.on = !s.on; s.saving = true; s.pressed = a;
        clearTimeout(s.t);
        s.t = setTimeout(() => { s.saving = false; redraw(); }, 900);
      },
      key(s, k, redraw) {
        if (k !== ' ') return false;
        s.kb = true;
        this.act(s, 'sw', redraw);
      },
      read(s) {
        return `dark mode ${s.on ? 'on' : 'off'} · ${s.saving ? 'applied, saving' : 'saved'}`;
      },
    },

    'Table': {
      label: 'A plan comparison table in a scroll region. Click the arrows, or focus it and use left, right, Home and End, to scroll columns; the Plan column stays pinned and numbers stay right aligned.',
      cols: [['Seats', '1', '10', '50'], ['Storage', '5 GB', '100 GB', '1 TB'], ['Price', '\u00240', '\u002412', '\u002440'], ['Uptime', '99%', '99.9%', '99.99%']],
      rows: ['Free', 'Team', 'Business'],
      init: () => ({ x: 0, note: '', kb: false }),
      draw(s) {
        const vis = this.cols.slice(s.x, s.x + 2), right = (t, edge, y, size, c) => T(edge - t.length * size * 0.55, y, t, size, c);
        let body = R(20, 14, 160, 64, 3) + L(72, 30, 72, 78, s.x ? 'stroke-live' : 'detail') + (s.kb ? ring(20, 14, 160, 64, 3) : '');
        this.rows.forEach((r, i) => {
          const y = 41 + i * 16;
          body += T(28, y, r, TY.body, 'live') + vis.map((c, j) => right(c[i + 1], 118 + j * 54, y, TY.body)).join('') + (i ? L(20, y - 11, 180, y - 11) : '');
        });
        body += R(44, 92, 112, 6, 3) + R(44 + s.x * 28, 92, 56, 6, 3, 'fill-live');
        const arrow = (a, x, d, on) => {
          const btn = part(x, 88, Z, 16, 14, 5, 3, G.chev(8, 7, d), { act: a, down: s.pressed === a });
          return on ? btn : `<g opacity="0.4">${btn}</g>`;
        };
        return flat(body) +
          part(20, 14, Z, 160, 16, 2, 3, T(8, 10.6, 'Plan', TY.small) + L(52, 0, 52, 16) + vis.map((c, j) => right(c[0], 98 + j * 54, 10.6, TY.small)).join('')) +
          arrow('left', 20, 'left', s.x > 0) + arrow('right', 164, 'right', s.x < 2);
      },
      act(s, a) {
        if (a !== 'left' && a !== 'right') return;
        const x = Math.max(0, Math.min(2, s.x + (a === 'left' ? -1 : 1)));
        s.note = x === s.x ? (a === 'left' ? 'at start' : 'at end') : '';
        s.x = x;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') this.act(s, k === 'ArrowLeft' ? 'left' : 'right');
        else if (k === 'Home' || k === 'End') { s.x = k === 'Home' ? 0 : 2; s.note = ''; }
        else return false;
        s.kb = true;
      },
      read(s) {
        const vis = this.cols.slice(s.x, s.x + 2).map(c => c[0].toLowerCase()).join(' and ');
        return ['plan comparison', vis, `${s.x + 1} of 3`, s.x && 'plan column pinned', s.note].filter(Boolean).join(' · ');
      },
    },

    'Tabs': {
      label: 'A tab list with three tabs over one panel. Click a tab, or move focus with Left and Right and press Enter to show its panel.',
      tabs: ['Overview', 'Activity', 'Settings'],
      init: () => ({ sel: 0, focus: 0, kb: false }),
      draw(s) {
        const x = i => 16 + i * 56;
        const panel = [
          lines(8, 14, 148, 4, 11),
          [0, 1, 2, 3].map(i => O(11, 12 + i * 12, 2.5) + L(20, 12 + i * 12, i % 2 ? 110 : 156, 12 + i * 12)).join(''),
          [0, 1, 2].map(i => L(8, 14 + i * 16, 100, 14 + i * 16) + R(134, 9 + i * 16, 22, 10, 5) + O(i === 1 ? 151 : 139, 14 + i * 16, 3)).join(''),
        ][s.sel];
        return flat(L(16, 36, 184, 36) + L(x(s.sel), 36, x(s.sel) + 52, 36, 'stroke-live wide')) + part(16, 44, Z, 168, 60, 2, 6, panel) +
          this.tabs.map((t, i) => part(x(i), 16, Z, 52, 16, 5, 3, T(8, 11, t, TY.body, i === s.sel ? 'live' : ''),
            { mod: i === s.sel ? ' live' : '', act: 't' + i, down: s.pressed === 't' + i, ring: s.kb && s.focus === i })).join('');
      },
      act(s, a) {
        if (!a.startsWith('t')) return;
        s.sel = s.focus = +a[1];
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowLeft') s.focus = (s.focus + (k === 'ArrowRight' ? 1 : 2)) % 3;
        else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : 2;
        else if (k === 'Enter' || k === ' ') this.act(s, 't' + s.focus);
        else return false;
        s.kb = true;
      },
      read(s) {
        const name = i => this.tabs[i].toLowerCase();
        const state = `${name(s.sel)} panel · ${s.sel + 1} of 3`;
        if (!s.kb) return state;
        return s.focus === s.sel ? `${state} · focus ${name(s.focus)}` : `${state} · focus ${name(s.focus)} · enter to show`;
      },
    },

    'Tag': {
      label: 'Three tasks with read-only status tags. Click Set status or press Enter to change the first task; each status has its own word and icon, and clicking a tag does nothing.',
      states: ['Draft', 'Review', 'Done', 'Overdue'],
      init: () => ({ st: 0, changes: 0, poked: 0, note: '' }),
      icon(st) {
        if (st === 'Draft') return O(10, 7, 3);
        if (st === 'Review') return O(10, 7, 3, 'stroke-live') + Pt('M10 4a3 3 0 0 1 0 6Z', 'fill-live');
        if (st === 'Done') return G.check(10, 7);
        return O(10, 7, 3, 'stroke-live') + Pt('M10 5.2v1.8l1.3 0.8', 'stroke-live');
      },
      draw(s) {
        const rows = [['Homepage', this.states[s.st]], ['Docs', 'Done'], ['Pricing', 'Draft']];
        let out = flat(rows.map((r, i) => T(20, 25 + i * 20, r[0], TY.body, i ? '' : 'live') + L(20, 32 + i * 20, 180, 32 + i * 20)).join(''));
        rows.forEach(([, st], i) => {
          const y = 17 + i * 20;
          out += flat(row('tag' + i, 122, y, 54, 10, `<g transform="translate(122 ${y - 2})">` + R(0, 2, 54, 10, 5, i ? 'detail' : 'stroke-live') +
            this.icon(st) + T(17, 9.6, st, TY.small, i ? '' : 'live') + '</g>', { r: 5 }));
        });
        return out + part(20, 86, Z, 64, 18, 5, 4, T(8, 12, 'Set status', TY.body, 'live'),
          { act: 'set', down: s.pressed === 'set', ring: s.kb });
      },
      act(s, a) {
        s.note = '';
        if (a === 'set') { s.st = (s.st + 1) % 4; s.changes++; s.pressed = a; }
        else if (a.startsWith('tag')) { s.poked++; s.note = `tag is not a button · ${s.poked} ${s.poked === 1 ? 'click' : 'clicks'} ignored`; }
      },
      key(s, k) {
        if (k !== 'Enter' && k !== ' ') return false;
        s.kb = true;
        this.act(s, 'set');
      },
      read(s) {
        return s.note || `homepage ${this.states[s.st].toLowerCase()} · text and icon, not color · ${s.changes} ${s.changes === 1 ? 'change' : 'changes'}`;
      },
    },

    'Textarea': {
      label: 'A description field with a 140 character limit. Click it to paste a sentence or type with the keyboard; it grows to five rows, and text past the limit is kept and flagged.',
      init: () => ({ paras: [0], kb: false, active: false }),
      count: s => s.paras.reduce((a, b) => a + b, 0) + s.paras.length - 1,
      rows: s => s.paras.flatMap(p => Array.from({ length: Math.max(1, Math.ceil(p / 30)) }, (_, k) => Math.min(30, p - k * 30))),
      draw(s) {
        const n = this.count(s), rows = this.rows(s), shown = rows.slice(-5), over = n - 140, on = s.active || s.kb;
        const d = Math.max(3, shown.length) * 10 + 8;
        const body = shown.map((len, i) => len > 0 ? L(8, 9 + i * 10, 8 + len / 30 * 136, 9 + i * 10, 'stroke-live') : '').join('');
        const end = shown[shown.length - 1], cx = 10 + end / 30 * 136, cy = 5 + (shown.length - 1) * 10;
        const caret = on ? L(cx, cy, cx, cy + 7, 'stroke-live') : '';
        const hint = !n && !on ? T(8, 12, 'What’s it about?', TY.body) : '';
        const bar = rows.length > 5 ? R(152, 3 + (rows.length - 5) / rows.length * (d - 6), 3, (d - 6) * 5 / rows.length, 1.5, 'fill-live') : '';
        const meta = over > 0
          ? O(24, 101, 4, 'stroke-live') + L(24, 98.8, 24, 101.6, 'stroke-live') + O(24, 103.4, 0.3, 'stroke-live') + T(32, 104, `${over} over limit, kept`, TY.body, 'live')
          : n >= 100 ? T(20, 104, `${n} / 140`, TY.body, 'live') : '';
        return flat(T(20, 23, 'Description', TY.body) + meta) +
          part(20, 34, Z, 160, d, 3, 4, body + caret + hint + bar, { mod: on ? ' live' : '', act: 'field', ring: s.kb }) +
          part(140, 12, Z, 40, 16, 5, 3, T(8, 11, 'Clear', TY.body, 'live'), { act: 'clear', down: s.pressed === 'clear' });
      },
      act(s, a) {
        if (a === 'field') { s.active = true; s.paras[s.paras.length - 1] += 26; }
        else if (a === 'clear') { s.paras = [0]; s.pressed = a; }
        else s.active = false;
      },
      key(s, k) {
        const last = s.paras.length - 1;
        if (k.length === 1) s.paras[last]++;
        else if (k === 'Enter') s.paras.push(0);
        else if (k === 'Backspace') { if (s.paras[last]) s.paras[last]--; else if (last) s.paras.pop(); }
        else return false;
        s.kb = true;
      },
      read(s) {
        const n = this.count(s), r = Math.min(5, Math.max(3, this.rows(s).length));
        const st = n > 140 ? `${n - 140} over limit · text kept · invalid` : `${n} of 140 · ${r} rows${this.rows(s).length > 5 ? ' · scrolling' : ''}${n >= 100 ? ' · count shown' : ''}`;
        return s.active || s.kb ? st + ' · editing' : st;
      },
    },

    'Toast': {
      label: 'An inbox with an Archive button that confirms with a toast. Click Archive or press Enter; click the toast or press F8 to pause its timer, Escape closes it, Undo brings the message back.',
      init: () => ({ left: 0, done: 0, batch: 0, paused: false, kb: false, note: '' }),
      tick(s, redraw) {
        clearTimeout(s.t);
        s.t = setTimeout(() => {
          if (!s.left || s.paused) return;
          if (--s.left === 0) s.note = 'toast timed out';
          else this.tick(s, redraw);
          redraw();
        }, 500);
      },
      draw(s) {
        const rest = 5 - s.done;
        let out = flat(Array.from({ length: rest }, (_, i) => R(20, 42 + i * 12, 8, 8, 2) + L(36, 46 + i * 12, i % 2 ? 140 : 180, 46 + i * 12)).join('') + (rest ? '' : T(20, 49, 'Inbox empty', TY.body)));
        out += part(20, 14, Z, 50, 18, 5, 4, T(8, 12, 'Archive', TY.body, rest ? 'live' : ''), { act: 'archive', down: s.pressed === 'archive', ring: s.kb && !s.paused });
        if (!s.left) return out;
        out += flat(R(88, 70, 96, 36, 5, 'dashed'));
        out += part(88, 70, Z + 24, 96, 36, 3, 5, (s.paused ? R(8, 6, 2.5, 8, 1, 'fill-live') + R(12.5, 6, 2.5, 8, 1, 'fill-live') : G.check(11.5, 10)) + T(20, 13, `${s.batch} archived`, TY.body, 'live') +
          R(8, 26, 40, 3, 1.5) + R(8, 26, s.left * 4, 3, 1.5, 'fill-live'),
          { mod: s.paused ? ' live' : '', act: 'toast', ring: s.paused });
        out += part(144, 91, Z + 27, 32, 12, 3, 3, T(6.5, 9, 'Undo', TY.body, 'live'), { act: 'undo', down: s.pressed === 'undo' });
        out += part(164, 72, Z + 27, 14, 14, 3, 3, G.x(7, 7, 'detail'), { act: 'close', down: s.pressed === 'close' });
        return out;
      },
      act(s, a, redraw) {
        s.note = '';
        if (a === 'archive') {
          if (s.done === 5) { s.note = 'nothing left to archive'; return; }
          s.batch = s.left ? s.batch + 1 : 1;
          s.done++; s.left = 10; s.paused = false; s.pressed = a;
          this.tick(s, redraw);
        } else if (!s.left) return;
        else if (a === 'toast') { s.paused = !s.paused; if (!s.paused) this.tick(s, redraw); }
        else if (a === 'undo') { s.done -= s.batch; s.left = 0; s.note = `undone · ${s.batch} restored`; s.pressed = a; }
        else if (a === 'close') { s.left = 0; s.note = 'toast closed'; s.pressed = a; }
        else if (s.paused) { s.paused = false; this.tick(s, redraw); }
      },
      key(s, k, redraw) {
        if (k === 'F8' && s.left) { s.paused = true; s.note = ''; }
        else if (k === 'Escape' && s.left) this.act(s, 'close', redraw);
        else if (k === 'Enter' || k === ' ') this.act(s, s.paused ? 'undo' : 'archive', redraw);
        else return false;
        s.kb = true;
      },
      read(s) {
        if (s.note) return `${s.note} · ${5 - s.done} in inbox`;
        if (!s.left) return `${5 - s.done} in inbox`;
        const msg = `${s.batch} archived · one toast, updated not stacked`;
        return s.paused ? `${msg} · paused while focused` : `${msg} · ${Math.ceil(s.left / 2)}s left`;
      },
    },

    'Toggle button': {
      label: 'Bold and Italic toggle buttons over a line of text. Click one, or use Left and Right to move focus and Enter to press it; the labels never change, only the pressed state.',
      keys: [['Bold', 'B', 700, 'normal'], ['Italic', 'I', 400, 'italic']],
      init: () => ({ on: [false, false], focus: 0, kb: false }),
      draw(s) {
        const [b, i] = s.on;
        let out = flat(`<g font-weight="${b ? 700 : 400}" font-style="${i ? 'italic' : 'normal'}">${T(36, 82, 'Quarterly plan', TY.title, b || i ? 'live' : '')}</g>` + lines(36, 94, 128, 2, 8));
        this.keys.forEach(([name, g, wt, st], k) => {
          const on = s.on[k];
          out += part(36 + k * 40, 18, Z, 34, 30, on ? 2 : 7, 5,
            (on ? `<rect class="fill-live" width="34" height="30" rx="5"/>` : cap(34, 30, 5)) +
            `<g font-weight="${wt}" font-style="${st}">${T(k ? 15.5 : 13.4, 19.2, g, TY.display, on ? 'on-live' : 'live')}</g>`,
            { mod: on ? ' live' : '', act: name, down: s.pressed === name, ring: s.kb && s.focus === k });
        });
        return out;
      },
      act(s, a) {
        const k = this.keys.findIndex(x => x[0] === a);
        if (k < 0) return;
        s.on[k] = !s.on[k];
        s.focus = k;
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowLeft' || k === 'ArrowRight') s.focus = 1 - s.focus;
        else if (k === 'Enter' || k === ' ') this.act(s, this.keys[s.focus][0]);
        else return false;
        s.kb = true;
      },
      read(s) {
        const st = this.keys.map(([n], k) => `${n.toLowerCase()} ${s.on[k] ? 'pressed' : 'not pressed'}`).join(' · ');
        return s.kb ? `${st} · focus ${this.keys[s.focus][0].toLowerCase()}` : st;
      },
    },

    'Toolbar': {
      label: 'A text formatting toolbar with an overflow menu. It is one Tab stop: Left and Right move between controls, Enter presses one, and Down opens the More menu.',
      items: ['Bold', 'Italic', 'Underline', 'More'],
      extra: ['Strike', 'Code'],
      init: () => ({ on: {}, focus: 0, menu: false, mi: 0, kb: false }),
      draw(s) {
        const m = s.on, glyph = ['B', 'I', 'U'], w = m.Bold ? 80 : 73;
        let out = flat(`<g font-weight="${m.Bold ? 700 : 400}" font-style="${m.Italic ? 'italic' : 'normal'}">${T(23, 74, 'Release notes', TY.title, 'live')}</g>` +
          (m.Underline ? L(23, 76.5, 23 + w, 76.5, 'stroke-live') : '') + (m.Strike ? L(23, 70.8, 23 + w, 70.8, 'stroke-live') : '') +
          (m.Code ? R(18, 63, w + 10, 17, 3, 'stroke-live') : '') + lines(23, 90, 140, 2, 8));
        out += part(20, 14, Z, 160, 26, 2, 6, L(126, 6, 126, 20));
        glyph.forEach((g, i) => {
          const on = m[this.items[i]], a = this.items[i];
          out += part(23 + i * 22, 17, Z + 2, 18, 20, on ? 2 : 5, 3,
            (on ? `<rect class="fill-live" width="18" height="20" rx="3"/>` : '') + T(i === 1 ? 7.8 : 6.5, 13, g, TY.body, on ? 'on-live' : 'live'),
            { mod: on ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && !s.menu && s.focus === i });
        });
        out += part(151, 17, Z + 2, 26, 20, s.menu ? 2 : 5, 3, O(8, 10, 1.3, 'fill-live') + O(13, 10, 1.3, 'fill-live') + O(18, 10, 1.3, 'fill-live'),
          { mod: s.menu ? ' live' : '', act: 'More', down: s.pressed === 'More', ring: s.kb && !s.menu && s.focus === 3 });
        if (!s.menu) return out;
        const items = this.extra.map((t, i) => row(t, 3, 3 + i * 12, 46, 12, T(8, 12 + i * 12, t, TY.body, m[t] ? 'live' : '') + (m[t] ? G.check(40, 9 + i * 12) : ''),
          { down: s.pressed === t, ring: s.kb && s.mi === i })).join('');
        return out + flat(R(128, 64, 52, 30, 5, 'dashed')) + part(128, 64, Z + 24, 52, 30, 3, 5, items);
      },
      act(s, a) {
        if (a === 'More') { s.menu = !s.menu; s.mi = 0; s.focus = 3; }
        else if (this.extra.includes(a)) { s.on[a] = !s.on[a]; s.menu = false; }
        else if (this.items.includes(a)) { s.on[a] = !s.on[a]; s.focus = this.items.indexOf(a); s.menu = false; }
        else { s.menu = false; return; }
        s.pressed = a;
      },
      key(s, k) {
        if (s.menu) {
          if (k === 'ArrowDown' || k === 'ArrowUp') s.mi = 1 - s.mi;
          else if (k === 'Enter' || k === ' ') this.act(s, this.extra[s.mi]);
          else if (k === 'Escape') s.menu = false;
          else return false;
        } else if (k === 'ArrowRight' || k === 'ArrowLeft') s.focus = (s.focus + (k === 'ArrowRight' ? 1 : 3)) % 4;
        else if (k === 'Home' || k === 'End') s.focus = k === 'Home' ? 0 : 3;
        else if (k === 'Enter' || k === ' ' || (k === 'ArrowDown' && s.focus === 3)) this.act(s, this.items[s.focus]);
        else return false;
        s.kb = true;
      },
      read(s) {
        const on = [...this.items, ...this.extra].filter(t => s.on[t]).map(t => t.toLowerCase());
        const marks = on.length ? on.join(' + ') : 'plain text';
        if (s.menu) return `${marks} · more menu open${s.kb ? ' · focus ' + this.extra[s.mi].toLowerCase() : ''}`;
        return s.kb ? `${marks} · focus ${this.items[s.focus].toLowerCase()} · 1 tab stop` : marks;
      },
    },

    'Tooltip': {
      label: 'Three icon-only buttons with tooltips. Click a button to rest the pointer on it and its tooltip appears after a short delay, then neighbors switch instantly; Left and Right focus them and show the tooltip too, Escape hides it.',
      tips: ['Copy link', 'Share', 'Delete'],
      init: () => ({ open: -1, wait: -1, focus: 0, kb: false, note: '' }),
      draw(s) {
        const icons = [R(11.8, 9.3, 6, 7, 1.5) + R(14.2, 11.7, 6, 7, 1.5), Pt('M16 16.5v-7m-2.5 2.5l2.5 -2.5l2.5 2.5M12 15v3.5h8v-3.5'), Pt('M12 11h8M14.5 11v-1.5h3v1.5M12.8 11l0.7 7.5h5l0.7 -7.5')];
        const spot = i => { const w = Math.round(this.tips[i].length * TY.body * 0.56 + 16); return [60 + i * 40 - w / 2, w]; };
        let out = s.wait >= 0 ? flat(R(spot(s.wait)[0], 42, spot(s.wait)[1], 16, 3, 'dashed')) : '';
        icons.forEach((ic, i) => {
          const a = 'b' + i, on = s.open === i || s.wait === i;
          out += part(44 + i * 40, 70, Z, 32, 28, 6, 5, cap(32, 28, 5) + ic.replace(/class="detail"/g, `class="${on ? 'stroke-live' : 'detail'}"`),
            { mod: on ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && s.focus === i });
        });
        if (s.open < 0) return out;
        const t = this.tips[s.open], [x, w] = spot(s.open);
        out += flat(R(x, 42, w, 16, 3, 'dashed'));
        out += part(x, 42, Z + 24, w, 16, 3, 3, `<rect class="fill-live" width="${w}" height="16" rx="3"/>` +
          Pt(`M${w / 2 - 4} 16l4 5l4 -5Z`, 'fill-live') + T(8, 11, t, TY.body, 'on-live'));
        return out;
      },
      act(s, a, redraw) {
        clearTimeout(s.t);
        s.note = '';
        if (!a.startsWith('b')) { s.open = s.wait = -1; s.note = 'pointer left · hidden'; return; }
        const i = +a[1];
        s.focus = i; s.pressed = a;
        if (s.open >= 0) { s.open = i; s.wait = -1; s.note = 'switched instantly, no delay'; return; }
        s.wait = i;
        s.t = setTimeout(() => { s.open = i; s.wait = -1; redraw(); }, 500);
      },
      key(s, k) {
        if (k === 'ArrowRight' || k === 'ArrowLeft') { s.focus = (s.focus + (k === 'ArrowRight' ? 1 : 2)) % 3; s.open = s.focus; s.note = 'shown on focus'; }
        else if (k === 'Escape' && s.open >= 0) { s.open = -1; s.note = `escape · focus stays on ${this.tips[s.focus].toLowerCase()}`; }
        else return false;
        clearTimeout(s.t);
        s.wait = -1; s.kb = true;
      },
      read(s) {
        if (s.wait >= 0) return `hover ${this.tips[s.wait].toLowerCase()} · waiting 500ms`;
        if (s.open >= 0) return `tooltip ${this.tips[s.open].toLowerCase()}${s.note ? ' · ' + s.note : ''}`;
        return s.note || 'no tooltip';
      },
    },

    'Tree view': {
      label: 'A file tree. Click a folder to open or close it and a file to select it; Up and Down move, Right opens or steps into a folder, Left closes or steps out to the parent, and typing a letter jumps to a match.',
      nodes: [['src', 1, -1], ['components', 2, 0], ['Button.tsx', 3, 1], ['Tabs.tsx', 3, 1], ['index.ts', 2, 0], ['docs', 1, -1], ['intro.md', 2, 5]],
      init: () => ({ open: { 0: true, 1: true, 5: false }, sel: 2, kb: false }),
      folder(i) { return i in this.nodes.reduce((m, n) => (n[2] >= 0 && (m[n[2]] = 1), m), {}); },
      vis(s) {
        const shown = i => { const p = this.nodes[i][2]; return p < 0 || (s.open[p] && shown(p)); };
        return this.nodes.map((_, i) => i).filter(shown);
      },
      draw(s) {
        const v = this.vis(s), d = v.length * 12 + 12;
        let rows = '';
        v.forEach((i, r) => {
          const [name, lvl, p] = this.nodes[i], x = 6 + (lvl - 1) * 12, y = 6 + r * 12, on = s.sel === i, f = this.folder(i), a = 'n' + i, c = on ? 'stroke-live' : 'detail';
          const tx = x + 7, ty = y + 6;
          const glyph = f ? G.chev(tx, ty, s.open[i] ? 'down' : 'right', c) + Pt(`M${x + 14.5} ${y + 3}h3l1 1.2h4v5.6h-8Z`, c) : R(x + 15, y + 2, 7, 8, 1, c);
          if (p >= 0) rows += L(x - 5, y, x - 5, y + 12);
          rows += row(a, x, y, 128 - x, 12, (on ? R(x, y, 128 - x, 12, 2, 'stroke-live') : '') + glyph + T(x + 26, y + 9, name, TY.body, on ? 'live' : ''),
            { down: s.pressed === a, ring: on && s.kb });
        });
        return part(32, Math.round(60 - d / 2), Z, 136, d, 2, 6, rows);
      },
      act(s, a) {
        if (!a.startsWith('n')) return;
        const i = +a.slice(1);
        if (this.folder(i)) s.open[i] = !s.open[i];
        s.sel = i; s.pressed = a;
      },
      key(s, k) {
        const v = this.vis(s), r = v.indexOf(s.sel), f = this.folder(s.sel);
        if (k === 'ArrowDown' || k === 'ArrowUp') s.sel = v[Math.min(v.length - 1, Math.max(0, r + (k === 'ArrowDown' ? 1 : -1)))];
        else if (k === 'Home' || k === 'End') s.sel = v[k === 'Home' ? 0 : v.length - 1];
        else if (k === 'ArrowRight' && f) { if (s.open[s.sel]) s.sel = v[r + 1]; else s.open[s.sel] = true; }
        else if (k === 'ArrowLeft') { if (f && s.open[s.sel]) s.open[s.sel] = false; else if (this.nodes[s.sel][2] >= 0) s.sel = this.nodes[s.sel][2]; else return false; }
        else if ((k === 'Enter' || k === ' ') && f) s.open[s.sel] = !s.open[s.sel];
        else if (k.length === 1 && /\w/.test(k)) {
          const hit = [...v.slice(r + 1), ...v.slice(0, r + 1)].find(i => this.nodes[i][0][0].toLowerCase() === k.toLowerCase());
          if (hit === undefined) return false;
          s.sel = hit;
        } else return false;
        s.kb = true;
      },
      read(s) {
        const v = this.vis(s), [name, lvl] = this.nodes[s.sel];
        const st = this.folder(s.sel) ? (s.open[s.sel] ? ' · expanded' : ' · collapsed') : '';
        return `${name.toLowerCase()}${st} · level ${lvl} · ${v.indexOf(s.sel) + 1} of ${v.length}`;
      },
    },

    'Visually hidden': {
      label: 'A page with a hidden skip link, a figure with a hidden unit and an icon-only Delete button with a hidden name. Up and Down move focus as Tab would, so the skip link appears on focus; click Reader to outline what only a screen reader hears.',
      init: () => ({ focus: -1, reader: false, kb: false, note: '' }),
      draw(s) {
        const hid = (x, y, w, d, t) => s.reader ? R(x, y, w, d, 3, 'dashed') + T(x + 8, y + d / 2 + 2.6, t, TY.small) : R(x, y + d / 2, 1, 1, 0, 'stroke-live');
        let out = flat(T(20, 46, 'Revenue', TY.body) + T(20, 64, '1,240', TY.display, 'live') + hid(60, 54, 66, 14, 'in thousands') +
          hid(54, 85, 66, 14, 'Delete draft') + (s.focus === 0 ? '' : hid(20, 14, 88, 18, 'Skip to content')));
        if (s.focus === 0) out += part(20, 14, Z, 88, 18, 5, 3, T(8, 12, 'Skip to content', TY.body, 'live'), { mod: ' live', act: 'skip', down: s.pressed === 'skip', ring: true });
        out += part(20, 81, Z, 26, 22, 5, 4, Pt('M9 8h8M11.5 8v-1.5h3v1.5M9.8 8l0.7 7.5h5l0.7 -7.5', s.focus === 1 ? 'stroke-live' : 'detail'),
          { mod: s.focus === 1 ? ' live' : '', act: 'del', down: s.pressed === 'del', ring: s.kb && s.focus === 1 });
        out += part(134, 81, Z, 46, 22, s.reader ? 2 : 5, 4, T(8, 14, 'Reader', TY.body, 'live'), { mod: s.reader ? ' live' : '', act: 'reader', down: s.pressed === 'reader' });
        return out;
      },
      act(s, a) {
        s.note = '';
        if (a === 'del') { s.focus = 1; s.note = 'delete draft, button'; }
        else if (a === 'skip') { s.focus = -1; s.note = 'jumped to main content'; }
        else if (a === 'reader') s.reader = !s.reader;
        else { s.focus = -1; return; }
        s.pressed = a;
      },
      key(s, k) {
        if (k === 'ArrowDown' || k === 'ArrowUp') { s.focus = s.focus === (k === 'ArrowDown' ? 0 : 1) ? 1 - s.focus : (k === 'ArrowDown' ? 0 : 1); s.note = ''; }
        else if (k === 'Enter' || k === ' ') { if (s.focus < 0) return false; this.act(s, s.focus ? 'del' : 'skip'); }
        else return false;
        s.kb = true;
      },
      read(s) {
        const view = s.reader ? 'hidden text outlined' : 'hidden text clipped to 1px';
        if (s.note) return `${s.note} · ${view}`;
        if (s.focus === 0) return `skip to content, link · visible on focus · ${view}`;
        if (s.focus === 1) return `delete draft, button · ${view}`;
        return `nothing focused · ${view}`;
      },
    },
  };

  function mount(fig, name) {
    const d = DEMOS[name], s = d.init(), svg = fig.querySelector('svg'), out = fig.querySelector('.demo-out');
    const redraw = () => { svg.innerHTML = plate + d.draw(s); out.textContent = d.read(s); s.pressed = null; };
    svg.addEventListener('click', e => {
      const hit = e.target.closest('.hit');
      s.kb = false;
      d.act(s, hit ? hit.dataset.act : 'outside', redraw);
      redraw();
    });
    svg.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (d.key(s, e.key, redraw) === false) return;
      e.preventDefault();
      redraw();
    });
    redraw();
  }

  window.DEMOS = {
    has: name => name in DEMOS,
    // The figure's markup; call mount once it is in the page.
    html: name => `<svg class="iso" viewBox="-118 -36 306 210" tabindex="0" role="application" aria-roledescription="interactive figure" aria-label="${DEMOS[name].label}"></svg>` +
      `<span class="demo-out sr-only" aria-live="polite"></span>`,
    mount,
  };
})();
