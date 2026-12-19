// Working isometric figures for Component A–Z pages: each one is the component itself, operable by pointer and keyboard,
// announcing what it just did to screen readers. Drawn with the kit figures.js exposes as window.ISO.
(() => {
  const K = window.ISO;
  if (!K) return;
  const { P, TOP, FRONT, SIDE, box, R, L, Pt, O, T, lines, chev, check, close, cap } = K;
  const Z = 6, W = 200, D = 120;
  const plate = box(0, 0, 0, W, D, Z, 8);
  const flat = inner => `<g transform="${TOP(0, 0, Z)}">${inner}</g>`;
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
        let y = 10, out = '';
        this.items.forEach((name, i) => {
          const open = s.open === i, act = 'i' + i;
          out += part(20, y, Z, 160, 18, 4, 3,
            T(10, 12.5, name, 9, open ? 'live' : '') + (open ? chev(144, 7) : Pt('M146 5l4 4l-4 4')),
            { mod: open ? ' live' : '', act, down: s.pressed === act, ring: s.kb && s.focus === i });
          y += 18;
          if (open) { out += flat(lines(30, y + 9, 130, 3, 8)); y += 30; } else y += 4;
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

    'Button': {
      label: 'A Save button under a project name field. Click it or press Enter to save; clicks during saving are blocked.',
      init: () => ({ phase: 'idle', saves: 0, blocked: 0 }),
      draw(s) {
        const face = s.phase === 'loading'
          ? `<circle class="stroke-live spin" cx="42" cy="15" r="6" stroke-dasharray="26 12"/>`
          : s.phase === 'saved' ? check(22, 15) + T(38, 19, 'Saved', 11, 'live') : T(29, 19, 'Save', 11, 'live');
        return flat(T(30, 13, 'Project name', 7.5) + R(30, 18, 140, 20, 3) + T(38, 31.5, 'Q3 roadmap', 8.5, 'live') + L(87, 23, 87, 33, 'stroke-live')) +
          part(86, 66, Z, 84, 30, 10, 6, cap(84, 30, 6) + face, { mod: ' live', act: 'save', down: s.pressed === 'save', ring: s.kb });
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

    'Dialog': {
      label: 'A file list with a Delete button that opens a confirm dialog. Tab moves between Cancel and Delete, Escape cancels.',
      init: () => ({ open: false, focus: 0, deleted: false, note: '' }),
      draw(s) {
        const page = s.deleted
          ? R(20, 12, 160, 60, 4, 'dashed') + T(80, 45, 'No files', 8)
          : [0, 1, 2, 3].map(i => R(20, 12 + i * 15, 10, 10, 2) + L(38, 17 + i * 15, i % 2 ? 130 : 160, 17 + i * 15)).join('');
        let out = `<g${s.open ? ' opacity="0.4"' : ''}>${flat(page)}` +
          part(20, 84, Z, 60, 22, 6, 4, T(s.deleted ? 12 : 15, 14.5, s.deleted ? 'Restore' : 'Delete', 8.5, 'live'),
            { act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open }) + '</g>';
        if (!s.open) return out;
        out += flat(R(48, 16, 112, 80, 6, 'dashed'));
        out += part(48, 16, Z + 34, 112, 80, 4, 6, T(10, 16, 'Delete “Q3 roadmap”?', 8.5, 'live') + T(10, 27, 'This removes 14 files.', 7) + T(10, 35, "You can't undo this.", 7));
        out += part(76, 78, Z + 38, 38, 14, 3, 3, T(8, 9.5, 'Cancel', 7.5), { act: 'cancel', down: s.pressed === 'cancel', ring: s.focus === 0 });
        out += part(118, 78, Z + 38, 36, 14, 3, 3, `<rect class="fill-live" width="36" height="14" rx="3"/>` + T(7, 9.5, 'Delete', 7.5, 'on-live'),
          { act: 'delete', down: s.pressed === 'delete', ring: s.focus === 1 });
        return out;
      },
      act(s, a) {
        s.note = '';
        if (s.open) {
          if (a === 'cancel') { s.open = false; s.note = 'cancelled · focus back on Delete'; }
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
    'Alert': {
      label: 'A payment form whose Pay button fails and shows an alert with a next step. Click Pay or press Enter, click Retry in the alert, and close it with its close button or Escape.',
      init: () => ({ tone: '', tries: 0, note: 'no alert' }),
      draw(s) {
        let out = flat(T(20, 64, 'Card number', 7.5) + R(20, 68, 110, 18, 3) + T(27, 80, '4242 4242 4242', 8, 'live'));
        if (s.tone) {
          const bad = s.tone === 'danger';
          out += part(20, 12, Z, 160, 36, 3, 4,
            (bad ? R(0, 0, 3, 36, 1.5, 'fill-live') : '') + O(14, 13, 6, 'stroke-live') +
            (bad ? T(12.4, 16, '!', 8, 'live') : check(10.5, 13, 0.6)) +
            T(26, 16, bad ? 'Card declined' : 'Payment sent', 8.5, 'live') +
            T(26, 28, bad ? 'Try again or use another card.' : 'A receipt is on its way.', 6.5));
          if (bad) out += part(124, 18, Z + 3, 34, 13, 2, 3, T(8, 9, 'Retry', 7.5, 'live'), { mod: ' live', act: 'retry', down: s.pressed === 'retry' });
          out += part(166, 16, Z + 3, 10, 10, 2, 2, close(2, 2), { act: 'x', down: s.pressed === 'x' });
        }
        return out + part(140, 66, Z, 40, 22, 6, 4, cap(40, 22, 4) + T(12, 14, 'Pay', 9, 'live'),
          { mod: ' live', act: 'pay', down: s.pressed === 'pay', ring: s.kb });
      },
      act(s, a) {
        if (a === 'pay') {
          s.tries++;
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
        const n = s.open ? 5 : 3;
        let out = '';
        for (let i = 0; i <= n; i++) {
          const x = 30 + i * 24, foc = s.focus === i, act = i < n ? 'a' + i : 'more';
          let top;
          if (i === n) top = T(s.open ? 5 : 7, 16, s.open ? 'Less' : '+2', 7.5, foc ? 'live' : '');
          else {
            const [, ini, st, img] = this.people[i];
            top = (img ? O(13, 10, 4.5) + Pt('M5 21a8 7 0 0 1 16 0') : T(6.5, 16, ini, 7.5, foc ? 'live' : '')) +
              (st ? O(18.5, 21, 4.4, 'face top') + O(18.5, 21, 2.8, st === 'online' ? 'fill-live' : 'stroke-live') : '');
          }
          out += part(x, 24, Z, 26, 26, 4, 13, top, { mod: foc ? ' live' : '', act, down: s.pressed === act, ring: s.kb && foc });
        }
        const p = this.people[s.focus];
        return out + flat(p && s.focus < n ? T(30, 82, p[0], 9, 'live') + T(30, 94, p[2] || 'offline', 7) : T(30, 82, s.open ? 'All 5 shown' : '2 more', 9, 'live'));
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
        const txt = s.n > 99 ? '99+' : String(s.n), w = 8 + txt.length * 4.6;
        let out = part(60, 40, Z, 44, 40, 6, 8,
          cap(44, 40, 8) + Pt('M14 27h16M16 27v-7a6 6 0 0 1 12 0v7M20 30a2 2 0 0 0 4 0', 'stroke-live'),
          { act: 'bell', down: s.pressed === 'bell', ring: s.kb });
        if (s.n) out += part(98, 34, Z + 6, w, 12, 3, 6, R(0, 0, w, 12, 6, 'fill-live') + T(4, 8.8, txt, 7.5, 'on-live'));
        return out + part(132, 82, Z, 44, 20, 5, 4, T(12, 13, 'Ping', 8.5, 'live'), { act: 'ping', down: s.pressed === 'ping' });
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
        const y = s.shut ? 14 : 46;
        let out = '';
        if (!s.shut) out += part(10, 10, Z, 180, 20, 3, 3,
          Pt('M8 14l5 -9l5 9Z', 'stroke-live') + L(13, 8.5, 13, 11, 'stroke-live') + T(24, 13, 'Maintenance Sunday 02:00', 7.5, 'live') + T(130, 13, 'Status', 7.5) + L(130, 15, 156, 15)) +
          part(170, 14, Z + 3, 12, 12, 2, 2, close(3, 3), { act: 'x', down: s.pressed === 'x' });
        this.pages.forEach((p, i) => {
          const on = s.page === i;
          out += part(10 + i * 46, y, Z, 42, 14, 3, 3, T(8, 9.5, p, 7.5, on ? 'live' : ''),
            { mod: on ? ' live' : '', act: 'p' + i, down: s.pressed === 'p' + i, ring: s.kb && on });
        });
        return out + flat(T(14, y + 36, this.pages[s.page], 10, 'live') + lines(14, y + 46, 160, s.shut ? 6 : 2, 9));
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
        const st = this.stops(s);
        let x = 12, out = '', flats = '';
        st.filter(c => c !== 'child').forEach(c => {
          const name = c === 'more' ? '...' : this.names[c], w = name.length * 4.3 + 6, act = c === 'more' ? 'more' : 'c' + c;
          out += part(x, 14, Z, w, 13, 2, 2, T(3, 9, name, 7.5) + (c === 'more' ? '' : L(3, 10.5, w - 3, 10.5)),
            { act, down: s.pressed === act, ring: s.kb && st[s.focus] === c });
          x += w;
          flats += Pt(`M${x + 2.5} 17.5l3 3l-3 3`);
          x += 8;
        });
        const cur = this.names[s.depth];
        flats += T(x, 23.5, cur, 7.5, 'live') + T(14, 50, cur, 11, 'live') + lines(14, 60, 130, 2, 8);
        out += flat(flats);
        if (s.depth < 4) {
          const c = this.names[s.depth + 1], w = c.length * 4.6 + 26;
          out += part(14, 84, Z, w, 16, 4, 3, T(8, 11, c, 8, 'live') + Pt(`M${w - 11} 5l3 3l-3 3`, 'stroke-live'),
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
        return `${trail.length} levels · current ${trail[s.depth]}, not a link${hidden}${at}`;
      },
    },

    'Button group': {
      label: 'An attached split button: Save, plus an arrow that opens other ways to save. Click Save or press Enter; click the arrow or press the down arrow to open the menu, then Enter picks and Escape closes.',
      opts: ['Save as draft', 'Save and close'],
      init: () => ({ open: false, focus: 0, last: '', n: 0, note: '' }),
      draw(s) {
        let out = flat(lines(14, 24, 70, 5, 9) + T(18, 100, s.last || 'Unsaved', 8, s.last ? 'live' : '')) +
          part(100, 82, Z, 58, 22, 6, 4, T(18, 14.5, 'Save', 9, 'live'), { mod: ' live', act: 'save', down: s.pressed === 'save', ring: s.kb && !s.open }) +
          part(158, 82, Z, 24, 22, 6, 4, chev(8, 9), { mod: s.open ? ' live' : '', act: 'menu', down: s.pressed === 'menu' });
        if (!s.open) return out;
        out += flat(R(96, 18, 86, 44, 4, 'dashed')) + part(96, 18, Z + 20, 86, 44, 3, 4);
        this.opts.forEach((o, i) => {
          const on = s.focus === i;
          out += part(100, 22 + i * 19, Z + 23, 78, 16, 2, 3, T(6, 11, o, 7.5, on ? 'live' : ''),
            { mod: on ? ' live' : '', act: 'opt' + i, down: s.pressed === 'opt' + i, ring: s.kb && on });
        });
        return out;
      },
      act(s, a) {
        s.note = '';
        if (a === 'save') { s.open = false; s.last = 'Saved'; s.n++; }
        else if (a === 'menu') { s.open = !s.open; s.focus = 0; }
        else if (a.startsWith('opt')) { s.open = false; s.last = this.opts[+a[3]].replace('Save', 'Saved'); s.n++; }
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

    'Calendar': {
      label: 'A month calendar for booking one day, with the week starting Monday. Click a day or the month arrows, or use the arrow keys, Page Up and Page Down for months, Home and End for the week, and Enter to pick.',
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      init: () => ({ f: new Date(2026, 11, 17), sel: '', note: '' }),
      draw(s) {
        const y0 = s.f.getFullYear(), m = s.f.getMonth(), lead = (new Date(y0, m, 1).getDay() + 6) % 7, days = new Date(y0, m + 1, 0).getDate();
        let out = flat(T(22, 22, `${this.months[m]} ${y0}`, 9, 'live') + 'MTWTFSS'.split('').map((c, i) => T(29 + i * 22, 36, c, 6.5)).join('')) +
          part(146, 12, Z, 14, 14, 3, 3, Pt('M8 4l-3 3l3 3', 'stroke-live'), { act: 'prev', down: s.pressed === 'prev' }) +
          part(164, 12, Z, 14, 14, 3, 3, Pt('M6 4l3 3l-3 3', 'stroke-live'), { act: 'next', down: s.pressed === 'next' });
        for (let d = 1; d <= days; d++) {
          const i = lead + d - 1, x = 22 + (i % 7) * 22, y = 42 + ((i / 7) | 0) * 11;
          const on = s.sel === `${y0}-${m}-${d}`, off = d % 10 === 4, act = 'd' + d;
          out += part(x, y, Z, 20, 9, 2, 2, (on ? R(0, 0, 20, 9, 2, 'fill-live') : '') +
            T(d < 10 ? 8 : 6, 7, String(d), 6.5, on ? 'on-live' : off ? '' : 'live') + (off ? L(4, 4.5, 16, 4.5) : ''),
            { act, down: s.pressed === act, ring: s.kb && d === s.f.getDate() });
        }
        return out;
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
          const x = 10 + i * 96, on = s.open === i, c = 'c' + i, b = 'b' + i;
          return part(x, 14, Z, 84, 92, 4, 5,
            R(8, 8, 68, 34, 3) + Pt('M8 40L28 24L40 32L56 18L76 34') + O(62, 18, 3) + T(8, 56, t, 8.5, 'live') +
            (on ? L(8, 58.5, 8 + t.length * 4.8, 58.5, 'stroke-live') : '') + T(8, 68, m, 6.5),
            { mod: on ? ' live' : '', act: c, down: s.pressed === c, ring: s.kb && s.focus === i * 2 }) +
            part(x + 62, 86, Z + 4, 14, 14, 2, 3, Pt('M4 3h6v8.5l-3 -2.5l-3 2.5Z', s.saved[i] ? 'fill-live' : 'stroke-live'),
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
        Pt('M8 46L40 26L56 34L84 18L132 44') + O(110, 16, 4),
        O(70, 26, 12) + O(70, 26, 6),
        [0, 1, 2].map(c => R(20 + c * 36, 12, 28, 28, 2)).join(''),
        lines(22, 16, 96, 4, 7),
      ],
      init: () => ({ i: 0, play: false, note: '' }),
      draw(s) {
        const dim = (on, d) => Pt(d, on ? 'stroke-live' : 'detail');
        let out = part(10, 30, Z, 16, 20, 4, 3, dim(s.i > 0, 'M10 6l-4 4l4 4'), { act: 'prev', down: s.pressed === 'prev' }) +
          part(30, 12, Z, 140, 58, 4, 4, R(8, 6, 124, 40, 3) + this.pics[s.i] + T(106, 54, `${s.i + 1} of 4`, 7, 'live')) +
          part(174, 30, Z, 16, 20, 4, 3, dim(s.i < 3, 'M6 6l4 4l-4 4'), { act: 'next', down: s.pressed === 'next' });
        for (let k = 0; k < 4; k++) out += part(70 + k * 14, 82, Z, 10, 10, 2, 5, k === s.i ? O(5, 5, 2.5, 'fill-live') : O(5, 5, 2),
          { act: 'g' + k, down: s.pressed === 'g' + k });
        return out + part(140, 80, Z, 30, 18, 4, 4, s.play ? Pt('M12 5v8M18 5v8', 'stroke-live') : Pt('M12 5l7 4l-7 4Z', 'stroke-live'),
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
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        const n = s.on.filter(Boolean).length, all = n === 3 ? 'on' : n ? 'mixed' : 'off';
        const mark = st => st === 'off' ? R(6, 3, 10, 10, 2) : R(6, 3, 10, 10, 2, 'stroke-live') +
          (st === 'on' ? check(8.3, 8.2, 0.62) : L(8.5, 8, 13.5, 8, 'stroke-live wide'));
        const ring = (i, w) => s.kb && s.focus === i ? R(-2, -2, w + 4, 20, 4, 'dashed') : '';
        let rows = L(11, 22, 11, 78) + hit('r0', 4, 4, 132, 16, ring(0, 132) + mark(all) + T(22, 11, 'All notifications', 8, all === 'off' ? '' : 'live'));
        this.items.forEach((name, i) => {
          const act = 'r' + (i + 1), st = s.on[i] ? 'on' : 'off', y = 26 + i * 20;
          rows += L(18, y - 2, 136, y - 2) + hit(act, 18, y, 118, 16, ring(i + 1, 118) + mark(st) + T(22, 11, name, 8, s.on[i] ? 'live' : ''));
        });
        return part(30, 12, Z, 140, 88, 3, 4, rows);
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
        else if (k === 'Enter') s.note = ' · enter submits the form, space toggles';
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
      pool: ['ada', 'lin', 'kay', 'max', 'sam', 'joe'],
      init: () => ({ chips: ['ada', 'lin', 'kay'], next: 3, sel: -1, note: '' }),
      draw(s) {
        let x = 20, out = flat(T(14, 22, 'To', 8)) +
          part(14, 30, Z, 172, 36, 2, 4, '', { act: 'field', mod: s.sel < 0 ? ' live' : '', down: s.pressed === 'field' });
        s.chips.forEach((name, i) => {
          const on = s.sel === i;
          out += part(x, 39, Z + 2, 38, 18, 4, 9, T(6, 12, name, 7.5, on ? 'live' : ''),
            { act: 'c' + i, mod: on ? ' live' : '', down: s.pressed === 'c' + i, ring: s.kb && on });
          out += part(x + 25, 43, Z + 6, 10, 10, 1, 2, Pt('M2 2l6 6M8 2l-6 6', on ? 'stroke-live' : 'detail'), { act: 'x' + i, down: s.pressed === 'x' + i });
          x += 41;
        });
        if (s.chips.length < 4 && s.sel < 0) out += `<g transform="${TOP(0, 0, Z + 2)}">${(s.chips.length ? '' : T(x + 4, 51, 'Add people', 7.5)) + L(x, 43, x, 53, 'stroke-live caret')}</g>`;
        return out;
      },
      remove(s, i) {
        s.note = `removed ${s.chips[i]}`;
        s.chips.splice(i, 1);
        s.sel = -1;
      },
      act(s, a) {
        s.note = '';
        if (a === 'field') s.sel = -1;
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
          else { s.chips.push(this.pool[s.next % this.pool.length]); s.next++; s.note = `added ${s.chips[n]}`; }
        } else if (k === 'Escape' && s.sel >= 0) s.sel = -1;
        else return false;
        s.kb = true;
      },
      read(s) {
        const count = `${s.chips.length} ${s.chips.length === 1 ? 'recipient' : 'recipients'}`;
        if (s.sel >= 0) return `${s.chips[s.sel]} highlighted · backspace removes it · ${count}`;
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
        let out = part(14, 10, Z, 98, 84, 3, 4);
        for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
          const on = s.c === c && s.r === r, act = `a${c}${r}`;
          out += part(19 + c * 15, 15 + r * 15, Z + 3, 12, 12, on ? 3 : 1, 2, on ? R(3, 3, 6, 6, 3, 'fill-live') : r ? lines(2, 3, 8, r, 2) : '',
            { act, mod: on ? ' live' : '', down: s.pressed === act, ring: s.kb && on });
        }
        out += flat(T(124, 18, 'Hex', 7) + R(124, 24, 62, 14, 3) + T(129, 34, hex, 8, 'live') +
          T(124, 52, 'Text on white', 7) + T(124, 65, ratio.toFixed(1) + ':1', 10, 'live') +
          (pass ? check(162, 59) + T(173, 65, 'AA', 7, 'live') : close(163, 59) + T(173, 65, 'AA', 7)));
        this.swatches.forEach(([name, c, r], i) => {
          const on = s.src === name, act = 's' + i;
          out += part(124 + i * 22, 92, Z, 19, 14, on ? 3 : 5, 3, T(3, 10, name, 7, on ? 'live' : ''), { act, mod: on ? ' live' : '', down: s.pressed === act });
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
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        const list = this.list(s), top = Math.max(0, s.hi - 2), shown = list.slice(top, top + 3);
        let out = flat(T(20, 10, 'Country', 7.5)) +
          part(20, 20, Z, 120, 20, 4, 4, T(8, 13, s.q || 'Start typing', 9, s.q ? 'live' : '') + L(10 + s.q.length * 5.2, 5, 10 + s.q.length * 5.2, 15, 'stroke-live caret') +
            (s.open ? Pt('M104 12l4 -4l4 4', 'stroke-live') : chev(104, 8)), { act: 'input', mod: ' live', down: s.pressed === 'input', ring: s.kb });
        if (!s.open) return out;
        const d = Math.max(shown.length, 1) * 13 + 5;
        const rows = shown.length ? shown.map((name, j) => {
          const i = top + j, y = 3 + j * 13;
          return (j ? L(4, y - 1, 116, y - 1) : '') + hit('o' + i, 3, y, 114, 12,
            (s.hi === i ? R(0, 0, 114, 12, 3, 'stroke-live') : '') + T(6, 8.5, name, 8, s.hi === i ? 'live' : '') + (s.value === name ? check(98, 6) : ''));
        }).join('') : T(9, 12, 'No matches', 8);
        return out + flat(R(20, 66, 120, d, 4, 'dashed')) + part(20, 66, Z + 20, 120, d, 3, 4, rows);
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
        const rows = Array.from({ length: s.files }, (_, i) => R(20, 12 + i * 12, 8, 8, 2) + L(36, 16 + i * 12, s.sorted ? 90 + i * 14 : [150, 110, 170, 96, 130, 120][i], 16 + i * 12)).join('');
        let out = `<g${s.open ? ' opacity="0.4"' : ''}>${flat(rows)}` +
          part(20, 90, Z, 66, 18, 4, 4, T(8, 12, 'Search', 8) + R(50, 4, 10, 10, 2) + T(53, 12, '/', 8), { act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open }) + '</g>';
        if (!s.open) return out;
        const list = this.list(s);
        out += flat(R(40, 14, 140, 76, 6, 'dashed')) +
          part(40, 14, Z + 30, 140, 76, 4, 6, T(10, 14, '>', 9, 'live') + T(s.q ? 20 : 23, 14, s.q || 'Search actions', 9, s.q ? 'live' : '') +
            L(20.5 + s.q.length * 5, 6, 20.5 + s.q.length * 5, 17, 'stroke-live caret') + L(6, 22, 134, 22) + (list.length ? '' : T(12, 36, 'No results', 8)));
        list.forEach(([name, sc], i) => {
          const on = s.hi === i, act = 'c' + i;
          out += part(46, 40 + i * 13, Z + 34, 128, 11, 1, 3, (on ? R(0, 0, 128, 11, 3, 'stroke-live') : '') + T(6, 8, name, 8, on ? 'live' : '') + R(112, 1.5, 9, 8, 2) + T(114.5, 8, sc, 7),
            { act, down: s.pressed === act });
        });
        return out;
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
      init: () => ({ files: ['plan', 'notes', 'brief'], row: 0, open: false, hi: 0, made: 0, note: '' }),
      draw(s) {
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        let rows = '';
        s.files.forEach((name, i) => {
          const on = s.row === i, y = 4 + i * 16;
          if (i) rows += L(4, y - 2, 104, y - 2);
          rows += hit('r' + i, 4, y, 80, 13, (on ? R(0, 0, 80, 13, 3, 'stroke-live') : '') + (s.kb && on && !s.open ? R(-2, -2, 84, 17, 4, 'dashed') : '') +
            R(5, 3.5, 6, 6, 1.5) + T(16, 9, name, 8, on ? 'live' : ''));
          rows += hit('m' + i, 88, y, 16, 13, R(0, 0, 16, 13, 3) + [5, 8, 11].map(x => O(x, 6.5, 0.9, on && s.open ? 'fill-live' : 'detail')).join(''));
        });
        if (!s.files.length) rows += hit('new', 4, 4, 100, 13, R(0, 0, 100, 13, 3, 'dashed') + T(16, 9, 'New file', 8));
        let out = part(14, 14, Z, 108, Math.max(s.files.length, 1) * 16 + 5, 3, 4, rows);
        if (!s.open) return out;
        const y = Math.min(14 + s.row * 16 + 30, 64);
        const menu = this.items.map((t, i) => {
          const on = s.hi === i, iy = 3 + i * 13;
          return (i ? L(4, iy - 1, 72, iy - 1) : '') + hit('i' + i, 3, iy, 70, 12, (on ? R(0, 0, 70, 12, 3, 'fill-live') : '') + T(6, 8.5, t, 8, on ? 'on-live' : ''));
        }).join('');
        return out + flat(R(104, y, 76, 44, 4, 'dashed')) + part(104, y, Z + 20, 76, 44, 3, 4, menu);
      },
      run(s, i) {
        const name = s.files[s.row];
        if (i === 0) { s.files[s.row] = name + ' v2'; s.note = `renamed ${name}`; }
        else if (i === 1) { if (s.files.length < 4) s.files.splice(s.row + 1, 0, name + ' copy'); s.note = `duplicated ${name}`; }
        else { s.files.splice(s.row, 1); s.row = Math.max(0, s.row - 1); s.note = `deleted ${name}`; }
        s.open = false;
      },
      act(s, a) {
        s.note = '';
        if (s.open && a[0] === 'i') this.run(s, +a[1]);
        else if (s.open && a[0] !== 'm') { s.open = false; s.note = 'menu closed'; if (a[0] !== 'r') return; s.row = +a[1]; }
        else if (a[0] === 'r') s.row = +a[1];
        else if (a === 'new') { s.files.push('untitled'); s.row = 0; }
        else if (a[0] === 'm') { s.row = +a[1]; s.open = !s.open || s.via !== a; s.hi = 0; s.via = a; }
        else return;
        s.pressed = a;
      },
      key(s, k) {
        s.note = '';
        if (s.open) {
          if (k === 'ArrowDown' || k === 'ArrowUp') s.hi = (s.hi + (k === 'ArrowDown' ? 1 : 2)) % 3;
          else if (k === 'Enter' || k === ' ') this.run(s, s.hi);
          else if (k === 'Escape') { s.open = false; s.note = `menu closed · focus back on ${s.files[s.row]}`; }
          else return false;
        } else if (!s.files.length) return false;
        else if (k === 'ArrowDown' || k === 'ArrowUp') s.row = Math.max(0, Math.min(s.files.length - 1, s.row + (k === 'ArrowDown' ? 1 : -1)));
        else if (k === 'ContextMenu' || k === 'F10') { s.open = true; s.hi = 0; s.via = 'key'; }
        else return false;
        s.kb = true;
      },
      read(s) {
        const name = s.files[s.row];
        if (s.open) return `menu for ${name} · ${this.items[s.hi].toLowerCase()} · opened by ${s.via === 'key' ? 'keyboard' : 'more button'}`;
        return [s.note, name ? `${name} selected` : 'no files', `${s.files.length} files`].filter(Boolean).join(' · ');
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
        const all = s.sel.length === 4, arrow = { none: 'M48 3l3 -3l3 3M48 7l3 3l3 -3', asc: 'M48 7l3 -4l3 4', desc: 'M48 3l3 4l3 -4' }[s.sort];
        const end = (x, y, str, cls) => T(x, y, str, 8, cls).replace('<text', '<text text-anchor="end"');
        let out = part(10, 10, Z, 180, 18, 3, 3, T(26, 12, 'Customer', 7.5));
        out += part(14, 14, Z + 3, 10, 10, 1, 2, all ? check(2, 5, 0.6) : s.sel.length ? L(3, 5, 7, 5, 'stroke-live') : '',
          { act: 'all', down: s.pressed === 'all', mod: s.sel.length ? ' live' : '' });
        out += part(130, 13, Z + 3, 56, 12, 1, 3, end(44, 8.5, 'Total', s.sort === 'none' ? '' : 'live') + Pt(arrow, s.sort === 'none' ? 'detail' : 'stroke-live'),
          { act: 'sort', down: s.pressed === 'sort', ring: s.kb && s.f === 0 });
        this.order(s).forEach(([id, name, total], i) => {
          const y = 38 + i * 16, on = s.sel.includes(id), act = 'r' + id;
          out += flat((on ? R(10, y - 4, 180, 14, 2, 'stroke-live') : L(10, y + 10, 190, y + 10)) + T(32, y + 6, name, 8, on ? 'live' : '') +
            end(174, y + 6, total.toLocaleString('en-US', { minimumFractionDigits: 2 }), on ? 'live' : ''));
          out += part(14, y - 2, Z, 10, 10, 2, 2, on ? check(2, 5, 0.6) : '', { act, mod: on ? ' live' : '', down: s.pressed === act, ring: s.kb && s.f === i + 1 });
        });
        if (s.sel.length) out += flat(R(10, 102, 84, 8, 2, 'fill-live') + T(14, 108.5, `${s.sel.length} selected`, 6.5, 'on-live'));
        return out;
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
      label: 'A date field you can type into, with a calendar button. Type digits to enter a date, or click the button or press Enter to open the calendar, then use arrows, Page Up and Page Down, and Enter; Escape closes.',
      init: () => ({ v: new Date(2026, 11, 18), cur: new Date(2026, 11, 18), buf: '', open: false, err: false, note: '' }),
      fmt: d => [d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('/') + '/' + d.getFullYear(),
      draw(s) {
        let shown = this.fmt(s.v), i = 0;
        if (s.buf) shown = 'MM/DD/YYYY'.replace(/[MDY]/g, c => s.buf[i++] || c);
        let out = flat(T(14, 12, 'Start date', 7.5) + T(14, 54, s.err ? 'Not a real date' : 'MM/DD/YYYY', 7, s.err ? 'live' : '')) +
          part(14, 24, Z, 84, 14, 4, 3, T(8, 10, shown, 8.5, s.buf || !s.open ? 'live' : ''), { act: 'field', mod: s.open ? '' : ' live', down: s.pressed === 'field', ring: s.kb && !s.open }) +
          part(102, 24, Z, 18, 14, 4, 3, R(4, 3, 10, 8, 1.5) + L(4, 5.5, 14, 5.5), { act: 'btn', down: s.pressed === 'btn' });
        if (!s.open) return out;
        const c = s.cur, y0 = c.getFullYear(), m0 = c.getMonth(), lead = new Date(y0, m0, 1).getDay(), days = new Date(y0, m0 + 1, 0).getDate();
        const month = c.toLocaleString('en-US', { month: 'long' }) + ' ' + y0;
        out += flat(R(96, 44, 92, 62, 4, 'dashed')) + part(96, 44, Z + 20, 92, 62, 3, 4, T(6, 9, month, 7.5, 'live') + T(76, 9, '‹ ›', 7.5));
        for (let d = 1; d <= days; d++) {
          const k = lead + d - 1, x = 98.5 + (k % 7) * 12.6, y = 56 + Math.floor(k / 7) * 8, act = 'd' + d;
          const sel = s.v.getFullYear() === y0 && s.v.getMonth() === m0 && s.v.getDate() === d, foc = c.getDate() === d;
          out += part(x, y, Z + 23, 11.5, 7, 0.5, 2, (sel ? R(0, 0, 11.5, 7, 2, 'fill-live') : '') + (foc && s.kb ? R(0, 0, 11.5, 7, 2, 'stroke-live') : '') +
            T(d < 10 ? 3.8 : 1.6, 6, String(d), 7, sel ? 'on-live' : foc ? 'live' : ''), { act, down: s.pressed === act });
        }
        return out;
      },
      pick(s, d) { s.v = new Date(d); s.cur = new Date(d); s.open = false; s.buf = ''; s.err = false; s.note = 'picked · focus back on the button'; },
      act(s, a) {
        s.note = '';
        if (a === 'btn') { s.open = !s.open; s.cur = new Date(s.v); }
        else if (a === 'field') { s.open = false; }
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
          else if (k === 'Escape') { s.open = false; s.note = 'closed · focus back on the button'; }
          else return false;
        } else if (/^\d$/.test(k)) {
          s.buf = s.buf.length >= 8 ? k : s.buf + k; s.err = false;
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

    'Disclosure': {
      label: 'A product description with a Show more button. Click it or press Enter or Space to reveal the rest below it; the label changes to Show less and the button stays put.',
      init: () => ({ open: false, n: 0 }),
      draw(s) {
        const label = s.open ? 'Show less' : 'Show more';
        return flat(T(14, 16, 'Description', 9, 'live') + lines(14, 28, 172, 2, 9) + (s.open ? L(16, 82, 16, 104) + lines(24, 84, 162, 3, 10) : '')) +
          part(14, 52, Z, 70, 16, 4, 4, T(8, 11, label, 8, 'live') + (s.open ? Pt('M56 10l4 -4l4 4', 'stroke-live') : chev(56, 6)),
            { mod: ' live', act: 'toggle', down: s.pressed === 'toggle', ring: s.kb });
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
      label: 'Two groups of content split by a divider. Click the divider or press Enter, Space or the arrow keys to switch between a plain line, a labeled or, and whitespace only.',
      modes: ['line', 'label', 'space'],
      init: () => ({ m: 0, n: 0 }),
      draw(s) {
        const mode = this.modes[s.m], gap = mode === 'space' ? 14 : 0, o = { act: 'div', down: s.pressed === 'div', ring: s.kb };
        let out = flat(T(14, 16, 'Sign in with email', 8.5, 'live') + R(14, 22, 172, 12, 3) + lines(20, 28, 70, 1)) +
          flat(T(14, 72 + gap, 'Sign in with a passkey', 8.5) + R(14, 78 + gap, 172, 12, 3) + lines(20, 84 + gap, 50, 1));
        if (mode === 'line') out += part(14, 50, Z, 172, 3, 1, 1, '', { ...o, mod: ' live' });
        else if (mode === 'label') out += part(14, 50, Z, 74, 3, 1, 1, '', { ...o, mod: ' live' }) + part(112, 50, Z, 74, 3, 1, 1, '', { ...o, mod: ' live' }) + flat(T(95, 54, 'or', 9, 'live'));
        else out += part(14, 50 + gap / 2, Z, 172, 3, 0.5, 1, '', { ...o, mod: ' ghost' });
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
      label: 'An order list with a non modal details drawer. Click an order or press Enter to open it; the list stays usable, so the up and down arrows switch orders while it is open. The x or Escape closes it.',
      orders: [['#1041', 'Ada', '3 items'], ['#1042', 'Lin', '1 item'], ['#1043', 'Kay', '5 items'], ['#1044', 'Max', '2 items']],
      init: () => ({ open: false, row: 1, note: '' }),
      draw(s) {
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        let rows = '';
        this.orders.forEach(([id, name], i) => {
          const on = s.row === i, y = 4 + i * 17, fill = on && s.open;
          if (i) rows += L(4, y - 2, 66, y - 2);
          rows += hit('r' + i, 4, y, 62, 14, (on ? R(0, 0, 62, 14, 3, fill ? 'fill-live' : 'stroke-live') : '') + (s.kb && on && !s.open ? R(-2, -2, 66, 18, 4, 'dashed') : '') +
            T(5, 9.5, id, 8, fill ? 'on-live' : on ? 'live' : '') + T(36, 9.5, name, 8, fill ? 'on-live' : on ? 'live' : ''));
        });
        let out = flat(T(12, 12, 'Orders', 8.5, 'live')) + part(12, 24, Z, 70, 74, 3, 4, rows);
        if (!s.open) return out;
        const [id, name, items] = this.orders[s.row];
        out += flat(R(112, 10, 78, 100, 4, 'dashed')) +
          part(112, 10, Z + 20, 78, 100, 4, 4, T(8, 14, 'Order ' + id, 8.5, 'live') + L(6, 22, 72, 22) + T(8, 34, name, 8) + T(8, 46, items, 7.5) + lines(8, 58, 58, 3, 9) +
            R(8, 84, 62, 12, 3, 'fill-live') + T(21, 92.5, 'Refund', 7.5, 'on-live'));
        out += part(175, 14, Z + 24, 11, 11, 1, 2, close(2.5, 2.5), { act: 'close', down: s.pressed === 'close', ring: s.kb });
        return out;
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
      items: [{ n: 'Pin' }, { n: 'Duplicate', k: 'D' }, { n: 'Move', off: true }, { n: 'Delete' }],
      init: () => ({ open: false, focus: 0, files: 2, pinned: false, note: '' }),
      draw(s) {
        const rows = s.files
          ? Array.from({ length: s.files }, (_, i) => R(14, 14 + i * 14, 10, 10, 2) + L(30, 19 + i * 14, i % 2 ? 70 : 86, 19 + i * 14) + (i === 0 && s.pinned ? O(92, 19, 2.5, 'fill-live') : '')).join('')
          : R(14, 14, 90, 30, 4, 'dashed') + T(38, 32, 'No files', 8);
        let out = flat(rows) + part(120, 12, Z, 66, 20, 5, 4, T(8, 13.5, 'Actions', 8.5, s.open ? 'live' : '') + chev(52, 8),
          { mod: s.open ? ' live' : '', act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open });
        if (!s.open) return out;
        out += flat(R(104, 46, 82, 62, 5, 'dashed')) + part(104, 46, Z + 20, 82, 62, 3, 5, L(4, 43, 78, 43));
        this.items.forEach((it, i) => {
          const y = 50 + i * 13 + (i === 3 ? 4 : 0), on = s.focus === i, act = it.off ? '' : 'i' + i;
          const top = T(6, 8, it.n, 7.5, on ? 'live' : '') + (i === 0 && s.pinned ? check(62, 5.5, 0.6) : '') + (it.k ? T(64, 8, it.k, 7) : '');
          const p = part(108, y, Z + 23, 74, 11, 1.5, 2, top, { mod: on ? ' live' : '', act, down: s.pressed === act, ring: s.kb && on });
          out += it.off ? `<g opacity="0.4">${p}</g>` : p;
        });
        return out;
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
        let out = part(14, 12, Z, 56, 16, 3, 8, T(8, 11, 'Archived', 7.5, s.filter ? 'live' : ''), { mod: s.filter ? ' live' : '', act: 'filter', down: s.pressed === 'filter' }) +
          part(140, 12, Z, 46, 16, 4, 4, T(13, 11, 'New', 8, 'live'), { mod: ' live', act: 'new', down: s.pressed === 'new', ring: s.kb && kind === 'list' });
        if (kind === 'list') {
          for (let i = 0; i < s.n; i++) out += part(14, 40 + i * 22, Z, 172, 14, 3, 3, R(5, 3, 8, 8, 2) + T(20, 10, this.names[i], 7.5) + close(160, 4),
            { act: 'r' + i, down: s.pressed === 'r' + i });
          return out;
        }
        const copy = { 'first use': ['No projects yet', 'Make one to start', 'Create'], 'cleared': ['All cleared', 'Nothing left to review', 'New project'], 'no results': ['No matches', 'Filter: Archived', 'Clear filter'] }[kind];
        const icon = kind === 'no results' ? O(10, 9, 5) + L(14, 13, 17, 16) : kind === 'cleared' ? check(5, 10) : Pt('M5 6h10v9H5Z M5 6l2 -2h4l2 2');
        out += flat(R(14, 38, 172, 72, 6, 'dashed') + T(62, 58, copy[0], 9, 'live') + T(62, 70, copy[1], 7.5));
        out += part(30, 46, Z, 20, 20, 8, 4, icon);
        return out + part(62, 84, Z, copy[2].length * 4.4 + 16, 16, 4, 4, T(8, 11, copy[2], 7.5, 'live'),
          { mod: ' live', act: 'cta', down: s.pressed === 'cta', ring: s.kb });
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
        let out = flat(R(14, 12, 172, 40, 6, 'dashed') + Pt('M30 36l0 -12m-5 5l5 -5l5 5') + T(44, 30, 'Drop files', 8) + T(44, 41, 'PDF or PNG, 10 MB', 7)) +
          part(124, 22, Z, 50, 18, 4, 4, T(9, 12, 'Browse', 8, 'live'), { mod: ' live', act: 'browse', down: s.pressed === 'browse', ring: s.kb });
        s.files.forEach((f, i) => {
          const bar = f.err ? T(64, 8.5, f.err, 7, 'live') : f.st === 'cancelled' ? T(64, 8.5, 'Cancelled', 7)
            : f.p < 100 ? R(64, 4, 64, 5, 2.5) + R(64, 4, Math.max(5, f.p * 0.64), 5, 2.5, 'fill-live') : check(64, 6.5, 0.7) + T(76, 8.5, f.size, 7);
          out += part(14, 62 + i * 16, Z, 172, 12, 2, 3, (f.err ? O(6, 6, 2.5, 'fill-live') : R(3.5, 3, 5, 6, 1)) + T(14, 8.5, f.name, 7, f.err ? 'live' : '') + bar + close(158, 3),
            { mod: f.err ? ' live' : '', act: 'x' + f.id, down: s.pressed === 'x' + f.id });
        });
        return out;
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
        const err = this.error(s), w = s.v.length * 4.6;
        const msg = err ? O(19, 75, 4, 'stroke-live') + T(17.6, 77.6, '!', 7, 'live') + T(28, 78, err, 8, 'live') : T(16, 78, 'We send the invite here', 7.5);
        return flat(T(16, 16, 'Work email', 8.5, 'live') + T(68, 16, 'required', 7) + msg) +
          part(14, 38, Z, 172, 22, 4, 5, (s.v ? T(8, 14.5, s.v, 8.5, 'live') : '') + (s.focus ? L(8.5 + w, 5, 8.5 + w, 17, 'stroke-live') : ''),
            { mod: s.focus || err ? ' live' : '', act: 'field', down: s.pressed === 'field', ring: s.kb && s.focus }) +
          part(130, 92, Z, 56, 18, 6, 4, T(17, 12, 'Next', 8.5, 'live'), { mod: ' live', act: 'next', down: s.pressed === 'next', ring: s.kb && !s.focus });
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
        const small = s.y > 0, d = small ? 16 : 24, top = small ? 3 : 5;
        const body = [s.y < 1 ? R(8, 16, 70, 12, 2) : ''].concat(Array.from({ length: 9 }, (_, i) => 38 + i * 9 - s.y * 16).filter(y => y > 4 && y < 64)
          .map((y, i) => L(8, y, i % 3 === 2 ? 110 : 164, y))).join('');
        let out = part(10, 30, Z, 180, 80, 2, 4, s.y < 1 ? body + T(14, 25, this.nav[s.cur], 8, 'live') : body,
          { act: 'page', down: s.pressed === 'page', ring: s.kb });
        out += part(10, 10, Z + 6, 180, d, top, 3, R(8, d / 2 - 5, 10, 10, 2, 'fill-live'));
        this.nav.forEach((n, i) => {
          const on = s.cur === i, x = 40 + i * 34;
          out += part(x, 10 + d / 2 - 6, Z + 6 + top, 30, 12, 1, 2, T(5, 8.5, n, 7.5, on ? 'live' : '') + (on ? L(5, 10.5, 5 + n.length * 4.3, 10.5, 'stroke-live') : ''),
            { act: 'n' + i, down: s.pressed === 'n' + i });
        });
        return out + part(150, 10 + d / 2 - 6, Z + 6 + top, 32, 12, 1.5, 3, T(5, 8.5, 'Sign in', 6.5));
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
          Pt('M14 6l2.4 5l5.3 .6l-4 3.6l1.1 5.3l-4.8 -2.7l-4.8 2.7l1.1 -5.3l-4 -3.6l5.3 -.6Z', s.fav ? 'fill-live' : 'stroke-live'),
          Pt('M20 20v-4a4 4 0 0 0 -4 -4h-9m4 -4l-4 4l4 4', 'stroke-live'),
          Pt('M8 9h12M10 9V7h8v2M9.5 9l1 11h7l1 -11', 'stroke-live'),
        ];
        let out = flat(s.gone ? R(14, 12, 172, 30, 4, 'dashed') + T(58, 31, 'Comment deleted', 8)
          : O(22, 20, 6) + T(34, 23, 'Sam', 8, 'live') + lines(34, 32, 140, 2, 7) + (s.replies ? T(140, 23, `${s.replies} ${s.replies === 1 ? 'reply' : 'replies'}`, 7) : ''));
        this.btns.forEach((a, i) => {
          const x = 44 + i * 44;
          out += flat(R(x - 8, 64, 44, 44, 8, 'dashed'));
          out += part(x, 72, Z, 28, 28, 5, 6, icons[i], { mod: s.focus === i ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && s.focus === i });
        });
        if (s.tip) {
          const t = this.lab(s, s.focus), w = t.length * 4.3 + 14, x = 58 + s.focus * 44 - w / 2;
          out += part(x, 54, Z + 16, w, 14, 3, 3, T(7, 10, t, 7.5, 'live'), { mod: ' live' });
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
        for (let u = 0; u <= 24; u += 2) grid += L(14 + u * 2.5, 10, 14 + u * 2.5, 70) + L(14, 10 + u * 2.5, 74, 10 + u * 2.5);
        let out = flat(`<g opacity="0.45">${grid}</g>` + R(19, 15, 50, 50, 2, 'dashed') + `<g transform="translate(14 10)">${this.glyph(s.sel, false, 2.5)}</g>` +
          T(92, 28, this.names[s.sel], 10, 'live') + T(92, 42, '24 grid', 8) + T(92, 54, '2 stroke', 8));
        this.names.forEach((n, i) => {
          const on = s.sel === i;
          out += part(14 + i * 44, 90, Z, 40, 18, on ? 3 : 5, 4, `<g transform="translate(13 2.5) scale(0.55)">${this.glyph(i, on)}</g>`,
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
          return k + R(3, 33, 24, 8, 1.5, 'stroke-live') + T(11, 39.5, '@', 7, 'live') + R(30, 33, 76, 8, 1.5) + R(109, 33, 28, 8, 1.5, 'stroke-live') + T(121, 39.5, '.', 8, 'live');
        }
        const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', t === 1 ? '+' : '.', '0', 'del'];
        return keys.map((c, i) => {
          const x = 4 + (i % 3) * 44.5, y = 2 + Math.floor(i / 3) * 10.3, hot = c === '.' || c === '+';
          return R(x, y, 42, 8.6, 1.5, hot ? 'stroke-live' : 'detail') + T(x + 21 - c.length * 2, y + 6.8, c, 6.5, hot ? 'live' : '');
        }).join('');
      },
      draw(s) {
        const [, , sample] = this.types[s.t], w = s.v.length * 4.4;
        let out = this.types.map(([n], i) => part(92 + i * 32, 8, Z, 30, 14, s.t === i ? 2 : 4, 3, T(15 - n.length * 2.1, 9.5, n, 7.5, s.t === i ? 'live' : ''),
          { mod: s.t === i ? ' live' : '', act: 't' + i, down: s.pressed === 't' + i, ring: s.kb && s.t === i })).join('');
        out += part(14, 40, Z, 172, 18, 4, 4, (s.v ? T(8, 12.5, s.v, 8.5, 'live') : T(8, 12.5, sample, 8.5)) + L(8.5 + w, 4, 8.5 + w, 14.5, 'stroke-live'), { mod: ' live' });
        return out + part(30, 68, Z, 140, 42, 3, 5, this.pad(s.t), { act: 'pad', down: s.pressed === 'pad' });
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
        const mod = s.mac ? '⌘' : 'Ctrl', mw = s.mac ? 12 : 22, fired = s.k && s.held;
        const seg = (x, w, on, n, a) => part(x, 10, Z, w, 16, on ? 2 : 5, 3, T(w / 2 - n.length * 2.2, 11, n, 7.5, on ? 'live' : ''), { mod: on ? ' live' : '', act: a, down: s.pressed === a });
        let out = seg(14, 34, s.mac, 'Mac', 'mac') + seg(50, 50, !s.mac, 'Windows', 'win');
        out += flat(R(14, 34, 172, 20, 4, fired ? 'stroke-live' : 'detail') + O(26, 44, 4) + L(29, 47, 32, 50) + T(38, 47.5, 'Search', 8.5, fired ? 'live' : '') +
          R(160 - mw, 38, mw, 12, 2) + T(160 - mw / 2 - (s.mac ? 3.5 : 7), 47, mod, 7) + R(164, 38, 12, 12, 2) + T(167, 47, 'K', 7) + T(89, 95, '+', 12));
        const cap = (x, w, down, n, a) => part(x, 76, Z, w, 30, down ? 4 : 10, 6, R(2.5, 2.5, w - 5, 25, 4) + T(w / 2 - n.length * (n.length > 1 ? 3.3 : 4.3), 20, n, 13, down ? 'live' : ''),
          { mod: down ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && a === 'mod' && !s.held });
        return out + cap(80 - (s.mac ? 34 : 48), s.mac ? 34 : 48, s.held, mod, 'mod') + cap(110, 34, s.k, 'K', 'k');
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
        const f = s.kb ? this.targets(s)[s.focus] : '';
        const link = (a, x, y, str, size, under, extra = '') => {
          const w = str.length * size * 0.5;
          return `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}"><rect x="${x - 2}" y="${y - size - 2}" width="${w + 16}" height="${size + 7}" fill="transparent"/>` +
            T(x, y, str, size, 'live') + (under ? L(x, y + 2.5, x + w, y + 2.5, 'stroke-live') : '') + extra +
            (f === a ? R(x - 3, y - size - 3, w + 14, size + 9, 3, 'dashed') : '') + '</g>';
        };
        let page;
        if (s.page === 'article') {
          page = lines(14, 14, 172, 2, 10) + T(14, 44, 'See', 9) + link('inline', 34, 44, 'billing settings', 9, s.line) + T(110, 44, 'for plans', 9) +
            lines(14, 58, 172, 2, 10) + link('ext', 14, 92, 'Status page', 9, false, Pt('M70 88l6 -6m-4 0h4v4', 'stroke-live'));
        } else page = T(14, 22, 'Billing', 12, 'live') + lines(14, 38, 172, 4, 10) + link('back', 14, 92, 'Back to article', 9, s.line);
        let out = flat(page) + part(130, 84, Z, 56, 18, 4, 4, T(8, 12, 'Underline', 7.5, s.line ? 'live' : '') + (s.line ? L(8, 14, 44, 14, 'stroke-live') : ''),
          { mod: s.line ? ' live' : '', act: 'line', down: s.pressed === 'line', ring: f === 'line' });
        if (s.tab) out += flat(R(100, 12, 86, 54, 5, 'dashed')) + part(100, 12, Z + 26, 86, 54, 3, 5,
          R(4, 4, 44, 11, 2, 'stroke-live') + T(8, 12, 'Status', 7, 'live') + close(38, 6.5) + L(0, 15, 86, 15) + R(8, 22, 50, 6, 2, 'skel') + lines(8, 36, 70, 2, 7), { act: 'tab' });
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
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        let rows = s.ids.length ? '' : R(8, 8, 136, 54, 4, 'dashed') + T(54, 38, 'No people', 8);
        s.ids.forEach((id, i) => {
          const y = 4 + i * 17, [name, role] = this.people[id], open = s.open === id;
          if (i) rows += L(4, y - 2.5, 148, y - 2.5);
          rows += hit('r' + id, 4, y, 124, 13, (open ? R(0, 0, 124, 13, 2.5, 'stroke-live') : '') + (s.kb && s.focus === i ? R(-2, -2, 128, 17, 3, 'dashed') : '') +
            O(9, 6.5, 3.5, open ? 'fill-live' : 'detail') + T(18, 9.5, name, 8, open ? 'live' : '') + T(84, 9.5, role, 7));
          rows += hit('x' + id, 132, y, 16, 13, R(0, 0, 16, 13, 3) + close(5, 3.5));
        });
        const full = s.ids.length === 4;
        return part(20, 10, Z, 152, 72, 3, 4, rows) +
          part(20, 94, Z, 44, 16, full ? 2 : 5, 4, T(13, 11, 'Add', 8, full ? '' : 'live'), { mod: full ? ' ghost' : '', act: 'add', down: s.pressed === 'add' });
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
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        let rows = '';
        this.opts.forEach((name, i) => {
          const on = s.sel.includes(i), act = 'p' + i, y = 5 + i * 18;
          const top = R(6, 3, 8, 8, 1.5, on ? 'stroke-live' : 'detail') + (on ? check(7.4, 7, 0.6) : '') + T(20, 10, name + (i === this.off ? ' (away)' : ''), 8, on ? 'live' : '');
          if (i) rows += L(6, y - 2, 114, y - 2);
          rows += i === this.off ? `<g opacity="0.4" transform="translate(6 ${y})">${top}</g>`
            : hit(act, 6, y, 108, 14, (on ? R(0, 0, 108, 14, 3, 'stroke-live') : '') + (s.kb && s.focus === i ? R(-2, -2, 112, 18, 4, 'dashed') : '') + top);
        });
        return part(40, 10, Z, 120, 96, 4, 5, rows);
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
        const z = s.zoom / 100;
        let doc = R(14, 36, 172, 72, 3);
        if (s.grid) for (let g = 1; g < 8; g++) doc += L(14 + g * 21.5, 36, 14 + g * 21.5, 108, 'dashed');
        for (let i = 0; i < s.lines; i++) doc += L(26, 50 + i * 12 * z, 26 + (i % 2 ? 80 : 110) * z, 50 + i * 12 * z, s.all ? 'stroke-live' : 'detail');
        let out = flat(doc) + part(14, 10, Z, 172, 18, 4, 3);
        this.menus.forEach(([name], i) => {
          const act = 'm' + i, on = s.open === i;
          out += part(18 + i * 40, 13, Z + 4, 36, 12, 2, 2, T(7, 8.5, name, 7.5, on ? 'live' : ''),
            { mod: on ? ' live' : '', act, down: s.pressed === act, ring: s.kb && s.open < 0 && s.menu === i });
        });
        if (s.open < 0) return out;
        const x = 18 + s.open * 40;
        out += flat(R(x, 50, 72, 52, 4, 'dashed')) + part(x, 50, Z + 20, 72, 52, 3, 4);
        this.menus[s.open][1].forEach((t, j) => {
          const act = 'i' + j;
          out += part(x + 4, 54 + j * 15, Z + 23, 64, 12, 2, 2, T(6, 8.5, t, 7.5, s.kb && s.item === j ? 'live' : '') + (s.open === 2 && !j && s.grid ? check(50, 7, 0.6) : ''),
            { act, down: s.pressed === act, ring: s.kb && s.item === j });
        });
        return out;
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
      icon(k, live) {
        const c = live ? 'stroke-live' : 'detail';
        if (k === 'home') return Pt('M4 6l4 -3.5l4 3.5v4h-8Z', c);
        if (k === 'projects') return Pt('M4 3h3l1 1.5h4v5.5h-8Z', c);
        if (k === 'settings') return O(8, 6, 3.5, c) + O(8, 6, 1.2, c);
        return O(9, 6, 1.2, c);
      },
      draw(s) {
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        const rows = this.rows(s), w = s.rail ? 16 : 56, cx = s.rail ? 52 : 90;
        let items = '';
        rows.forEach((k, r) => {
          const y = k === 'collapse' ? 84 : 4 + r * 15, cur = k === s.cur || (k === 'projects' && (s.rail || !s.open) && (s.cur === 'active' || s.cur === 'archived'));
          const glyph = k === 'collapse' ? Pt(s.rail ? 'M6 2l4 4l-4 4' : 'M10 2l-4 4l4 4', 'detail') : this.icon(k, cur);
          const sub = k === 'active' || k === 'archived', label = s.rail ? '' : T(sub ? 22 : 18, 8.5, this.names[k], 7, cur ? 'live' : '');
          const caret = k === 'projects' && !s.rail ? Pt(s.open ? 'M44 4.5l3 3l3 -3' : 'M46 3l3 3l-3 3', 'detail') : '';
          if (k === 'collapse') items += L(0, 80, w + 8, 80);
          items += hit(k, 4, y, w, 12, (cur ? R(0, 0, w, 12, 2, 'stroke-live') + R(0, 2, 2, 8, 1, 'fill-live') : '') + (s.kb && s.focus === r ? R(-2, -2, w + 4, 16, 3, 'dashed') : '') +
            (sub ? O(16, 6, 1, 'detail') : glyph) + label + caret);
        });
        let out = flat(T(cx, s.rail ? 40 : 26, this.names[s.cur], 10, 'live') + lines(cx, s.rail ? 56 : 42, 176 - cx, 5, 10)) + part(12, 10, Z, w + 8, 100, 4, 4, items);
        const fk = rows[s.focus];
        if (s.rail && fk && fk !== 'collapse') {
          const y = 14 + s.focus * 15 - 1, tw = this.names[fk].length * 4.4 + 12;
          out += flat(R(40, y, tw, 14, 3, 'dashed')) + part(40, y, Z + 20, tw, 14, 2, 3, T(6, 10, this.names[fk], 7.5, 'live'));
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
          const p = part(x, 49, Z + 6, 20, 20, off ? 2 : 3, 4, Pt(d, off ? 'detail' : 'stroke-live'), { mod: off ? ' ghost' : '', act, down: s.pressed === act });
          return off ? `<g opacity="0.45">${p}</g>` : p;
        };
        let ticks = '';
        for (let i = 0; i < 12; i++) ticks += R(30 + i * 12, 94, 9, 5, 1, i < s.v ? 'fill-live' : 'detail');
        return flat(T(30, 22, 'Guests', 8) + ticks) +
          part(30, 44, Z, 140, 30, 6, 5, T(68 - (String(s.v).length - 1) * 3, 19, String(s.v), 11, 'live'), { mod: ' live', ring: s.kb }) +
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
        let res = T(14, 18, `Results ${(s.p - 1) * 10 + 1} to ${s.p * 10} of 90`, 7.5) + (s.moved ? R(10, 8, 180, 68, 4, 'dashed') : '');
        for (let i = 0; i < 4; i++) res += R(14, 28 + i * 12, 8, 8, 1.5) + L(28, 32 + i * 12, 88 + ((s.p * 37 + i * 53) % 90), 32 + i * 12);
        let out = flat(res);
        this.slots(s.p).forEach((t, i) => {
          const x = 14 + i * 19.5, cur = t === s.p, act = typeof t === 'number' ? 'p' + t : t;
          if (t === '…') { out += flat(T(x + 5, 100, '…', 8)); return; }
          const face = t === 'prev' ? Pt('M10 5l-4 4l4 4', 'detail') : t === 'next' ? Pt('M7 5l4 4l-4 4', 'detail') : T(t > 9 ? 3 : 6, 12.5, String(t), 8, cur ? 'live' : '');
          const p = part(x, 88, Z, 17, 18, cur ? 2 : 5, 4, face, { mod: cur ? ' live' : this.off(s, t) ? ' ghost' : '', act: this.off(s, t) ? '' : act, down: s.pressed === act, ring: s.kb && !s.moved && s.f === i });
          out += this.off(s, t) ? `<g opacity="0.4">${p}</g>` : p;
        });
        return out;
      },
      go(s, p) {
        s.note = p === s.p ? 'already on this page' : '';
        s.p = p; s.moved = true;
        s.f = this.slots(p).indexOf(p);
      },
      act(s, a) {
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
        let out = flat(lines(20, 14, 150, 4, 11)) +
          part(20, 86, Z, 50, 20, 6, 4, T(12, 13.5, 'Share', 9, s.open ? 'live' : ''), { mod: s.open ? ' live' : '', act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open }) +
          part(130, 86, Z, 46, 20, s.pinned ? 3 : 6, 4, T(s.pinned ? 7 : 14, 13.5, s.pinned ? 'Pinned' : 'Pin', 9, s.pinned ? 'live' : ''), { mod: s.pinned ? ' live' : '', act: 'pin', down: s.pressed === 'pin' });
        if (!s.open) return out;
        out += flat(R(20, 20, 124, 56, 5, 'dashed'));
        out += part(20, 20, Z + 24, 124, 56, 3, 5, T(10, 14, 'Share link', 8.5, 'live') + R(10, 22, 72, 13, 3) + T(14, 31, 'bible.link/q3', 7) + T(10, 47, 'Anyone with the link', 7));
        out += part(108, 42, Z + 27, 28, 13, 2, 3, T(s.copied ? 3 : 6, 9.5, s.copied ? 'Copied' : 'Copy', 7, 'live'), { mod: ' live', act: 'copy', down: s.pressed === 'copy', ring: s.kb });
        return out + part(128, 23, Z + 27, 12, 12, 2, 3, close(3, 3), { act: 'close', down: s.pressed === 'close' });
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
        const busy = s.phase === 'run' || s.phase === 'paused', fw = Math.max(14, s.v * 1.6);
        const label = { idle: 'Start', run: 'Pause', paused: 'Resume', done: 'Again', cancelled: 'Retry' }[s.phase];
        const fill = s.v ? R(0, 0, fw, 14, 7, s.phase === 'cancelled' ? 'dashed' : 'fill-live') : '';
        const cancel = part(88, 80, Z, 60, 22, busy ? 6 : 2, 5, T(14, 14.5, 'Cancel', 9), { mod: busy ? '' : ' ghost', act: 'cancel', down: s.pressed === 'cancel' });
        return flat(T(20, 24, s.phase === 'done' ? 'Uploaded 3 files' : s.phase === 'cancelled' ? 'Upload cancelled' : 'Uploading 3 files', 8, s.phase === 'done' ? 'live' : '') + T(158, 80, s.v + '%', 8, 'live')) +
          part(20, 44, Z, 160, 14, 4, 7, fill + (s.phase === 'paused' ? Pt(`M${fw - 9} 4v6M${fw - 5} 4v6`, 'detail') : '')) +
          part(20, 80, Z, 60, 22, 6, 5, (s.phase === 'done' ? check(10, 11) : '') + T(s.phase === 'done' ? 24 : 14, 14.5, label, 9, 'live'), { mod: ' live', act: 'main', down: s.pressed === 'main', ring: s.kb }) +
          (busy ? cancel : `<g opacity="0.45">${cancel}</g>`);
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
      label: 'A billing cycle choice with Monthly, Yearly and a sold out Lifetime tile. Click a tile to choose it; arrow keys move and select at once, skipping the sold out one.',
      opts: [['Monthly', '$12 per seat'], ['Yearly', '$120, 2 months free'], ['Lifetime', 'Sold out']],
      init: () => ({ v: 0, note: '' }),
      draw(s) {
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        let rows = '';
        this.opts.forEach(([name, desc], i) => {
          const on = s.v === i, y = 4 + i * 26;
          const top = O(12, 11, 5, on ? 'stroke-live' : 'detail') + (on ? O(12, 11, 2.2, 'fill-live') : '') + T(24, 10, name, 8.5, on ? 'live' : '') + T(24, 18.5, desc, 6.5);
          rows += i === 2 ? `<g opacity="0.4" transform="translate(4 ${y})">${R(0, 0, 132, 22, 3, 'dashed') + top}</g>`
            : hit('r' + i, 4, y, 132, 22, R(0, 0, 132, 22, 3, on ? 'stroke-live' : 'detail') + (s.kb && on ? R(-2, -2, 136, 26, 4, 'dashed') : '') + top);
        });
        return part(30, 10, Z, 140, 82, 3, 4, rows) + flat(T(100, 110, s.v ? '$120 billed yearly' : '$12 billed monthly', 8));
      },
      act(s, a) {
        if (a !== 'r0' && a !== 'r1') return;
        const i = +a[1];
        s.note = s.v === i ? `${this.opts[i][0].toLowerCase()} already selected · a radio can't be cleared` : '';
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
        let out = flat(T(14, 18, 'Rate this article', 8) + T(14, 92, `${this.avg(s)} average, ${s.v ? 211 : 210} ratings`, 8));
        for (let i = 0; i < 5; i++) {
          const on = i < s.v, act = 's' + (i + 1);
          out += part(14 + i * 28, 40, Z, 24, 24, on ? 5 : 3, 4, this.star(12, 12, 8, on ? 'fill-live' : 'detail'),
            { mod: on ? ' live' : '', act, down: s.pressed === act, ring: s.kb && i === Math.max(s.v, 1) - 1 });
        }
        const clear = part(158, 44, Z, 30, 16, 4, 4, T(6, 11, 'Clear', 7.5, s.v ? 'live' : ''), { mod: s.v ? '' : ' ghost', act: 'clear', down: s.pressed === 'clear' });
        return out + (s.v ? clear : `<g opacity="0.45">${clear}</g>`);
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
        const hit = (a, x, y, w, h, inner) => `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="transparent"/>${inner}</g>`;
        const hits = this.hits(s), n = hits.length, x = 28 + s.q.length * 5.2;
        let out = part(20, 10, Z, 160, 24, 5, 12,
          O(14, 12, 5, 'stroke-live') + L(17.5, 15.5, 21, 19, 'stroke-live') + T(28, 15.5, s.q || 'Search orders', 9, s.q ? 'live' : '') +
          L(x, 7, x, 18, 'stroke-live') + (s.q ? T(94, 15, `${n} ${n === 1 ? 'result' : 'results'}`, 7) : ''),
          { mod: ' live', act: 'field', down: s.pressed === 'field', ring: s.kb && s.active < 0 && n > 0 });
        if (s.q) out += part(156, 15, Z + 5, 16, 14, 2, 7, close(5, 4), { act: 'clear', down: s.pressed === 'clear' });
        if (!s.q) return out + flat(R(20, 46, 160, 40, 4, 'dashed') + T(62, 70, 'Recent: tokens', 8));
        if (!n) return out + flat(R(20, 46, 160, 50, 4, 'dashed') + T(30, 60, `No results for ${s.q}`, 8)) +
          part(30, 70, Z, 64, 14, 3, 4, T(8, 10, 'Clear search', 7.5, 'live'), { mod: ' live', act: 'clear', down: s.pressed === 'clear', ring: s.kb });
        const shown = hits.slice(0, 4);
        const rows = shown.map((w, i) => {
          const on = i === s.active, y = 3 + i * 14;
          return (i ? L(4, y - 1, 156, y - 1) : '') + hit('r' + i, 4, y, 152, 12, (on ? R(0, 0, 152, 12, 2.5, 'fill-live') : '') +
            (s.kb && on ? R(-2, -2, 156, 16, 3.5, 'dashed') : '') + T(6, 8.8, w, 8, on ? 'on-live' : ''));
        }).join('');
        return out + part(20, 46, Z, 160, shown.length * 14 + 4, 3, 4, rows);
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
        let view = '';
        if (s.v === 0) for (let i = 0; i < 5; i++) view += T(24, 58 + i * 11, String(9 + i), 7) + L(40, 55 + i * 11, 180, 55 + i * 11);
        if (s.v === 0) view += R(46, 59, 110, 17, 3, 'stroke-live');
        if (s.v === 1) for (let i = 0; i < 7; i++) view += R(24 + i * 22, 50, 18, 56, 2) + (i % 3 ? '' : R(26 + i * 22, 56 + i * 4, 14, 14, 2, 'stroke-live'));
        if (s.v === 2) for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) view += R(24 + c * 22, 50 + r * 12, 18, 9, 1.5, r === 2 && c === 3 ? 'fill-live' : 'detail');
        let out = flat(view) + part(30, 12, Z, 140, 24, 3, 6);
        const seg = i => {
          const on = i === s.v, t = this.items[i];
          return part(32 + i * 45.3, 14, Z + 3, 44, 20, on ? 4 : 1, 4, T((44 - t.length * 4.8) / 2, 13, t, 8.5, on ? 'live' : ''),
            { mod: on ? ' live' : '', act: 's' + i, down: s.pressed === 's' + i, ring: s.kb && on });
        };
        [0, 1, 2].forEach(i => { if (i !== s.v) out += seg(i); });
        return out + seg(s.v);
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
        let out = flat(T(20, 14, 'Role', 8) + (s.open ? '' : bad ? O(24, 57, 4, 'stroke-live') + T(22.6, 59.6, '!', 6.5, 'live') + T(32, 60, 'Pick a role to save', 8, 'live')
          : s.note === 'saved' ? check(20, 56) + T(34, 60, 'Saved', 8, 'live') : ''));
        out += part(20, 20, Z, 110, 22, 5, 4, T(8, 14.5, val, 8.5, s.v < 0 ? '' : 'live') + chev(94, 9),
          { mod: s.open || bad ? ' live' : '', act: 'trigger', down: s.pressed === 'trigger', ring: s.kb && !s.open });
        out += part(140, 20, Z, 40, 22, 5, 4, T(10, 14.5, 'Save', 8.5, 'live'), { mod: ' live', act: 'save', down: s.pressed === 'save' });
        if (!s.open) return out;
        out += flat(R(20, 48, 110, 62, 4, 'dashed')) + part(20, 48, Z + 22, 110, 62, 3, 4);
        this.items.forEach((t, i) => {
          const on = i === s.active;
          out += part(23, 51 + i * 14, Z + 25, 104, 12, 1, 3, T(8, 8.5, t, 8, on || i === s.v ? 'live' : '') + (i === s.v ? check(88, 6, 0.7) : ''),
            { mod: on ? ' live' : '', act: 'o' + i, down: s.pressed === 'o' + i, ring: s.kb && on });
        });
        return out;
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
          ? O(16, 20, 6, 'stroke-live') + T(14.6, 22.8, '!', 7, 'live') + T(28, 23, 'Could not load the team', 8.5, 'live') + T(28, 36, 'Check your connection', 7)
          : this.names.map(([n, role], i) => {
            const y = 6 + i * 22;
            return s.phase === 'loading'
              ? O(14, y + 9, 7, 'skel') + R(28, y + 2, 64, 6, 3, 'skel') + R(28, y + 11, 40, 5, 2.5, 'skel')
              : O(14, y + 9, 7) + T(28, y + 8, n, 8, 'live') + T(28, y + 16, role, 6.5);
          }).join('');
        const off = s.offline;
        return part(20, 10, Z, 160, 72, 3, 5, top) +
          part(20, 90, Z, 56, 18, 5, 4, T(s.phase === 'error' ? 15 : 13, 12, s.phase === 'error' ? 'Retry' : 'Reload', 8.5, 'live'),
            { mod: ' live', act: 'reload', down: s.pressed === 'reload', ring: s.kb && s.focus === 0 }) +
          part(110, 90, Z, 70, 18, off ? 3 : 5, 4, (off ? `<rect class="fill-live" width="70" height="18" rx="4"/>` : '') + T(19, 12, 'Offline', 8.5, off ? 'on-live' : ''),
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
        const X = v => 24 + v * 0.304, [a, b] = s.v;
        let out = flat(T(20, 20, 'Price', 8) + T(110, 20, `\u0024${a} to \u0024${b}`, 8, 'live'));
        out += part(20, 40, Z, 160, 8, 3, 4, R(X(a) - 20, 0, X(b) - X(a), 8, 0, 'fill-live'));
        s.v.forEach((v, i) => {
          out += part(X(v) - 7, 37, Z, 14, 14, 8, 7, '', { mod: i === s.th ? ' live' : '', act: 't' + i, down: s.pressed === 't' + i, ring: s.kb && i === s.th });
        });
        [0, 1, 2, 3, 4, 5].forEach(m => {
          const t = '\u0024' + m * 100;
          out += part(X(m * 100) - 11, 64, Z, 22, 12, 2, 3, T((22 - t.length * 4) / 2, 8.5, t, 7), { act: 'm' + m, down: s.pressed === 'm' + m });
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
        const spin = s.phase === 'spin';
        let out = flat(R(20, 10, 160, 70, 5) + (s.phase === 'done' ? lines(32, 26, 130, 5, 11) : '') + (spin ? T(58, 74, 'Loading results', 7.5) : ''));
        if (spin) out += part(84, 24, Z, 32, 32, 3, 16, `<circle class="stroke-live spin" cx="16" cy="16" r="9" stroke-dasharray="26 12"/>`);
        ['quick', 'slow'].forEach((a, i) => {
          out += part(i ? 120 : 20, 90, Z, 60, 18, 5, 4, T(i ? 19 : 16, 12, i ? 'Slow' : 'Quick', 8.5, 'live'),
            { mod: ' live', act: a, down: s.pressed === a, ring: s.kb && s.focus === i });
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
        const xs = [20, 63, 106, 149], last = s.placed ? 3 : s.max;
        let out = flat(L(30, 34, 159, 34) + L(30, 34, xs[last] + 10, 34, 'stroke-live') +
          this.steps.map((n, i) => T(xs[i] + 10 - n.length * 2.1, 62, n, 7.5, i === s.cur && !s.placed ? 'live' : '')).join('') +
          (s.note ? T(20, 92, s.note, 8, 'live') : ''));
        this.steps.forEach((n, i) => {
          const cur = i === s.cur && !s.placed, done = s.placed || (i < s.max && !cur), locked = i > s.max;
          out += part(xs[i], 24, Z, 20, 20, cur ? 6 : locked ? 2 : 4, 10, done ? check(5.5, 10) : T(7.5, 13.5, String(i + 1), 8, cur ? 'live' : ''),
            { mod: cur ? ' live' : locked ? ' ghost' : '', act: 's' + i, down: s.pressed === 's' + i, ring: s.kb && cur });
        });
        const t = s.placed ? 'Restart' : s.cur === 3 ? 'Place order' : 'Next';
        return out + part(120, 80, Z, 60, 22, 6, 4, T((60 - t.length * 4.4) / 2, 14.5, t, 8, 'live'), { mod: ' live', act: 'next', down: s.pressed === 'next' });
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
          else if (i > s.max) s.note = `Finish ${this.steps[s.max]} first`;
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
        const page = (s.on ? `<rect class="fill-live" width="160" height="46" rx="5"/>` : '') + T(12, 25, 'Aa', 12, s.on ? 'on-live' : 'live') +
          R(40, 12, 80, 5, 2.5, c) + R(40, 22, 104, 5, 2.5, c) + R(40, 32, 60, 5, 2.5, c);
        const x = s.on ? 145 : 113;
        return part(20, 10, Z, 160, 46, 3, 5, page) + flat(T(20, 92, 'Dark mode', 9, 'live')) +
          part(110, 72, Z, 64, 30, 4, 15, s.on ? `<rect class="fill-live" width="64" height="30" rx="15"/><rect class="skel" x="14" y="10" width="2" height="10"/>` : O(48, 15, 4),
            { mod: ' live', act: 'sw', down: s.pressed === 'sw', ring: s.kb }) +
          part(x, 75, Z + 4, 26, 24, 4, 12, s.saving ? `<circle class="stroke-live spin" cx="13" cy="12" r="6" stroke-dasharray="26 12"/>` : '',
            { mod: ' live', act: 'sw', down: s.pressed === 'sw' });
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
        let body = R(20, 12, 160, 64, 3) + L(66, 28, 66, 76, s.x ? 'stroke-live' : 'detail') + (s.kb ? R(16, 8, 168, 72, 5, 'dashed') : '');
        this.rows.forEach((r, i) => {
          const y = 39 + i * 16;
          body += T(24, y, r, 8, 'live') + vis.map((c, j) => right(c[i + 1], 116 + j * 58, y, 8)).join('') + (i ? L(20, y - 11, 180, y - 11) : '');
        });
        body += R(44, 93, 112, 6, 3) + R(44 + s.x * 28, 93, 56, 6, 3, 'fill-live');
        const arrow = (a, x, d, on) => part(x, 88, Z, 18, 16, 3, 3, Pt(d, on ? 'stroke-live' : 'detail'), { mod: on ? '' : ' ghost', act: a, down: s.pressed === a });
        return flat(body) +
          part(20, 12, Z, 160, 16, 3, 2, T(4, 11, 'Plan', 7.5) + L(46, 0, 46, 16) + vis.map((c, j) => right(c[0], 96 + j * 58, 11, 7.5)).join('')) +
          arrow('left', 20, 'M11 4l-4 4l4 4', s.x > 0) + arrow('right', 162, 'M7 4l4 4l-4 4', s.x < 2);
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
        const x = i => 14 + i * 58;
        const panel = [
          lines(14, 52, 150, 4, 11),
          [0, 1, 2, 3].map(i => O(17, 52 + i * 13, 2.5, i ? 'detail' : 'fill-live') + L(26, 52 + i * 13, i % 2 ? 110 : 150, 52 + i * 13)).join(''),
          [0, 1, 2].map(i => L(14, 56 + i * 16, 100, 56 + i * 16) + R(140, 51 + i * 16, 20, 10, 5, i === 1 ? 'fill-live' : 'detail')).join(''),
        ][s.sel];
        return flat(L(14, 34, 186, 34) + L(x(s.sel), 34, x(s.sel) + 52, 34, 'stroke-live wide') + panel) +
          this.tabs.map((t, i) => part(x(i), 14, Z, 52, 18, i === s.sel ? 6 : 3, 3, T(7, 12, t, 8, i === s.sel ? 'live' : ''),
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
        if (st === 'Draft') return O(7, 7, 3);
        if (st === 'Review') return O(7, 7, 3, 'stroke-live') + Pt('M7 4a3 3 0 0 1 0 6Z', 'fill-live');
        if (st === 'Done') return check(4, 7, 0.6);
        return O(7, 7, 3.5, 'stroke-live') + Pt('M7 5v2.4l1.6 1', 'stroke-live');
      },
      draw(s) {
        const rows = [['Homepage', this.states[s.st]], ['Docs', 'Done'], ['Pricing', 'Draft']];
        let out = flat(rows.map((r, i) => T(20, 23 + i * 20, r[0], 8.5, i ? '' : 'live') + L(20, 30 + i * 20, 180, 30 + i * 20)).join(''));
        rows.forEach(([, st], i) => {
          out += part(122, 13 + i * 20, Z, 54, 14, 2, 7, this.icon(st) + T(14, 10, st, 7, i ? '' : 'live'),
            { mod: i ? '' : ' live', act: 'tag' + i, down: false });
        });
        return out + part(20, 86, Z, 70, 20, 6, 4, T(12, 13, 'Set status', 8, 'live'),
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
        const n = this.count(s), rows = this.rows(s), shown = rows.slice(-5), over = n - 140;
        const d = Math.max(3, shown.length) * 9 + 8;
        const body = shown.map((len, i) => len > 0 ? L(8, 8 + i * 9, 8 + len / 30 * 136, 8 + i * 9, 'stroke-live') : '').join('');
        const end = shown[shown.length - 1], cy = 4 + (shown.length - 1) * 9;
        const caret = s.active || s.kb ? L(10 + end / 30 * 136, cy, 10 + end / 30 * 136, cy + 7, 'stroke-live') : '';
        const bar = rows.length > 5 ? R(152, 3 + (rows.length - 5) / rows.length * (d - 6), 3, (d - 6) * 5 / rows.length, 1.5, 'fill-live') : '';
        const meta = over > 0
          ? O(23, 87, 4, 'stroke-live') + L(23, 85, 23, 87.5, 'stroke-live') + T(31, 90, `${over} over limit, kept`, 8, 'live')
          : n >= 100 ? T(20, 90, `${n} / 140`, 8, 'live') : '';
        return flat(T(20, 14, 'Description', 8) + meta) +
          part(20, 20, Z, 160, d, 3, 4, body + caret + bar, { mod: s.active || s.kb ? ' live' : '', act: 'field', ring: s.kb }) +
          part(140, 86, Z, 40, 16, 4, 3, T(9, 11, 'Clear', 7.5), { act: 'clear', down: s.pressed === 'clear' });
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
        let out = flat(Array.from({ length: rest }, (_, i) => R(20, 12 + i * 11, 8, 8, 2) + L(36, 16 + i * 11, i % 2 ? 140 : 176, 16 + i * 11)).join('') + (rest ? '' : T(20, 30, 'Inbox empty', 8)));
        out += part(20, 82, Z, 58, 20, 6, 4, T(10, 13, 'Archive', 8, rest ? 'live' : ''), { act: 'archive', down: s.pressed === 'archive', ring: s.kb && !s.paused });
        if (!s.left) return out;
        out += flat(R(86, 74, 100, 32, 4, 'dashed'));
        out += part(86, 74, Z + 20, 100, 32, 4, 4, (s.paused ? R(6, 6, 2.5, 8, 1, 'fill-live') + R(10.5, 6, 2.5, 8, 1, 'fill-live') : check(6, 11, 0.8)) + T(18, 13, `${s.batch} archived`, 8, 'live') +
          R(6, 23, 60, 3, 1.5) + R(6, 23, s.left * 6, 3, 1.5, 'fill-live'),
          { mod: s.paused ? ' live' : '', act: 'toast', ring: s.paused });
        out += part(156, 89, Z + 24, 26, 12, 2, 3, T(4, 8.5, 'Undo', 7, 'live'), { act: 'undo', down: s.pressed === 'undo' });
        out += part(172, 78, Z + 24, 10, 10, 2, 2, close(2, 2), { act: 'close' });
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
        else if (a === 'close') { s.left = 0; s.note = 'toast closed'; }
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
        let out = flat(`<g font-weight="${b ? 700 : 400}" font-style="${i ? 'italic' : 'normal'}">${T(36, 80, 'Quarterly plan', 12, b || i ? 'live' : '')}</g>` + lines(36, 94, 130, 2, 8));
        this.keys.forEach(([name, g, wt, st], k) => {
          const on = s.on[k];
          out += part(60 + k * 46, 18, Z, 34, 30, on ? 2 : 7, 5,
            (on ? `<rect class="fill-live" width="34" height="30" rx="5"/>` : cap(34, 30, 5)) +
            `<g font-weight="${wt}" font-style="${st}">${T(13, 20, g, 12, on ? 'on-live' : 'live')}</g>`,
            { mod: ' live', act: name, down: s.pressed === name, ring: s.kb && s.focus === k });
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
        const m = s.on, glyph = ['B', 'I', 'U'];
        let out = flat(`<g font-weight="${m.Bold ? 700 : 400}" font-style="${m.Italic ? 'italic' : 'normal'}">${T(24, 76, 'Release notes', 11, 'live')}</g>` +
          (m.Underline ? L(24, 79, 104, 79, 'stroke-live') : '') + (m.Strike ? L(24, 72, 104, 72, 'stroke-live') : '') +
          (m.Code ? R(19, 64, 90, 17, 3, 'stroke-live') : '') + lines(24, 94, 140, 2, 8));
        out += part(20, 14, Z, 160, 28, 3, 5, L(118, 6, 118, 22));
        glyph.forEach((g, i) => {
          const on = m[this.items[i]], a = this.items[i];
          out += part(26 + i * 20, 18, Z + 3, 18, 20, on ? 1 : 3, 3,
            (on ? `<rect class="fill-live" width="18" height="20" rx="3"/>` : '') + T(6, 13.5, g, 9, on ? 'on-live' : 'live'),
            { act: a, down: s.pressed === a, ring: s.kb && !s.menu && s.focus === i });
        });
        out += part(148, 18, Z + 3, 26, 20, 3, 3, O(7, 10, 1.3, 'fill-live') + O(13, 10, 1.3, 'fill-live') + O(19, 10, 1.3, 'fill-live'),
          { mod: s.menu ? ' live' : '', act: 'More', down: s.pressed === 'More', ring: s.kb && !s.menu && s.focus === 3 });
        if (!s.menu) return out;
        out += flat(R(126, 46, 60, 32, 4, 'dashed'));
        out += part(126, 46, Z + 24, 60, 32, 3, 4);
        this.extra.forEach((t, i) => {
          out += part(129, 49 + i * 13, Z + 27, 54, 12, 1, 2, T(6, 8.5, t, 7.5, m[t] ? 'live' : '') + (m[t] ? check(40, 6, 0.6) : ''),
            { act: t, down: s.pressed === t, ring: s.kb && s.mi === i });
        });
        return out;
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
        const icons = [R(9, 7, 10, 12, 2) + R(13, 10, 10, 12, 2), Pt('M16 20v-12m-4 4l4 -4l4 4M10 16v5h12v-5'), Pt('M10 10h12M14 10v-2h4v2M11 10l1 11h8l1 -11')];
        const spot = i => { const w = this.tips[i].length * 4.6 + 14; return [56 + i * 44 - w / 2, w]; };
        let out = s.wait >= 0 ? flat(R(spot(s.wait)[0], 30, spot(s.wait)[1], 16, 3, 'dashed')) : '';
        icons.forEach((ic, i) => {
          const a = 'b' + i;
          out += part(40 + i * 44, 62, Z, 32, 28, 8, 5, cap(32, 28, 5) + ic,
            { mod: s.open === i || s.wait === i ? ' live' : '', act: a, down: s.pressed === a, ring: s.kb && s.focus === i });
        });
        if (s.open < 0) return out;
        const t = this.tips[s.open], [x, w] = spot(s.open);
        out += flat(R(x, 30, w, 16, 3, 'dashed'));
        out += part(x, 30, Z + 22, w, 16, 2, 3, `<rect class="fill-live" width="${w}" height="16" rx="3"/>` +
          Pt(`M${w / 2 - 4} 16l4 5l4 -5Z`, 'fill-live') + T(7, 11, t, 8, 'on-live'));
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
        const v = this.vis(s);
        let rows = '';
        v.forEach((i, r) => {
          const [name, lvl, p] = this.nodes[i], x = 4 + (lvl - 1) * 14, y = 4 + r * 13, on = s.sel === i, f = this.folder(i), a = 'n' + i;
          const glyph = f ? (s.open[i] ? Pt('M3 5l3 3l3 -3') : Pt('M4 3.5l3 3l-3 3')) + R(13, 3.5, 9, 6, 1) : R(14, 2.5, 7, 8, 1);
          if (p >= 0) rows += L(x - 8, y, x - 8, y + 12);
          rows += `<g class="hit${s.pressed === a ? ' down' : ''}" data-act="${a}" transform="translate(${x} ${y})"><rect width="${160 - x}" height="12" fill="transparent"/>` +
            (on ? R(0, 0, 160 - x, 12, 2, 'stroke-live') : '') + (on && s.kb ? R(-2, -2, 164 - x, 16, 3, 'dashed') : '') +
            glyph + T(27, 9, name, 7.5, on ? 'live' : '') + '</g>';
        });
        return part(20, 10, Z, 168, 98, 3, 4, rows);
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
        const hid = (x, y, w, t) => s.reader ? R(x, y, w, 12, 2, 'dashed') + T(x + 5, y + 8.5, t, 7) : R(x, y + 6, 1, 1, 0, 'stroke-live');
        let out = flat(T(20, 44, 'Revenue', 8.5) + T(20, 60, '1,240', 12, 'live') + hid(62, 50, 64, 'in thousands') +
          hid(54, 85, 62, 'Delete draft') + (s.focus === 0 ? '' : hid(20, 12, 76, 'Skip to content')));
        if (s.focus === 0) out += part(20, 12, Z, 84, 16, 4, 3, T(8, 11, 'Skip to content', 7.5, 'live'), { mod: ' live', act: 'skip', down: s.pressed === 'skip', ring: true });
        out += part(20, 80, Z, 26, 22, 6, 4, Pt('M7 9h12M11 9v-2h4v2M8 9l1 9h8l1 -9', s.focus === 1 ? 'stroke-live' : 'detail'),
          { mod: s.focus === 1 ? ' live' : '', act: 'del', down: s.pressed === 'del', ring: s.kb && s.focus === 1 });
        out += part(134, 80, Z, 46, 22, s.reader ? 2 : 6, 4, T(10, 14, 'Reader', 8, 'live'), { mod: s.reader ? ' live' : '', act: 'reader', down: s.pressed === 'reader' });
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
