{
// ---------- Data (sample listings) ----------
const HOTELS = [
  {id:'casa-brisa',     name:'Casa Brisa',          city:'Lisbon',    country:'Portugal',     kind:'city',     price:168, rating:9.1, seed:4,  amen:['Rooftop bar','Breakfast','Wi-Fi'],     blurb:'Tiled townhouse hotel above the Alfama, with a rooftop that catches the sunset over the river.'},
  {id:'coral-lantern',  name:'Coral Lantern Resort',city:'Tulum',     country:'Mexico',       kind:'beach',    price:245, rating:9.3, seed:11, amen:['Beachfront','Pool','Spa'],              blurb:'Low palm-roofed suites a few steps from white sand and a quiet reef.'},
  {id:'alpenglow',      name:'Alpenglow Lodge',     city:'Zermatt',   country:'Switzerland',  kind:'mountain', price:320, rating:9.5, seed:7,  amen:['Ski-in','Sauna','Fireplace'],           blurb:'Timber lodge with a direct view of the peak and a sauna for after the slopes.'},
  {id:'dune-date',      name:'Dune & Date',         city:'Marrakech', country:'Morocco',      kind:'desert',   price:139, rating:8.8, seed:3,  amen:['Courtyard pool','Hammam','Breakfast'],  blurb:'A restored riad around a tiled courtyard pool, ten minutes from the souks.'},
  {id:'harbor-loft',    name:'The Harbor Loft',     city:'Cape Town', country:'South Africa', kind:'city',     price:154, rating:8.9, seed:9,  amen:['Harbour view','Gym','Wi-Fi'],           blurb:'Warehouse lofts on the waterfront with Table Mountain out the window.'},
  {id:'blue-hour',      name:'Blue Hour Villas',    city:'Santorini', country:'Greece',       kind:'beach',    price:290, rating:9.6, seed:5,  amen:['Plunge pool','Sea view','Breakfast'],   blurb:'Whitewashed cliffside villas, each with a private plunge pool facing the caldera.'},
  {id:'cedar-peak',     name:'Cedar Peak Inn',      city:'Banff',     country:'Canada',       kind:'mountain', price:210, rating:9.0, seed:13, amen:['Hot tub','Trail access','Parking'],     blurb:'A cosy inn at the edge of the national park, with an outdoor hot tub under the pines.'},
  {id:'sunline',        name:'Sunline Hotel',       city:'Miami',     country:'USA',          kind:'beach',    price:199, rating:8.7, seed:2,  amen:['Pool','Beach club','Bar'],              blurb:'Art deco on Ocean Drive with a pool deck and its own stretch of beach.'},
  {id:'night-market',   name:'Night Market House',  city:'Bangkok',   country:'Thailand',     kind:'city',     price:96,  rating:8.6, seed:8,  amen:['Pool','Street-food tours','Wi-Fi'],     blurb:'Boutique rooms by the river, with the night market right at the door.'},
  {id:'red-canyon',     name:'Red Canyon Camp',     city:'Wadi Rum',  country:'Jordan',       kind:'desert',   price:178, rating:9.2, seed:6,  amen:['Stargazing','Jeep tours','Dinner'],     blurb:'Domed tents among sandstone cliffs, with dinner cooked in the sand and clear night skies.'},
];
const ROOMS = [
  {id:'standard', name:'Standard room', mult:1},
  {id:'deluxe',   name:'Deluxe room',   mult:1.35},
  {id:'suite',    name:'Suite',         mult:1.9},
];
const TAX = 0.12;
const KINDS = {beach:'Beach', city:'City', mountain:'Mountains', desert:'Desert'};

// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const nice = s => parse(s).toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'});
const nightsBetween = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
const store = {
  get(k) { try { return JSON.parse(sessionStorage.getItem('hs_' + k)); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem('hs_' + k, JSON.stringify(v)); } catch {} },
};
const params = new URLSearchParams(location.search);

function searchState() {
  const today = new Date();
  const s = Object.assign({inD: ymd(addDays(today, 14)), outD: ymd(addDays(today, 17)), guests: '2', dest: '', kind: 'all'}, store.get('search') || {});
  for (const k of ['dest', 'kind', 'inD', 'outD', 'guests']) if (params.get(k)) s[k] = params.get(k);
  if (s.inD < ymd(today)) { s.inD = ymd(addDays(today, 14)); s.outD = ymd(addDays(today, 17)); }
  return s;
}

// ---------- Illustrations ----------
function scene(kind, seed, uid) {
  let s = seed * 97 + 13;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const g = (id, a, b) => `<linearGradient id="${id}${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const sunX = 90 + r() * 220;
  let defs = '', body = '';

  if (kind === 'beach') {
    defs = g('sk', '#ff7b4f', '#ffd9a0') + g('se', '#1e9097', '#0b4247');
    let windows = '';
    for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) windows += `<rect x="${262 + c * 22}" y="${118 + row * 24}" width="12" height="12" rx="2" fill="${r() > .3 ? '#ffd97a' : '#e9d6c0'}"/>`;
    body = `<rect width="400" height="250" fill="url(#sk${uid})"/>
      <circle cx="${sunX}" cy="128" r="34" fill="#fff4cc"/>
      <path d="M0 140 Q90 112 170 136 T400 128 V160 H0Z" fill="#f2a684"/>
      <rect y="152" width="400" height="98" fill="url(#se${uid})"/>
      <rect x="${sunX - 30}" y="164" width="60" height="4" rx="2" fill="#ffe7b0" opacity=".7"/>
      <rect x="${sunX - 18}" y="176" width="36" height="3" rx="2" fill="#ffe7b0" opacity=".5"/>
      <path d="M150 250 Q260 196 400 206 V250Z" fill="#f4d39c"/>
      <path d="M220 250 Q300 222 400 226 V250Z" fill="#e5bd80"/>
      <rect x="252" y="106" width="104" height="92" rx="4" fill="#fdf6ec"/>
      <rect x="252" y="106" width="104" height="8" fill="#e7dccd"/>
      <rect x="330" y="106" width="26" height="92" fill="#eadfce"/>
      ${windows}
      <path d="M80 250 C84 210 92 180 108 150" stroke="#4a3426" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M108 150 q-40 -6 -58 16 q30 -8 58 -16 q-14 -34 -46 -40 q28 12 46 40 q20 -30 54 -30 q-34 4 -54 30 q40 -4 56 20 q-26 -14 -56 -20Z" fill="#1d5f4b"/>`;
  } else if (kind === 'city') {
    defs = g('sk', '#ffab72', '#ffe6c8') + g('rv', '#2a7d86', '#0d3d43');
    let far = '', near = '';
    for (let x = -10; x < 400; x += 34) { const h = 50 + r() * 60; far += `<rect x="${x}" y="${170 - h}" width="30" height="${h + 10}" fill="#e7a48a"/>`; }
    for (let x = -20; x < 400; x += 46) {
      const h = 60 + r() * 70, w = 40;
      near += `<rect x="${x}" y="${190 - h}" width="${w}" height="${h}" fill="#1f4d52"/><rect x="${x + w - 10}" y="${190 - h}" width="10" height="${h}" fill="#173c40"/>`;
      for (let y = 200 - h; y < 180; y += 14) for (let c = 0; c < 2; c++) if (r() > .45) near += `<rect x="${x + 7 + c * 13}" y="${y}" width="7" height="7" fill="#ffd97a"/>`;
    }
    body = `<rect width="400" height="250" fill="url(#sk${uid})"/>
      <circle cx="${sunX}" cy="92" r="30" fill="#fff3cf"/>
      ${far}${near}
      <rect y="190" width="400" height="60" fill="url(#rv${uid})"/>
      <rect x="40" y="206" width="70" height="3" rx="2" fill="#ffd97a" opacity=".5"/>
      <rect x="220" y="222" width="90" height="3" rx="2" fill="#ffd97a" opacity=".4"/>`;
  } else if (kind === 'mountain') {
    defs = g('sk', '#8fcbe3', '#eaf7fb') + g('pk', '#5c8c95', '#2c5a61');
    let trees = '';
    for (let i = 0; i < 12; i++) { const x = r() * 400, h = 30 + r() * 24; trees += `<path d="M${x} ${240 - h} l${h * .32} ${h} h-${h * .64}Z" fill="#17463f"/>`; }
    const px = 140 + r() * 120;
    body = `<rect width="400" height="250" fill="url(#sk${uid})"/>
      <circle cx="${sunX}" cy="60" r="20" fill="#fffbe6"/>
      <path d="M0 170 L70 110 L130 150 L210 96 L300 150 L360 112 L400 140 V250 H0Z" fill="#bcd5de"/>
      <path d="M${px - 170} 250 L${px} 46 L${px + 190} 250Z" fill="url(#pk${uid})"/>
      <path d="M${px} 46 L${px + 190} 250 H${px + 40}Z" fill="#244d53"/>
      <path d="M${px} 46 L${px - 38} 92 L${px - 16} 86 L${px} 100 L${px + 18} 88 L${px + 44} 96Z" fill="#ffffff"/>
      <path d="M0 214 Q200 188 400 210 V250 H0Z" fill="#e9f3f2"/>
      <rect x="${px + 40}" y="186" width="70" height="38" fill="#7a4a2c"/>
      <path d="M${px + 32} 190 L${px + 75} 160 L${px + 118} 190Z" fill="#3d2618"/>
      <rect x="${px + 50}" y="198" width="12" height="12" fill="#ffd36e"/><rect x="${px + 86}" y="198" width="12" height="12" fill="#ffd36e"/>
      ${trees}`;
  } else {
    defs = g('sk', '#ff8f4a', '#ffe0a6') + g('dn', '#e98c4c', '#c9612a');
    body = `<rect width="400" height="250" fill="url(#sk${uid})"/>
      <circle cx="${sunX}" cy="104" r="44" fill="#fff0c2"/>
      <path d="M0 160 Q100 120 210 152 T400 140 V250 H0Z" fill="#f0b47a"/>
      <path d="M0 196 Q140 150 260 186 T400 176 V250 H0Z" fill="url(#dn${uid})"/>
      <path d="M260 186 Q330 166 400 176 V250 H300Z" fill="#b8551f" opacity=".55"/>
      <rect x="60" y="150" width="120" height="56" fill="#f6e2c4"/>
      <rect x="150" y="150" width="30" height="56" fill="#e5cba6"/>
      <rect x="84" y="138" width="30" height="14" fill="#f6e2c4"/>
      <path d="M78 206 v-22 a10 10 0 0 1 20 0 v22Z M112 206 v-22 a10 10 0 0 1 20 0 v22Z" fill="#8a3e1c"/>
      <rect x="72" y="162" width="10" height="10" rx="5" fill="#ffd36e"/><rect x="138" y="162" width="10" height="10" rx="5" fill="#ffd36e"/>
      <path d="M300 230 C302 200 308 180 318 158" stroke="#5a3a24" stroke-width="6" fill="none"/>
      <path d="M318 158 q-30 -2 -42 14 q22 -6 42 -14 q-6 -26 -30 -32 q20 10 30 32 q16 -22 40 -20 q-24 2 -40 20 q28 0 38 18 q-18 -12 -38 -18Z" fill="#2f5d3f"/>`;
  }
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(KINDS[kind] || kind)} illustration"><defs>${defs}</defs>${body}</svg>`;
}

