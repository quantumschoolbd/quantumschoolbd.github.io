/* SSC Physics ইবুক: অধ্যায়ের তালিকা আর সিমুলেশন চালানোর যন্ত্র।
   ফ্রি অধ্যায়: তার লাইনে file: 'ssc-ch3.js' বসাও।
   পেইড অধ্যায়: paid: true আর price: '১০০ টাকা' বসাও, লেখাটা #admin পেজ থেকে তোলো। */
const SSC = [
  { n: '১', bn: 'ভৌত রাশি এবং তাদের পরিমাপ', en: 'Physical Quantities and Measurement', paid: true, price: '৫০ টাকা', about: 'বিস্তারিত থিওরি ও গাণিতিক প্রমাণ, লেখার ভেতরে ১৯টা সিমুলেশন আর ১০টা অ্যানিমেশন, NCTB বইয়ের ভুল, অনুশীলনীর সমাধান, প্র্যাকটিস আর ২৬টা MCQ।' },
  { n: '২', bn: 'গতি', en: 'Motion', file: 'ssc-ch2.js?v=551f4533', about: 'আটটা টপিকের বিস্তারিত থিওরি, লেখার ভেতরে ২৫টা সিমুলেশন আর ৮টা অ্যানিমেশন, সমাধানসহ প্র্যাকটিস আর MCQ।' },
  { n: '৩', bn: 'বল', en: 'Force', file: 'ssc-ch3.js?v=35210094' },
  { n: '৪', bn: 'কাজ, ক্ষমতা ও শক্তি', en: 'Work, Power and Energy', file: 'ssc-ch4.js?v=43afd865' },
  { n: '৫', bn: 'পদার্থের অবস্থা ও চাপ', en: 'States of Matter and Pressure', paid: true, price: '৭০ টাকা', about: 'বিস্তারিত থিওরি ও গাণিতিক প্রমাণ, লেখার ভেতরে ২৪টা সিমুলেশন আর ৯টা অ্যানিমেশন, NCTB বইয়ের ভুল, অনুশীলনীর সমাধান, প্র্যাকটিস আর ২৬টা MCQ।' },
  { n: '৬', bn: 'বস্তুর ওপর তাপের প্রভাব', en: 'Effects of Heat on Matter', paid: true, price: '৭০ টাকা', about: 'বিস্তারিত থিওরি ও গাণিতিক প্রমাণ, লেখার ভেতরে ২৪টা সিমুলেশন আর ৯টা অ্যানিমেশন, NCTB বইয়ের ভুল, অনুশীলনীর সমাধান, প্র্যাকটিস আর ২৬টা MCQ।' },
  { n: '৭', bn: 'তরঙ্গ ও শব্দ', en: 'Waves and Sound', paid: true, price: '৭০ টাকা', about: 'বিস্তারিত থিওরি ও গাণিতিক প্রমাণ, লেখার ভেতরে ২২টা সিমুলেশন, শব্দ শোনার বোতাম আর ৮টা অ্যানিমেশন, NCTB বইয়ের ভুল, অনুশীলনীর সমাধান, প্র্যাকটিস আর ২০টা MCQ।' },
  { n: '৮', bn: 'আলোর প্রতিফলন', en: 'Reflection of Light', paid: true, price: '৭০ টাকা', about: 'বিস্তারিত থিওরি ও গাণিতিক প্রমাণ, লেখার ভেতরে ১৯টা সিমুলেশন আর ৭টা অ্যানিমেশন, NCTB বইয়ের ভুল, অনুশীলনীর সমাধান, প্র্যাকটিস আর ২০টা MCQ।' },
  { n: '৯', bn: 'আলোর প্রতিসরণ', en: 'Refraction of Light' },
  { n: '১০', bn: 'স্থির বিদ্যুৎ', en: 'Static Electricity' },
  { n: '১১', bn: 'চল বিদ্যুৎ', en: 'Current Electricity' },
  { n: '১২', bn: 'বিদ্যুতের চৌম্বক ক্রিয়া', en: 'Magnetic Effects of Current' },
  { n: '১৩', bn: 'তেজস্ক্রিয়তা ও ইলেকট্রনিকস', en: 'Radioactivity and Electronics' },
];
const SSC_ALL = { price: '৬০০ টাকা' };   /* পুরো বই একসাথে কেনার দাম, যেমন '৫০০ টাকা' */
const BOOK = {};   /* অধ্যায়ের ফাইল এখানে নিজেকে যোগ করে */

