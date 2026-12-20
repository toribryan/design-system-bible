// The pile on the phone start page: pieces of a design system that fall in behind the title and
// land at the bottom of the first screen. Swipe to shove them about; tap one to read about it.
// Only phones load this file and matter.min.js (Matter.js 0.20.0, MIT), after the page is up.
window.dropPile = (host, { still, ready }) => {
  const { Bodies, Body, Composite, Constraint, Engine, Query, Sleeping } = window.Matter;
  const H = 38, STEP = 1000 / 60, MAX = 24;
  const icon = d => `<svg viewBox="0 0 16 16"><path d="${d}"/></svg>`;
  const check = icon('M3.5 8.5l3 3 6-7'), x = icon('M4.5 4.5l7 7M11.5 4.5l-7 7'), down = icon('M4 6.5l4 4 4-4');

  // Most telling first: a narrow or short screen gets fewer.
  const PIECES = [
    ['button', 'ink', 'Button'],
    ['switch', 'p-switch', '<i></i>'],
    ['foundations', 'soft', 'Tokens'],
    ['checkbox', '', `<b class="p-box">${check}</b>Checkbox`],
    ['governance', 'ink', 'Governance'],
    ['slider', 'pill p-slider', '<i></i>'],
    ['avatar', 'p-round mid', 'TB'],
    ['tabs', 'p-tabs', '<b>Design</b><span>Code</span>'],
    ['select', '', `Select${down}`],
    ['slots', 'soft', 'Slots'],
    ['tag', 'soft pill', `Tag${x}`],
    ['radio-group', '', '<b class="p-radio"></b>Radio'],
    ['number-input', '', `${icon('M4 8h8')}3${icon('M4 8h8M8 4v8')}`],
    ['playbooks', 'dash', 'Deprecated'],
    ['tooltip', 'ink', 'Tooltip'],
    ['badge', 'p-round ink', '3'],
    ['command-palette', '', 'Search<kbd>⌘K</kbd>'],
    ['toast', 'ink pill', `${check}Saved`],
    ['agentic', 'soft', 'llms.txt'],
    ['dialog', '', 'Dialog'],
    ['testing', 'soft pill', 'AA 4.5:1'],
    ['pagination', '', `${icon('M10 4L6 8l4 4')}1 2 3${icon('M6 4l4 4-4 4')}`],
    ['decisions', 'mid', 'Not yet'],
    ['kbd', 'soft', 'Esc'],
  ];
  const PARTS = new Set(['foundations', 'governance', 'slots', 'playbooks', 'agentic', 'testing', 'decisions']);

  const layer = document.createElement('div');
  layer.className = 'pile';
  // The same topics are in Contents and search, so this stays out of the way of screen readers and Tab.
  layer.setAttribute('aria-hidden', 'true');
  host.prepend(layer);

  let W = 0, engine, items = [], hold = null, frame = 0, last = 0, debt = 0, seen = true, started = false;

  function build() {
    cancelAnimationFrame(frame); frame = 0; hold = null;
    layer.textContent = '';
    W = layer.clientWidth;
    const height = layer.clientHeight;
    const text = host.querySelector('.home-intro');
    const room = height - (text.offsetTop + text.offsetHeight);
    engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
    engine.gravity.y = 1.15;
    const wall = (cx, cy, w, h) => Bodies.rectangle(cx, cy, w, h, { isStatic: true, friction: 0.6 });
    Composite.add(engine.world, [wall(W / 2, height + 60, W * 3, 120), wall(-60, 0, 120, height * 8), wall(W + 60, 0, 120, height * 8)]);

    // Enough to fill about two thirds of the space under the search box.
    items = [];
    let area = 0;
    for (const [topic, look, html] of PIECES) {
      if (area > W * Math.min(room, 300) * 0.6) break;
      const el = document.createElement('a');
      el.className = `piece ${look}`;
      el.href = '#' + (PARTS.has(topic) ? topic : `component-a-z.${topic}`);
      el.tabIndex = -1;
      el.draggable = false;
      el.innerHTML = html;
      layer.append(el);
      const w = el.offsetWidth;
      area += w * H;
      const body = Bodies.rectangle(0, 0, w, H, {
        chamfer: { radius: look.includes('round') ? H / 2 - 0.5 : look.includes('pill') || look.includes('switch') ? 16 : 8 },
        friction: 0.35, frictionAir: 0.012, restitution: 0.18, density: 0.0016, sleepThreshold: 50,
      });
      items.push({ el, body, w });
    }
    items.forEach(({ body, w }, n) => {
      // A spread-out queue above the screen, so they land one after another.
      const span = W - w - 24;
      Body.setPosition(body, { x: 12 + w / 2 + span * ((n * 0.618 + 0.15) % 1), y: -40 - n * 46 });
      Body.setAngle(body, (((n * 0.37) % 1) - 0.5) * 1.4);
      Composite.add(engine.world, body);
    });
    draw();
  }

  function draw() {
    for (const { el, body, w } of items)
      el.style.transform = `translate3d(${(body.position.x - w / 2).toFixed(2)}px, ${(body.position.y - H / 2).toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad)`;
  }

  function step() {
    Engine.update(engine, STEP);
    for (const { body, w } of items) {
      const { x: vx, y: vy } = body.velocity, speed = Math.hypot(vx, vy);
      if (speed > MAX) Body.setVelocity(body, { x: vx * MAX / speed, y: vy * MAX / speed });
      // A hard swipe can squeeze one through a wall: send it back in from the top.
      if (body.position.y > layer.clientHeight + 80 || body.position.x < -60 || body.position.x > W + 60) {
        Body.setPosition(body, { x: W / 2, y: -60 });
        Body.setVelocity(body, { x: 0, y: 0 });
      }
    }
  }

  function tick(now) {
    frame = 0;
    if (!layer.isConnected) return stop();
    debt = Math.min(debt + (last ? now - last : STEP), STEP * 3);
    last = now;
    while (debt >= STEP) { step(); debt -= STEP; }
    draw();
    // Once everything is asleep there is nothing to draw until the next touch.
    if (seen && (hold || items.some(({ body }) => !body.isSleeping))) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (still || !started || frame || !seen) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  }
  const rouse = () => { for (const { body } of items) Sleeping.set(body, false); wake(); };

  function start() {
    build();
    started = true;
    if (still) { for (let n = 0; n < 600; n++) step(); draw(); }
    else wake();
    layer.classList.add('on');
  }

  /* Touch: a sideways swipe drags a piece through the others; up and down still scrolls the page. */
  const at = e => { const box = layer.getBoundingClientRect(); return { x: e.clientX - box.left, y: e.clientY - box.top }; };
  let from = null, moved = false;
  layer.addEventListener('pointerdown', e => {
    if (!e.isPrimary) return;
    from = at(e); moved = false;
    if (still) return;
    const body = Query.point(items.map(i => i.body), from)[0];
    if (!body) return;
    const dx = from.x - body.position.x, dy = from.y - body.position.y;
    hold = Constraint.create({ pointA: from, bodyB: body, pointB: { x: dx, y: dy }, length: 0, stiffness: 0.12, damping: 0.1 });
    Composite.add(engine.world, hold);
    layer.setPointerCapture?.(e.pointerId);
    rouse();
  });
  layer.addEventListener('pointermove', e => {
    if (!from) return;
    const p = at(e);
    if (Math.hypot(p.x - from.x, p.y - from.y) > 8) moved = true;
    if (hold) { hold.pointA = p; wake(); }
  });
  const release = () => {
    from = null;
    if (hold) { Composite.remove(engine.world, hold); hold = null; wake(); }
  };
  layer.addEventListener('pointerup', e => {
    const tapped = from && !moved && document.elementsFromPoint(e.clientX, e.clientY).find(el => el.classList?.contains('piece'));
    release();
    // The capture above sends the click to the layer, so follow the link here.
    if (tapped) location.hash = tapped.getAttribute('href');
  });
  layer.addEventListener('pointercancel', release);
  layer.addEventListener('click', e => e.preventDefault());
  layer.addEventListener('dragstart', e => e.preventDefault());

  /* Scrolling jostles the pile a little. */
  let scrolled = scrollY;
  const onScroll = () => {
    const by = scrollY - scrolled;
    scrolled = scrollY;
    if (still || !started || !seen || Math.abs(by) < 6) return;
    for (const { body } of items) {
      if (body.position.y < 0) continue;
      Sleeping.set(body, false);
      Body.setVelocity(body, { x: body.velocity.x, y: body.velocity.y - Math.min(Math.abs(by) * 0.05, 2.2) });
    }
    wake();
  };
  addEventListener('scroll', onScroll, { passive: true });

  const view = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); });
  view.observe(layer);
  // Only a new width re-lays the pile; browser bars coming and going don't.
  const onResize = () => { if (started && layer.isConnected && layer.clientWidth !== W) start(); };
  addEventListener('resize', onResize);
  function stop() {
    cancelAnimationFrame(frame);
    view.disconnect();
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
  }
  window.stopPile?.();
  window.stopPile = stop;

  ready.then(() => { if (layer.isConnected) start(); });
};
