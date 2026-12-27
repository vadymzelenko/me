/* Праздничные темы. Тема выбирается по дате на устройстве посетителя.
   Посмотреть любую: ?holiday=halloween (список id ниже).
   Новый праздник = новый объект в THEMES + цвета html[data-holiday="id"] в site.css. */
(() => {
  // ---------- даты ----------
  const DAY = 864e5;
  const params = new URLSearchParams(location.search);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const year = today.getFullYear();
  const md = (today.getMonth() + 1) * 100 + today.getDate(); // 27 декабря = 1227
  const between = (from, to) => from <= to ? md >= from && md <= to : md >= from || md <= to;

  function easter(y) { // западная Пасха, григорианский алгоритм
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      g = Math.floor((8 * b + 13) / 25), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7,
      m = Math.floor((a + 11 * h + 19 * l) / 433), n = h + l - 7 * m;
    const month = Math.floor((n + 90) / 25);
    return new Date(y, month - 1, (n + 33 * month + 19) % 32);
  }
  const nearEaster = () => {
    const diff = Math.round((today - easter(year)) / DAY);
    return diff >= -7 && diff <= 1;
  };
  // День программиста: 256-й день года
  const isProgrammersDay = () => Math.round((today - new Date(year, 0, 0)) / DAY) === 256;

  function newYearText() {
    if (today.getMonth() !== 11) return `Happy New Year ${year}!`;
    const days = Math.round((new Date(year + 1, 0, 1) - today) / DAY);
    return `${days} ${days === 1 ? 'day' : 'days'} until ${year + 1}`;
  }

  // ---------- рисунки (viewBox 200x240, земля на y=232) ----------
  const bulb = (x, y, i) => `<circle class="bulb b${i % 4}" cx="${x}" cy="${y}" r="5"/>`;
  const shadow = '<ellipse cx="100" cy="232" rx="72" ry="8" fill="#000" opacity=".22"/>';
  const ART = {
    tree: `${shadow}<path d="M90 196h20v34H90z" fill="#5a3825"/><path d="M100 196h10v34h-10z" fill="#412617"/>
      <path d="M100 112c18 32 42 58 68 78-22 14-112 14-136 0 26-20 50-46 68-78z" fill="#176b4d"/><path d="M100 112c18 32 42 58 68 78-14 9-44 12-68 11z" fill="#0f4f3a"/>
      <path d="M100 70c15 28 34 50 56 66-20 12-92 12-112 0 22-16 41-38 56-66z" fill="#1d8059"/><path d="M100 70c15 28 34 50 56 66-12 8-36 10-56 9z" fill="#146046"/>
      <path d="M100 28c11 24 26 42 44 56-18 10-70 10-88 0 18-14 33-32 44-56z" fill="#26976a"/><path d="M100 28c11 24 26 42 44 56-10 6-28 8-44 7z" fill="#1a7252"/>
      <path d="M56 84c5-1 9-6 12-9 3 6 9 7 13 3 3 6 12 6 16 0-6 14-27 15-41 6zM44 136c6-1 11-7 14-10 4 7 11 8 15 3 4 7 14 7 19 0-6 17-31 17-48 7zM32 190c7-2 13-8 17-12 4 8 12 9 17 4 4 8 16 8 22 0-7 19-37 19-56 8z" fill="#eaf6ff"/><path d="M56 84c5-1 9-6 12-9 3 6 9 7 13 3 3 6 12 6 16 0-6 14-27 15-41 6zM44 136c6-1 11-7 14-10 4 7 11 8 15 3 4 7 14 7 19 0-6 17-31 17-48 7zM32 190c7-2 13-8 17-12 4 8 12 9 17 4 4 8 16 8 22 0-7 19-37 19-56 8z" fill="#bfd9ea" transform="matrix(-1 0 0 1 200 0)"/>
      ${[[88, 62], [112, 76], [82, 104], [118, 112], [138, 128], [70, 124], [92, 158], [128, 164], [62, 172], [150, 182], [106, 184]].map((p, i) => bulb(...p, i)).join('')}
      <path class="star" d="M100 6l6 14 15 1-11 10 3 15-13-8-13 8 3-15L79 21l15-1z" fill="#ffd34e"/>
      <path d="M140 204h36v28h-36z" fill="#e5484d"/><path d="M158 204h18v28h-18z" fill="#bd2f38"/><path d="M154 204h8v28h-8z" fill="#ffe9c2"/><path d="M158 204c-16-2-16-16-4-13 4 2 4 8 4 13zm0 0c16-2 16-16 4-13-4 2-4 8-4 13z" fill="none" stroke="#ffe9c2" stroke-width="4"/>`,
    snowman: `${shadow}<path d="M52 136L14 104m12 10l-2-16M148 136l38-34m-12 10l4-16" stroke="#6b4530" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="186" r="48" fill="#f2f9ff"/><path d="M118 141a48 48 0 0 1-40 87 48 48 0 0 0 40-87z" fill="#c3dcef"/>
      <circle cx="100" cy="116" r="35" fill="#f2f9ff"/><path d="M113 84a35 35 0 0 1-26 64 35 35 0 0 0 26-64z" fill="#c3dcef"/>
      <circle cx="100" cy="66" r="26" fill="#f7fcff"/><circle cx="91" cy="60" r="3.5" fill="#16202c"/><circle cx="109" cy="60" r="3.5" fill="#16202c"/>
      <path d="M100 66l-32 8 32 3z" fill="#ff8a3c"/><path d="M76 86c16 10 34 10 48 0l3 11c-18 12-38 12-54 0z" fill="#e5484d"/><path d="M112 96l14-3 6 36-14 3z" fill="#bd2f38"/>
      <path d="M72 42h56v7H72zM82 12h36v32H82z" fill="#4a6484"/><path d="M82 34h36v8H82z" fill="#e5484d"/><circle cx="100" cy="112" r="4" fill="#16202c"/><circle cx="100" cy="128" r="4" fill="#16202c"/>`,
    balloons: `<path d="M66 128c4 40 30 60 34 104M136 104c-4 60-30 80-36 128" fill="none" stroke="#ffd9e2" stroke-width="2"/>${shadow}
      <path d="M66 128C20 98 14 74 26 58c12-15 32-11 40 6 8-17 28-21 40-6 12 16 6 40-40 70z" fill="#ff5c7f"/><path d="M66 128c46-30 52-54 40-70-4-5-9-8-14-9 10 24 0 52-26 79z" fill="#d93a62"/>
      <path d="M136 104c-40-26-46-48-35-62 11-13 29-10 35 5 7-15 24-18 35-5 11 14 5 36-35 62z" fill="#ffb3c4"/><path d="M136 104c40-26 46-48 35-62-3-4-8-7-12-8 8 22-1 46-23 70z" fill="#f48aa4"/>`,
    tulips: `${shadow}${[[60, 96, '#ff6f91', '#d94a70'], [104, 62, '#ffc24b', '#e09a22'], [146, 104, '#c58bff', '#9b60dc']].map(([x, y, a, b]) => `<path d="M${x} ${y + 40}C${x} ${y + 90} 100 190 100 230" fill="none" stroke="#3f9b52" stroke-width="6"/>
      <path d="M${x - 24} ${y}c4 6 8 9 12 10 2-9 7-17 12-22 5 5 10 13 12 22 4-1 8-4 12-10 6 26-4 44-24 44s-30-18-24-44z" fill="${a}"/><path d="M${x} ${y - 12}c5 5 10 13 12 22 4-1 8-4 12-10 6 26-4 44-24 44 10-16 10-36 0-56z" fill="${b}"/>`).join('')}
      <path d="M98 230c-34-4-56-30-60-66 30 8 54 30 60 66zM102 230c30-4 50-24 58-56-30 6-52 24-58 56z" fill="#57b768"/>`,
    duck: `${shadow}<path d="M30 160c30 10 60 4 74-10h60c12 46-16 80-62 80s-76-28-72-70z" fill="#ffd23f"/><path d="M160 150h4c12 46-16 80-62 80-20 0-38-6-52-16 60 8 104-14 110-64z" fill="#e9ab1f"/>
      <circle cx="128" cy="104" r="46" fill="#ffd23f"/><path d="M148 63a46 46 0 0 1-40 82c36-8 56-44 40-82z" fill="#e9ab1f"/><path d="M164 100c14-6 26-4 32 2-4 14-20 20-34 14z" fill="#ff7a3c"/><circle cx="140" cy="92" r="7" fill="#1b1b1b"/><circle cx="142" cy="89" r="2.5" fill="#fff"/><path d="M66 176c16-10 40-8 50 4-10 18-40 20-50-4z" fill="#f3bb2b"/>`,
    eggs: `${shadow}<path d="M64 128c24 0 38 40 38 64 0 26-18 40-38 40s-38-14-38-40c0-24 14-64 38-64z" fill="#ff8fab"/><path d="M27 184l12-10 13 10 12-10 13 10 12-10 13 12v12l-13-10-12 10-13-10-12 10-13-10-12 8z" fill="#fff3d6"/>
      <path d="M142 118c26 0 42 44 42 70 0 28-20 44-42 44s-42-16-42-44c0-26 16-70 42-70z" fill="#64b5f6"/><path d="M104 166h76l3 14h-82z" fill="#ffd34e"/><g fill="#fff3d6"><circle cx="122" cy="200" r="6"/><circle cx="142" cy="206" r="6"/><circle cx="162" cy="200" r="6"/><circle cx="142" cy="146" r="6"/></g>
      <path d="M10 232c4-14 6-20 8-26 4 10 6 16 8 26zm80 0c4-18 6-26 10-34 4 12 6 22 8 34zm86 0c4-14 6-20 8-26 4 10 6 16 8 26z" fill="#57b768"/>`,
    sunflower: `${shadow}<path d="M100 120c-4 40 4 70 0 112" fill="none" stroke="#3f8f48" stroke-width="8"/><path d="M100 196c-34 4-56-10-66-34 34-4 58 8 66 34zM100 214c28 2 48-10 58-32-30-2-52 8-58 32z" fill="#55a85a"/>
      <g fill="#ffc02e">${Array.from({ length: 14 }, (_, i) => `<path d="M100 76c-10-20-10-42 0-62 10 20 10 42 0 62z" transform="rotate(${i * 360 / 14} 100 76)"/>`).join('')}</g><circle cx="100" cy="76" r="28" fill="#5c3518"/><circle cx="96" cy="72" r="18" fill="#7a4a24"/>`,
    mushrooms: `${shadow}<path d="M78 134h40c-4 36 0 66 8 96H70c8-30 12-60 8-96z" fill="#f6e6cc"/><path d="M100 134h18c-4 36 0 66 8 96h-24c6-32 6-64-2-96z" fill="#dcc29d"/><path d="M24 138c4-50 38-80 76-80s70 30 74 80c-40 12-110 12-150 0z" fill="#d8452f"/><path d="M118 60c32 8 53 36 56 78-20 6-46 9-72 9 30-22 36-56 16-87z" fill="#ae2f20"/><g fill="#fff1dc"><ellipse cx="66" cy="106" rx="13" ry="10"/><ellipse cx="104" cy="84" rx="12" ry="9"/><ellipse cx="138" cy="114" rx="12" ry="10"/><ellipse cx="98" cy="124" rx="8" ry="6"/></g>
      <path d="M152 192h18c-2 14 0 26 4 38h-26c4-12 6-24 4-38z" fill="#f6e6cc"/><path d="M132 194c4-20 16-30 30-30s26 10 28 30c-16 6-42 6-58 0z" fill="#e8872e"/>`,
    pumpkin: `<ellipse cx="100" cy="232" rx="88" ry="8" fill="#000" opacity=".3"/><path d="M96 112c-2-20 4-34 20-42l8 10c-10 6-12 16-10 32z" fill="#4c7a35"/>
      <ellipse cx="50" cy="168" rx="38" ry="54" fill="#d96a14"/><ellipse cx="150" cy="168" rx="38" ry="54" fill="#b9540c"/><ellipse cx="74" cy="168" rx="38" ry="60" fill="#ee7d1c"/><ellipse cx="126" cy="168" rx="38" ry="60" fill="#d96a14"/><ellipse cx="100" cy="168" rx="34" ry="62" fill="#fb8f2a"/>
      <g class="glow" fill="#ffe27a"><path d="M52 154l18-26 16 26zM114 154l16-26 18 26zM92 176l8-14 8 14z"/><path d="M44 184c14 8 22 8 28 6l4 12 12-9 12 11 12-11 12 9 4-12c8 2 16 0 28-6-10 28-32 38-56 38s-46-10-56-38z"/></g>`,
    terminal: `${shadow}<path d="M84 196h32v26H84z" fill="#59636f"/><path d="M60 220h80v10H60z" fill="#8a95a3"/><rect x="14" y="70" width="172" height="130" rx="12" fill="#a9b4c2"/><rect x="26" y="82" width="148" height="104" rx="6" fill="#07140d"/>
      <g fill="none" stroke="#3ddc84" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M42 102l12 10-12 10M42 142h60M42 160h36"/><path class="star" d="M66 122h16"/></g>`
  };

  // ---------- темы: первая подходящая по дате выигрывает ----------
  const THEMES = [
    { id: 'newyear', name: 'New Year', on: () => between(1201, 114), art: 'tree', fall: 'snow', garland: true, hat: true, text: newYearText, clicks: ['Lights: on.', 'Ho ho ho. git push --force is on the naughty list.', 'The present is a semicolon. You are welcome;'] },
    { id: 'valentine', name: "Valentine's Day", on: () => between(210, 215), art: 'balloons', fall: 'hearts', text: () => "Happy Valentine's Day", clicks: ['You and clean code: a perfect match.', 'Love is: no merge conflicts.'] },
    { id: 'womensday', name: "Women's Day", on: () => between(306, 309), art: 'tulips', fall: 'petals', text: () => "Happy International Women's Day", clicks: ['Fresh tulips, zero dependencies.'] },
    { id: 'aprilfools', name: "April Fools' Day", on: () => between(401, 401), art: 'duck', fall: 'ducks', text: () => 'Do not click the duck', prank: true, clicks: ['I asked you not to.', 'The duck approves this refactoring.', 'Quack.'] },
    { id: 'easter', name: 'Easter', on: nearEaster, art: 'eggs', fall: 'petals', text: () => 'Happy Easter', clicks: ['You found an easter egg. Literally.'] },
    { id: 'programmer', name: "Programmer's Day", on: isProgrammersDay, art: 'terminal', fall: 'bits', text: () => 'Day 256: happy Programmer\'s Day', clicks: ['sudo make me a sandwich', 'It works on my machine.', 'There are 10 types of people.'] },
    { id: 'halloween', name: 'Halloween', on: () => between(1024, 1102), art: 'pumpkin', fall: 'bats', text: () => 'Happy Halloween', clicks: ['Boo! Undefined is not a function.', 'The scariest thing here: legacy code.'] },
    // между праздниками — просто время года
    { id: 'winter', name: 'Winter', on: () => between(1201, 229), art: 'snowman', fall: 'snow', text: () => 'Winter mode is on', clicks: ['Brrr. Cache is cold.'] },
    { id: 'spring', name: 'Spring', on: () => between(301, 531), art: 'tulips', fall: 'petals', text: () => 'Spring mode is on', clicks: ['Spring cleaning: node_modules removed.'] },
    { id: 'summer', name: 'Summer', on: () => between(601, 831), art: 'sunflower', fall: 'fireflies', text: () => 'Summer mode is on', clicks: ['Touching grass: done.'] },
    { id: 'autumn', name: 'Autumn', on: () => true, art: 'mushrooms', fall: 'leaves', text: () => 'Autumn mode is on', clicks: ['Leaves fall, uptime does not.'] }
  ];
  const theme = THEMES.find(t => t.id === params.get('holiday')) || THEMES.find(t => t.on());
  const root = document.documentElement;
  root.dataset.holiday = theme.id;

  // ---------- частицы ----------
  const COLORS = {
    snow: ['#ffffff', '#dcefff'], hearts: ['#ff5c7f', '#ffb3c4', '#ff8fab'], petals: ['#ffc4d6', '#ff9dbb', '#fff0f5'],
    leaves: ['#e8872e', '#d8452f', '#f2b84b'], bats: ['#0b0610', '#2a1638'], bits: ['#3ddc84'], fireflies: ['#ffe27a'], ducks: ['#ffd23f']
  };
  const DRAW = {
    snow(c, p) { c.beginPath(); c.arc(0, 0, p.r * .32, 0, 7); c.fill(); },
    fireflies(c, p) { c.globalAlpha *= .35 + .65 * Math.abs(Math.sin(p.t * 1.5)); c.beginPath(); c.arc(0, 0, p.r * .28, 0, 7); c.fill(); c.globalAlpha *= .2; c.beginPath(); c.arc(0, 0, p.r, 0, 7); c.fill(); },
    petals(c, p) { c.beginPath(); c.ellipse(0, 0, p.r, p.r * .5, 0, 0, 7); c.fill(); },
    leaves(c, p) { const r = p.r * 1.3; c.beginPath(); c.moveTo(-r, 0); c.quadraticCurveTo(0, -r, r, 0); c.quadraticCurveTo(0, r, -r, 0); c.fill(); },
    hearts(c, p) { const r = p.r; c.beginPath(); c.moveTo(0, r); c.bezierCurveTo(-r * 2, -r * .3, -r * .8, -r * 1.4, 0, -r * .4); c.bezierCurveTo(r * .8, -r * 1.4, r * 2, -r * .3, 0, r); c.fill(); },
    bats(c, p) { const r = p.r * 1.8, f = Math.sin(p.t * 9) * r * .4; c.beginPath(); c.moveTo(0, r * .4); c.quadraticCurveTo(-r * .5, 0, -r, -f); c.quadraticCurveTo(-r * .5, -r * .5, -r * .18, -r * .2); c.lineTo(0, -r * .4); c.lineTo(r * .18, -r * .2); c.quadraticCurveTo(r * .5, -r * .5, r, -f); c.quadraticCurveTo(r * .5, 0, 0, r * .4); c.fill(); },
    bits(c, p) { c.font = `${p.r * 2}px "Geist Mono", monospace`; c.fillText(p.bit, 0, 0); },
    ducks(c, p) { const r = p.r; c.beginPath(); c.ellipse(0, r * .4, r * 1.2, r * .75, 0, 0, 7); c.arc(r * .6, -r * .5, r * .6, 0, 7); c.fill(); c.fillStyle = '#ff7a3c'; c.fillRect(r * 1.1, -r * .55, r * .55, r * .3); c.fillStyle = '#111'; c.fillRect(r * .75, -r * .75, r * .2, r * .2); }
  };
  const UPRIGHT = ['bits', 'bats', 'ducks', 'fireflies', 'hearts'];
  const rnd = (a, b) => a + Math.random() * (b - a);

  function particles(canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, list = [], sparks = [], raf = 0, last = 0;
    const make = top => ({
      x: rnd(0, W), y: top ? -20 : rnd(0, H), r: rnd(4, 11), t: rnd(0, 6), s: rnd(.4, 1.2), a: rnd(.45, .95), rot: rnd(0, 6),
      bit: Math.random() < .5 ? '0' : '1', c: COLORS[theme.fall][Math.floor(Math.random() * COLORS[theme.fall].length)]
    });
    function size() {
      const d = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const dense = theme.fall === 'snow' ? 11 : 32;
      const n = Math.min(theme.fall === 'snow' ? 130 : 45, Math.round(W / dense));
      while (list.length < n) list.push(make(false));
      list.length = n;
    }
    function paint(p, alpha) {
      ctx.save(); ctx.translate(p.x, p.y); if (!UPRIGHT.includes(theme.fall)) ctx.rotate(p.rot);
      ctx.globalAlpha = alpha; ctx.fillStyle = p.c; DRAW[theme.fall](ctx, p); ctx.restore();
    }
    function frame(ts) {
      const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
      ctx.clearRect(0, 0, W, H);
      const up = theme.fall === 'fireflies' || theme.fall === 'hearts';
      list.forEach((p, i) => {
        p.t += dt; p.rot += dt * p.s * .8;
        p.y += (up ? -1 : 1) * dt * p.s * (theme.fall === 'fireflies' ? 8 : theme.fall === 'bats' ? 14 : 48);
        p.x += Math.sin(p.t * .8) * dt * 18 + (theme.fall === 'bats' ? dt * 50 * p.s : 0);
        if (p.y > H + 24 || p.y < -30 || p.x > W + 30) { list[i] = p = make(true); if (up) p.y = H + 20; if (theme.fall === 'bats') { p.x = -20; p.y = rnd(0, H * .8); } }
        paint(p, p.a);
      });
      sparks = sparks.filter(p => (p.life -= dt) > 0);
      sparks.forEach(p => { p.t += dt; p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += dt * 4; paint(p, Math.min(1, p.life)); });
      raf = requestAnimationFrame(frame);
    }
    size();
    addEventListener('resize', size);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && raf) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } });
    return {
      start() { if (!raf) raf = requestAnimationFrame(frame); },
      stop() { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); },
      burst(x, y) { if (raf) for (let i = 0; i < 36; i++) sparks.push(Object.assign(make(false), { x, y, vx: rnd(-260, 260), vy: rnd(-460, -120), life: rnd(1, 1.9) })); }
    };
  }

  // ---------- сборка на странице ----------
  document.addEventListener('DOMContentLoaded', () => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const store = { get() { try { return localStorage.getItem('effects'); } catch { return null; } }, set(v) { try { localStorage.setItem('effects', v); } catch { /* приватный режим */ } } };

    const canvas = Object.assign(document.createElement('canvas'), { className: 'fx' });
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);
    const fx = particles(canvas);

    if (theme.garland) {
      const g = document.createElement('div');
      g.className = 'garland'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = Array.from({ length: 24 }, (_, i) => `<i class="b${i % 4}"></i>`).join('');
      document.querySelector('.top').append(g);
    }
    if (theme.hat) document.querySelector('.logo').insertAdjacentHTML('beforeend',
      '<svg class="hat" viewBox="0 0 60 44" aria-hidden="true"><path d="M8 34C12 12 28 2 42 6c8 2 12 8 12 16-6-4-10-4-12-2 4 4 6 8 6 14z" fill="#e5484d"/><path d="M30 34c6-10 8-20 6-28 12-1 18 6 18 16-6-4-10-4-12-2 4 4 6 8 6 14z" fill="#bd2f38"/><rect x="3" y="30" width="48" height="11" rx="5.5" fill="#fff"/><circle cx="54" cy="24" r="6" fill="#fff"/></svg>');

    const note = document.querySelector('.season-note');
    if (note) note.textContent = theme.text();

    const prop = document.querySelector('.prop');
    if (prop) {
      let n = 0;
      prop.innerHTML = `<svg viewBox="0 0 200 240" aria-hidden="true">${ART[theme.art]}</svg><span class="say" role="status"></span>`;
      prop.setAttribute('aria-label', `${theme.name}: click me`);
      const say = prop.querySelector('.say');
      prop.addEventListener('click', () => {
        const r = prop.getBoundingClientRect();
        fx.burst(r.left + r.width / 2, r.top + r.height / 3);
        say.textContent = theme.clicks[n++ % theme.clicks.length];
        prop.classList.add('talk'); prop.classList.toggle('party');
        clearTimeout(prop.timer); prop.timer = setTimeout(() => prop.classList.remove('talk'), 3200);
        if (theme.prank && !calm.matches) { root.classList.add('flip'); setTimeout(() => root.classList.remove('flip'), 2400); }
      });
    }

    const toggle = document.querySelector('.fx-toggle');
    let on = store.get() ? store.get() === 'on' : !calm.matches;
    const apply = () => {
      root.classList.toggle('no-fx', !on);
      on ? fx.start() : fx.stop();
      toggle.setAttribute('aria-pressed', on);
      toggle.title = `${theme.name} effects: ${on ? 'on' : 'off'}`;
    };
    toggle.addEventListener('click', () => { on = !on; store.set(on ? 'on' : 'off'); apply(); });
    apply();
  });
})();