function card(h, i) {
  return `<article class="card">
    <div class="pic">${scene(h.kind, h.seed, 'c' + i)}<span class="tag">${esc(KINDS[h.kind])}</span></div>
    <div class="body">
      <h3>${esc(h.name)}</h3>
      <div class="loc">${esc(h.city)}, ${esc(h.country)}</div>
      <div class="rate"><b>${h.rating.toFixed(1)}</b>${h.rating >= 9.3 ? 'Exceptional' : h.rating >= 9 ? 'Superb' : 'Excellent'}</div>
      <div class="amen">${h.amen.map(a => `<span>${esc(a)}</span>`).join('')}</div>
      <div class="row">
        <div class="price">${money(h.price)} <small>/ night</small></div>
        <a class="btn" href="book.html?hotel=${encodeURIComponent(h.id)}" data-hotel="${esc(h.id)}">Book</a>
      </div>
    </div>
  </article>`;
}

// Remember the chosen hotel even where query strings are dropped
document.addEventListener('click', e => {
  const a = e.target.closest('[data-hotel]');
  if (a) store.set('hotel', a.dataset.hotel);
  const k = e.target.closest('[data-kind]');
  if (k && k.tagName === 'A') store.set('search', Object.assign(searchState(), {kind: k.dataset.kind, dest: ''}));
});