const SimKit = (() => {
const C = { go: '#35d69b', sun: '#ffd94a', sky: '#7fd0ff', red: '#ff8f7a', pale: '#f4f0e6', dim: '#9fb0cc', bg: '#050d28', wood: '#c98f52' }, TAU = Math.PI * 2;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
/* আঁকার ছোট ছোট কাজ */
class Pen { constructor(g) { this.g = g; this.W = 0; this.H = 0 }
  txt(s, x, y, c = C.dim, al = 'left', z = 16) { const g = this.g; g.font = z + 'px "CM Roman",Kalpurush,serif'; g.textAlign = al; g.fillStyle = c; g.fillText(s, x, y) }
  tag(s, x, y, c = C.pale, al = 'left', z = 16) { const g = this.g; g.font = z + 'px "CM Roman",Kalpurush,serif'; const w = g.measureText(s).width; g.fillStyle = '#050d28d9'; g.fillRect((al === 'center' ? x - w / 2 : al === 'right' ? x - w : x) - 5, y - z, w + 10, z * 1.42); this.txt(s, x, y, c, al, z) }
  dot(x, y, r, c = C.pale) { const g = this.g; g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill() }
  ring(x, y, r, c = C.dim, w = 2, d = []) { const g = this.g; g.strokeStyle = c; g.lineWidth = w; g.setLineDash(d); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.setLineDash([]) }
  line(p, c = C.pale, w = 2, d = []) { const g = this.g; g.strokeStyle = c; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.setLineDash(d); g.beginPath(); for (const q of p) g.lineTo(q[0], q[1]); g.stroke(); g.setLineDash([]) }
  rect(x, y, w, h, c, r = 0) { const g = this.g; g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() }
  poly(p, c) { const g = this.g; g.fillStyle = c; g.beginPath(); for (const q of p) g.lineTo(q[0], q[1]); g.fill() }
  arrow(x, y, u, v, c = C.go, w = 3.5) { const L = Math.hypot(u, v); if (L < 5) return; const a = Math.atan2(v, u), X = x + u, Y = y + v, z = 11; this.line([[x, y], [X - 6 * Math.cos(a), Y - 6 * Math.sin(a)]], c, w); this.poly([[X, Y], [X - z * Math.cos(a - .5), Y - z * Math.sin(a - .5)], [X - z * Math.cos(a + .5), Y - z * Math.sin(a + .5)]], c) }
  car(x, y, c = C.go, s = 1, dir = 1) { const g = this.g; g.save(); g.translate(x, y); g.scale(s * dir, s); this.rect(-30, -22, 60, 15, c, 5); this.poly([[-17, -21], [-10, -34], [10, -34], [20, -21]], c); this.poly([[-12, -22], [-7, -31], [-1, -31], [-1, -22]], '#0c1f42'); this.poly([[2, -22], [2, -31], [8, -31], [14, -22]], '#0c1f42'); this.dot(-17, -6, 7, '#1b2440'); this.dot(17, -6, 7, '#1b2440'); this.dot(-17, -6, 3, C.pale); this.dot(17, -6, 3, C.pale); g.restore() }
  man(x, y, c = C.pale, s = 1, sit = 0) { const g = this.g; g.save(); g.translate(x, y); g.scale(s, s); this.dot(0, sit ? -34 : -46, 7, c); if (sit) { this.line([[0, -26], [0, -9], [13, -9], [13, 0]], c, 5); this.line([[0, -21], [11, -14]], c, 4) } else { this.line([[0, -38], [0, -17]], c, 5); this.line([[-7, 0], [0, -17], [7, 0]], c, 4.5); this.line([[-9, -24], [0, -34], [9, -24]], c, 4) } g.restore() }
  bike(x, y, a = 0, s = 1) { const g = this.g; g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); this.dot(0, 0, 10, C.sun); this.poly([[16, 0], [7, -6], [7, 6]], C.sun); this.dot(0, 0, 4, '#0c1f42'); g.restore() }
  tree(x, y, s = 1) { this.rect(x - 3 * s, y - 22 * s, 6 * s, 22 * s, '#7a5634'); this.dot(x, y - 32 * s, 15 * s, '#12835f') }
  axes(x, y, w, h, tx, ty, mx, my, o = {}) { /* (x,y) = বাঁ-নিচের কোনা */ this.line([[x, y - h], [x, y], [x + w, y]], '#ffffff8c', 2); const st = (m, px) => { for (const k of [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100, 200, 500]) if (m / k * (o.gap || 42) <= px) return k; return 1000 }, sx = st(mx, w), sy = st(my, h), f = v => +v.toFixed(2);
    for (let v = 0; v <= mx + 1e-9; v += sx) { const X = x + v / mx * w; if (v) this.line([[X, y], [X, y - h]], '#ffffff14', 1); this.txt(f(v), X, y + 18, C.dim, 'center', 14) } for (let v = sy; v <= my + 1e-9; v += sy) { const Y = y - v / my * h; this.line([[x, Y], [x + w, Y]], '#ffffff14', 1); this.txt(f(v), x - 7, Y + 5, C.dim, 'right', 14) } this.txt(tx, x + w, y + 35, C.dim, 'right', 15); this.txt(ty, x - 4, y - h - 9, C.dim, 'left', 15) } }

function mount(el, d) { const cv = document.createElement('canvas'), g = cv.getContext('2d'), o = new Pen(g), out = document.createElement('output'), box = document.createElement('div'); Object.assign(o, { V: {}, t: 0, dt: 0, m: {}, hold: null, ptr: null });
  const cap = document.createElement('figcaption'); cap.innerHTML = `<b>${d.name}</b>${d.tip ? `<span>${d.tip}</span>` : ''}`; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', d.name + ' সিমুলেশন'); box.className = 'knobs'; el.append(cap, cv, out, box); if (d.h) cv.style.setProperty('--h', d.h + 'px'); const uid = 'k' + el.id + '-';
  box.innerHTML = (d.ctl || []).map(c => { o.V[c.id] = c.v ?? 0; return c.opts ? `<div class="set" role="group" aria-label="${c.name}"><span>${c.name}</span>${c.opts.map((q, i) => `<button class="pick" data-c="${c.id}" data-i="${i}" aria-pressed="${i === (c.v ?? 0)}">${q}</button>`).join('')}</div>` : `<div><label for="${uid + c.id}">${c.name}<output id="${uid + c.id}-o"></output></label><input type="range" id="${uid + c.id}" min="${c.a}" max="${c.b}" step="${c.s}" value="${c.v}"></div>` }).join('') + (d.btn ? `<div class="set">${d.btn.map((b, i) => `<button class="btn${i || d.flat ? '' : ' go'}" data-b="${i}">${b[0]}</button>`).join('')}</div>` : '');
  let seen = false, run = false, last = 0; const vis = () => cv.offsetParent !== null;
  o.say = () => { out.innerHTML = d.out ? d.out(o) : '' }; o.paint = () => { if (!o.W) return; g.clearRect(0, 0, o.W, o.H); d.draw(o); o.dt = 0 };
  o.reset = () => { o.t = 0; o.dt = 0; if (!o.W) return; d.init && d.init(o); o.say(); o.paint(); wake() }; o.wake = () => wake();
  const tick = now => { if (!seen || !vis() || d.still) { run = false; return } requestAnimationFrame(tick); if (document.hidden) { last = now; return } o.dt = Math.min(.05, (now - last) / 1000); last = now; o.t += o.dt; const live = d.live; o.paint(); if (live) o.say() };
  const wake = () => { if (run || !seen || d.still) return; run = true; last = performance.now(); requestAnimationFrame(tick) };
  const lab = c => { const e = document.getElementById(uid + c.id + '-o'); if (e) e.textContent = (+o.V[c.id]).toFixed(c.d ?? 1) + (c.u ? ' ' + c.u : '') };
  o.set = (id, v) => { o.V[id] = v; const e = document.getElementById(uid + id); if (e) e.value = v; const c = d.ctl.find(c => c.id === id); if (c) lab(c) };
  (d.ctl || []).forEach(c => { if (c.opts) return; lab(c); document.getElementById(uid + c.id).oninput = e => { o.V[c.id] = +e.target.value; lab(c); if (d.keep) { o.say(); o.paint() } else o.reset() } });
  box.querySelectorAll('.pick').forEach(b => b.onclick = () => { o.V[b.dataset.c] = +b.dataset.i; box.querySelectorAll(`[data-c="${b.dataset.c}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); d.pick ? d.pick(o, b.dataset.c) : 0; if (d.keep) { o.say(); o.paint() } else o.reset() });
  box.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { d.btn[b.dataset.b][1](o, b); o.say(); o.paint(); wake() });
  if (d.hit) { const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }; cv.addEventListener('touchstart', e => { const p = at(e.touches[0]); if (d.hit(o, ...p) !== null) e.preventDefault() }, { passive: false });
    cv.onpointerdown = e => { o.hold = d.hit(o, ...at(e)); if (o.hold !== null) { cv.setPointerCapture(e.pointerId); d.drag(o, o.hold, ...at(e)); o.say(); o.paint() } }; cv.onpointermove = e => { const p = at(e); if (o.hold !== null) { d.drag(o, o.hold, ...p); o.say(); o.paint() } else cv.style.cursor = d.hit(o, ...p) !== null ? 'grab' : '' }; cv.onpointerup = cv.onpointercancel = () => { o.hold = null } }
  new ResizeObserver(() => { const w = cv.clientWidth, h = cv.clientHeight; if (!w || (w === o.W && h === o.H)) return; o.W = w; o.H = h; const r = Math.min(devicePixelRatio || 1, 2); cv.width = w * r; cv.height = h * r; g.setTransform(r, 0, 0, r, 0, 0); o.reset() }).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake() }).observe(cv); el.sim = o; el.def = d }

/* সূত্র লেখা: {উপর|নিচ} = ভগ্নাংশ, "..." = সোজা অক্ষর, বাকি ইংরেজি অক্ষর বাঁকা */
const F = s => '<span class="f">' + s.split(/("[^"]*")/).map(p => p[0] === '"' ? p.slice(1, -1) : p.replace(/[A-Za-z]+/g, m => `<i>${m}</i>`)).join('').replace(/\{([^{}|]*)\|([^{}|]*)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>') + '</span>';
const quiz = (el, Q) => { el.innerHTML = Q.map((q, i) => `<div class="qz"><p><b>${q[0]}</b></p><div class="set">${q[1].map((a, k) => `<button class="pick" data-q="${i}" data-k="${k}">${a}</button>`).join('')}</div><p class="why" role="status"></p></div>`).join(''); el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const q = Q[b.dataset.q], ok = +b.dataset.k === q[2], w = b.closest('.qz'); w.querySelectorAll('.pick').forEach((x, k) => { x.classList.toggle('yes', k === q[2] && ok); x.classList.toggle('no', x === b && !ok) }); w.querySelector('.why').innerHTML = (ok ? '<b>ঠিক!</b> ' : '<b>আরেকবার ভাবো।</b> ') + (ok ? q[3] : q[4] || 'উপরের অংশটা আবার দেখে নাও।') }) };
return { C, TAU, mount, F, quiz, calm } })();

/* ---------- বই আর অধ্যায়ের পেজ ---------- */
const Book = (() => { const $ = i => document.getElementById(i), load = {};
const toc = () => { const all = document.querySelector('.allin'); if (all) all.style.display = SSC.some(c => c.paid) ? '' : 'none';   /* পেইড অধ্যায় না থাকলে কেনার বাক্স লুকানো */
  $('bk').innerHTML = SSC.map((c, i) => { const t = `<b>${c.n}</b><span><strong>${c.bn}</strong><small>${c.en}</small></span>`; return c.file || c.paid ? `<li><a href="#ssc-${i + 1}">${t}<em>${c.paid ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7.500a4 4 0 0 1 8 0V11"/></svg>' + (c.price || 'খোলো') : 'পড়ো'}</em></a></li>` : `<li class="off"><div>${t}<em>শীঘ্রই আসছে</em></div></li>` }).join('') };
const get = f => load[f] ??= new Promise((y, n) => { const s = document.createElement('script'); s.src = f; s.onload = y; s.onerror = () => { delete load[f]; n() }; document.head.append(s) });
let open = 0; const go = part => { const e = part && $('sec-' + part); e ? e.scrollIntoView({ behavior: 'instant' }) : scrollTo({ top: 0, behavior: 'instant' }) };
let want = 0; async function chapter(n, part) { if (n === 'all') { want = n; open = 0; $('cht').textContent = 'পুরো বই'; $('chs').textContent = 'SSC Physics, ১৩ অধ্যায় একসাথে'; $('chx').innerHTML = '<p>খুলছে…</p>'; await Access.open(n); return } const c = SSC[n - 1]; want = n; $('cht').textContent = c.bn; $('chs').textContent = `অধ্যায় ${c.n}: ${c.en}`; if (open === n) { go(part); return } open = 0; $('chx').innerHTML = '<p>খুলছে…</p>'; try { if (c.paid && !BOOK[n]) { const t = await Access.open(n, part); if (!t) return; const e = document.createElement('script'); e.textContent = t; document.head.append(e); e.remove() } else if (c.file) await get(c.file) } catch { $('chx').innerHTML = '<p>অধ্যায়টা লোড হয়নি। ইন্টারনেট দেখে পেজটা আবার খোলো।</p>'; return }
  if (n !== want) return;
  const b = BOOK[n]; open = n; $('chx').innerHTML = b.parts.map((p, i) => `<section id="sec-${i + 1}"><h2>${p.no ? `<span>${p.no}</span> ` : ''}${p.bn}${p.en ? `<small>${p.en}</small>` : ''}</h2>${p.html}</section>`).join(''); $('chn').innerHTML = '<b>এই অধ্যায়ে</b>' + b.parts.map((p, i) => `<a href="#ssc-${n}-${i + 1}">${p.no ? p.no + ' ' : ''}${p.bn}</a>`).join('');
  $('chx').querySelectorAll('[data-sim]').forEach(e => { e.id = 's-' + e.dataset.sim; SimKit.mount(e, b.sims[e.dataset.sim]) }); window.Clips?.($('chx')); $('chx').querySelectorAll('[data-quiz]').forEach(e => SimKit.quiz(e, b.quiz[e.dataset.quiz])); c.paid ? Access.stamp() : $('chx').classList.remove('who-bg'); requestAnimationFrame(() => go(part)) }
toc(); return { chapter, forget() { SSC.forEach((c, i) => { if (c.paid) delete BOOK[i + 1] }); open = 0 }, has: n => !!(SSC[n - 1]?.file || SSC[n - 1]?.paid) } })();