// ---------- Home ----------
function home() {
  const s = searchState();
  $('#dest').value = s.dest; $('#inD').value = s.inD; $('#outD').value = s.outD; $('#guests').value = s.guests;
  $('#inD').min = ymd(new Date());
  $('#inD').addEventListener('change', () => {
    if ($('#outD').value <= $('#inD').value) $('#outD').value = ymd(addDays(parse($('#inD').value), 1));
  });
  $('#search').addEventListener('submit', e => {
    e.preventDefault();
    if ($('#outD').value <= $('#inD').value) $('#outD').value = ymd(addDays(parse($('#inD').value), 1));
    store.set('search', {dest: $('#dest').value.trim(), inD: $('#inD').value, outD: $('#outD').value, guests: $('#guests').value, kind: 'all'});
    location.href = 'hotels.html?dest=' + encodeURIComponent($('#dest').value.trim());
  });
  const top = [...HOTELS].sort((a, b) => b.rating - a.rating).slice(0, 6);
  $('#trending').innerHTML = top.map(card).join('');
  $('#kinds').innerHTML = Object.entries(KINDS).map(([k, label], i) => {
    const n = HOTELS.filter(h => h.kind === k).length;
    return `<a href="hotels.html?kind=${k}" data-kind="${k}">${scene(k, i + 20, 'k' + i)}<span>${label}<small>${n} stays</small></span></a>`;
  }).join('');
}

// ---------- Hotels ----------
function hotels() {
  const s = searchState();
  let kind = s.kind || 'all';
  $('#q').value = s.dest || '';
  $('#chips').innerHTML = [['all', 'All'], ...Object.entries(KINDS)].map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${l}</button>`).join('');
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    kind = b.dataset.k;
    $('#chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    draw();
  });
  const max = Math.max(...HOTELS.map(h => h.price));
  $('#max').max = Math.ceil(max / 10) * 10; $('#max').min = 80; $('#max').step = 10;
  $('#max').value = $('#max').max;

  function draw() {
    const q = $('#q').value.trim().toLowerCase(), cap = +$('#max').value, sort = $('#sort').value;
    $('#maxOut').textContent = money(cap);
    let list = HOTELS.filter(h => (kind === 'all' || h.kind === kind) && h.price <= cap &&
      (!q || `${h.name} ${h.city} ${h.country}`.toLowerCase().includes(q)));
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    else if (sort === 'high') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#count').textContent = `${list.length} ${list.length === 1 ? 'stay' : 'stays'} · ${nice(s.inD)} – ${nice(s.outD)} · ${s.guests} ${s.guests === '1' ? 'guest' : 'guests'}`;
    $('#list').innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty"><h3>No stays match</h3><p class="muted" style="margin:0 auto">Try a different destination or raise your price limit.</p></div>`;
    store.set('search', Object.assign(s, {dest: $('#q').value.trim(), kind}));
  }
  for (const id of ['q', 'max', 'sort']) $('#' + id).addEventListener('input', draw);
  $('#reset').addEventListener('click', () => {
    $('#q').value = ''; $('#max').value = $('#max').max; $('#sort').value = 'rec'; kind = 'all';
    $('#chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.k === 'all'));
    draw();
  });
  addEventListener('claude:export', e => e.detail.setRows('#list', HOTELS.map(h => ({
    Hotel: h.name, Location: `${h.city}, ${h.country}`, Type: KINDS[h.kind], 'Price per night': money(h.price), Rating: h.rating.toFixed(1), Amenities: h.amen.join(', ')}))));
  draw();
}

// ---------- Book ----------
function book() {
  const s = searchState();
  const chosen = params.get('hotel') || store.get('hotel') || HOTELS[0].id;
  $('#hotel').innerHTML = HOTELS.map(h => `<option value="${esc(h.id)}">${esc(h.name)} · ${esc(h.city)}</option>`).join('');
  $('#room').innerHTML = ROOMS.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
  $('#hotel').value = HOTELS.some(h => h.id === chosen) ? chosen : HOTELS[0].id;
  $('#inD').value = s.inD; $('#outD').value = s.outD; $('#guests').value = s.guests;
  $('#inD').min = ymd(new Date());

  function calc() {
    const h = HOTELS.find(x => x.id === $('#hotel').value), room = ROOMS.find(x => x.id === $('#room').value);
    const n = nightsBetween($('#inD').value, $('#outD').value);
    const rate = h.price * room.mult, sub = rate * Math.max(n, 0), tax = sub * TAX;
    $('#sumPic').innerHTML = scene(h.kind, h.seed, 'sum');
    $('#sumName').textContent = h.name;
    $('#sumLoc').textContent = `${h.city}, ${h.country}`;
    $('#sumBlurb').textContent = h.blurb;
    $('#sumDates').textContent = n > 0 ? `${nice($('#inD').value)} – ${nice($('#outD').value)}` : 'Choose your dates';
    $('#sumRoom').textContent = `${room.name} · ${$('#guests').value} ${$('#guests').value === '1' ? 'guest' : 'guests'}`;
    $('#sumRate').textContent = n > 0 ? `${money(rate)} × ${n} ${n === 1 ? 'night' : 'nights'}` : '—';
    $('#sumSub').textContent = money(sub);
    $('#sumTax').textContent = money(tax);
    $('#sumTotal').textContent = money(sub + tax);
    return {h, room, n, total: sub + tax};
  }
  $('#inD').addEventListener('change', () => {
    if ($('#outD').value <= $('#inD').value) $('#outD').value = ymd(addDays(parse($('#inD').value), 1));
  });
  $('#bk').addEventListener('input', calc);
  $('#bk').addEventListener('change', calc);
  $('#bk').addEventListener('submit', e => {
    e.preventDefault();
    const c = calc();
    if (!(c.n > 0)) { $('#err').textContent = 'Check-out must be after check-in.'; return; }
    if (!$('#bk').checkValidity()) { $('#err').textContent = 'Please fill in the highlighted fields.'; $('#bk').reportValidity(); return; }
    $('#err').textContent = '';
    const ref = 'HS-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    $('#doneRef').textContent = ref;
    $('#doneName').textContent = $('#first').value.trim();
    $('#doneText').textContent = `${c.room.name} at ${c.h.name}, ${c.h.city} · ${nice($('#inD').value)} – ${nice($('#outD').value)} (${c.n} ${c.n === 1 ? 'night' : 'nights'}) · Total ${money(c.total)}, paid at the hotel.`;
    $('#doneEmail').textContent = $('#email').value.trim();
    $('#bookView').hidden = true;
    $('#doneView').hidden = false;
    $('#bk').reset();
    scrollTo({top: 0});
  });
  $('#again').addEventListener('click', () => {
    $('#doneView').hidden = true; $('#bookView').hidden = false;
    $('#inD').value = s.inD; $('#outD').value = s.outD; $('#guests').value = s.guests; $('#hotel').value = chosen;
    calc();
  });
  calc();
}

const page = document.body.dataset.page;
if (page === 'home') home();
else if (page === 'hotels') hotels();
else if (page === 'book') book();
}
