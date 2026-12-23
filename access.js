/* পেইড অধ্যায়: লগইন, অর্ডার, অনুমোদন আর মালিকের পেজ (#admin)।
   পেইড লেখা এই সাইটের কোনো ফাইলে নেই। Firebase থেকে আসে, শুধু অনুমোদিত ছাত্রের কাছে। */
const Access = (() => {
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), V = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js';
let FS = null, timer = 0, turn = 0, here = null;
const db = () => FS ??= Promise.all([import(V), QS.auth()]).then(([L, f]) => ({ ...L, db: L.getFirestore(f.app) })).catch(e => { FS = null; throw e });
const user = async () => { const f = await QS.auth(); await f.a.authStateReady(); return f.a.currentUser };
const denied = e => /permission-denied/.test(String(e && e.code)), wa = t => `https://wa.me/88${LINKS.whatsapp}${t ? '?text=' + encodeURIComponent(t) : ''}`;
const un = async s => new Response(new Blob([Uint8Array.from(atob(s), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2.5"/></svg>';
const gate = h => { $('chn').innerHTML = ''; $('chx').classList.remove('who-bg'); $('chx').innerHTML = `<div class="gate">${LOCK}${h}</div>` };
const price = c => c.price ? `দাম <b>${E(c.price)}</b>` : `দাম জানতে <a href="${wa('গতি অধ্যায়ের দাম কত?')}">WhatsApp</a>-এ লেখো`;

/* ---------- ছাত্রের দিক ---------- */
async function open(n, part) { const c = SSC[n - 1], ch = 'ssc-' + n, me = ++turn; clearTimeout(timer); here = [n, part]; const mine = () => me === turn && location.hash.startsWith('#' + ch);
  if (!QS.ready) { gate('<h2>শীঘ্রই আসছে</h2><p>এই অধ্যায় কেনার ব্যবস্থা তৈরি হচ্ছে।</p>'); return null }
  try { const u = await user(); if (!mine()) return null;
    if (!u) { gate(`<h2>এই অধ্যায়টা পেইড</h2><p>${E(c.about || '')}</p><p>${price(c)}</p><p>কেনার আগে বা আগে কিনে থাকলে, Google দিয়ে লগ ইন করো। যে Gmail দিয়ে কিনবে, অধ্যায়টা শুধু সেই Gmail-এই খুলবে।</p><p><button class="btn go" id="gl">Google দিয়ে লগ ইন করো</button></p><p id="gm" role="status"></p>`); $('gl').onclick = () => QS.login(t => $('gm') && ($('gm').textContent = t)); return null }
    const L = await db(), ref = L.doc(L.db, 'orders', u.uid + '__' + ch); let o = null, boss = false; try { boss = localStorage.qsAdmin === u.uid } catch { }
    const s = await L.getDoc(ref); o = s.exists() ? s.data() : null; if (!mine()) return null;
    if (boss || o?.status === 'ok') { const d = await L.getDoc(L.doc(L.db, 'chapters', ch)); if (!mine()) return null; if (!d.exists()) { gate('<h2>একটু অপেক্ষা করো</h2><p>অধ্যায়টার লেখা এখনো তোলা হয়নি। পরে আবার এসো।</p>'); return null } mark(o?.name || u.displayName || '', u.email); return await un(d.data().d) }
    if (o?.status === 'new') { gate(`<h2>যাচাই চলছে</h2><p>তোমার তথ্য পেয়েছি, টাকা মিলিয়ে দেখা হচ্ছে। অনুমোদন হলেই এখানে অধ্যায়টা খুলে যাবে।</p><p>Gmail: <b>${E(u.email)}</b><br>Transaction ID: <b>${E(o.trx)}</b></p><p class="acts"><button class="btn go" id="gr">আবার দেখো</button><a class="btn" href="${wa('আমি অধ্যায়ের টাকা পাঠিয়েছি। Transaction ID: ' + o.trx)}">WhatsApp-এ জানাও</a></p>`); const again = () => { if (location.hash.startsWith('#' + ch)) Book.chapter(n, part) }; $('gr').onclick = again; timer = setTimeout(again, 45000); return null }
    form(n, part, c, u, L, ref, o); return null
  } catch (e) { if (mine()) { gate(`<h2>খোলা গেল না</h2><p>${denied(e) ? 'এই Gmail-এ অধ্যায়টা খোলার অনুমতি নেই।' : 'ইন্টারনেট দেখে আবার চেষ্টা করো।'}</p><p><button class="btn go" id="gr">আবার চেষ্টা করো</button></p>`); $('gr').onclick = () => Book.chapter(n, part) } return null } }
function form(n, part, c, u, L, ref, o) { gate(`<h2>${o ? 'তথ্যটা মেলেনি' : 'অধ্যায়টা কেনো'}</h2>${o ? '<p>এই Transaction ID দিয়ে টাকা পাওয়া যায়নি, বা অনুমতিটা বন্ধ করা হয়েছে। ঠিক তথ্য দিয়ে আবার পাঠাও।</p>' : ''}<p>${price(c)}</p><ol><li>বিকাশ বা নগদে <b>${E(PAY)}</b> নম্বরে <b>সেন্ড মানি</b> করো।</li><li>নিচের ঘরগুলো পূরণ করে পাঠাও।</li><li>টাকা মিলিয়ে দেখার পর অধ্যায়টা নিজে থেকেই খুলে যাবে।</li></ol>
  <form id="gf"><label for="o1">নাম</label><input id="o1" required minlength="2" maxlength="60" autocomplete="name" value="${E(o?.name || u.displayName)}"><label for="o2">মোবাইল নম্বর</label><input id="o2" required inputmode="numeric" pattern="01[3-9][0-9]{8}" maxlength="11" placeholder="01XXXXXXXXX" title="১১ সংখ্যার নম্বর, যেমন 01712345678" autocomplete="tel-national" value="${E(o?.phone)}"><label for="o3">Transaction ID</label><input id="o3" required minlength="6" maxlength="30" autocomplete="off" spellcheck="false"><p class="small">অধ্যায়টা খুলবে শুধু এই Gmail-এ: <b>${E(u.email)}</b>। বয়স ১৮-র কম হলে টাকা পাঠানোর আগে অভিভাবককে জানাও। পিন বা পাসওয়ার্ড আমরা কখনো চাই না।</p><button class="btn go">তথ্য পাঠাও</button><p id="gm" role="status"></p></form><p><button class="lnk" id="gx">অন্য Gmail দিয়ে লগ ইন করো</button></p>`);
  $('gx').onclick = async () => { const f = await QS.auth(); await f.signOut(f.a) };
  $('gf').onsubmit = async e => { e.preventDefault(); const b = $('gf').querySelector('button'); b.disabled = true; $('gm').textContent = 'পাঠানো হচ্ছে…'; try { await L.setDoc(ref, { uid: u.uid, email: u.email, name: $('o1').value.trim(), phone: $('o2').value.trim(), trx: $('o3').value.trim().toUpperCase(), ch: 'ssc-' + n, status: 'new', at: L.serverTimestamp() }); Book.chapter(n, part) } catch { b.disabled = false; $('gm').textContent = 'পাঠানো যায়নি। ইন্টারনেট দেখে আবার চাপো।' } } }
/* পেজের পেছনে হালকা করে পাঠকের নাম */
let label = ''; const mark = (a, b) => label = [a, b].filter(Boolean).join('  ·  ').replace('  ·  ', ', ');
const stamp = () => { const s = E(label), w = Math.max(420, label.length * 13); $('chx').style.setProperty('--who', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='260'><text x='50%' y='50%' text-anchor='middle' transform='rotate(-14 ${w / 2} 130)' font-family='sans-serif' font-size='18' fill='#8a94a8' fill-opacity='.34'>${s}</text></svg>`)}")`); $('chx').classList.add('who-bg') };

/* ---------- মালিকের পেজ ---------- */
const RULES = m => `rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    function signedIn() { return request.auth != null; }
    function owner() {
      return signedIn() && request.auth.token.email_verified == true
        && request.auth.token.email == '${m}';
    }
    function goodOrder(id) {
      let d = request.resource.data;
      return signedIn()
        && d.keys().hasOnly(['uid', 'email', 'name', 'phone', 'trx', 'ch', 'status', 'at'])
        && d.uid == request.auth.uid
        && d.email == request.auth.token.email
        && d.status == 'new'
        && d.at == request.time
        && d.ch is string && id == request.auth.uid + '__' + d.ch
        && d.name is string && d.name.size() >= 2 && d.name.size() <= 60
        && d.phone is string && d.phone.matches('01[3-9][0-9]{8}')
        && d.trx is string && d.trx.size() >= 6 && d.trx.size() <= 30;
    }
    match /chapters/{ch} {
      allow read: if owner() || (signedIn()
        && get(/databases/$(db)/documents/orders/$(request.auth.uid + '__' + ch)).data.status == 'ok');
      allow write: if owner();
    }
    match /orders/{id} {
      allow get: if owner() || (signedIn() && id.matches(request.auth.uid + '__.*'));
      allow list, delete: if owner();
      allow create: if goodOrder(id);
      allow update: if owner() || (resource.data.status == 'no' && goodOrder(id));
    }
  }
}
`;
async function admin() { const box = $('adm'); box.innerHTML = '<p>খুলছে…</p>'; if (!QS.ready) { box.innerHTML = '<p>data.js-এ LOGIN পূরণ করা নেই।</p>'; return }
  let u; try { u = await user() } catch { box.innerHTML = '<p>Firebase-এ পৌঁছানো গেল না। ইন্টারনেট দেখে পেজটা আবার খোলো।</p>'; return }
  if (!u) { box.innerHTML = '<p>মালিকের Gmail দিয়ে লগ ইন করো।</p><p><button class="btn go" id="al">Google দিয়ে লগ ইন করো</button></p><p id="am" role="status"></p>'; $('al').onclick = () => QS.login(t => $('am') && ($('am').textContent = t)); return }
  let L, all; try { L = await db(); const s = await L.getDocs(L.query(L.collection(L.db, 'orders'), L.orderBy('at', 'desc'), L.limit(500))); all = s.docs.map(d => ({ id: d.id, ...d.data() })) } catch (e) { if (!denied(e)) { box.innerHTML = '<p>তথ্য আনা গেল না। ইন্টারনেট দেখে আবার খোলো।</p>'; return }
    box.innerHTML = `<h2 class="sub">প্রথমবারের সেটআপ</h2><p>এই পেজ শুধু সাইটের মালিকের জন্য। তুমি মালিক হলে নিচের নিয়মগুলো Firebase-এ বসাও। তোমার Gmail (<b>${E(u.email)}</b>) এর ভেতরে বসানো আছে।</p><ol><li><b>কপি করো</b> চাপো।</li><li>Firebase-এ <b>Firestore → Rules</b> ট্যাব খোলো।</li><li>ওখানকার সব লেখা মুছে এটা পেস্ট করো, তারপর <b>Publish</b> চাপো।</li><li>মিনিটখানেক পর এই পেজ আবার খোলো।</li></ol><p class="acts"><button class="btn go" id="cp">কপি করো</button><button class="btn" id="ag">আবার দেখো</button></p><textarea id="rl" readonly rows="14" spellcheck="false" aria-label="Firestore নিয়ম"></textarea>`; $('rl').value = RULES(u.email); $('cp').onclick = async () => { try { await navigator.clipboard.writeText($('rl').value) } catch { $('rl').select(); document.execCommand('copy') } $('cp').textContent = 'কপি হয়েছে' }; $('ag').onclick = admin; return }
  try { localStorage.qsAdmin = u.uid } catch { }
  const seen = {}; all.forEach(o => (seen[o.trx] ??= new Set).add(o.uid)); const day = o => { try { return o.at.toDate().toLocaleString('bn-BD', { dateStyle: 'medium', timeStyle: 'short' }) } catch { return '' } }, nm = ch => { const c = SSC[ch.slice(4) - 1]; return c ? 'SSC: ' + c.bn : ch }, by = s => all.filter(o => o.status === s);
  const row = o => `<div class="ord" data-id="${E(o.id)}"><div><b>${E(o.name)}</b> <span>${E(o.phone)}</span><br>${E(o.email)}<br>${E(nm(o.ch))}, TrxID <b>${E(o.trx)}</b>${seen[o.trx].size > 1 ? '<br><em>সাবধান: এই TrxID একাধিক জন দিয়েছে</em>' : ''}<br><small>${day(o)}</small></div><div class="acts">${o.status !== 'ok' ? '<button class="btn go" data-s="ok">অনুমোদন দাও</button>' : `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/88${E(o.phone)}?text=${encodeURIComponent('তোমার অধ্যায় খুলে গেছে। এই Gmail দিয়ে লগ ইন করে পড়ো: ' + o.email + '\n' + location.origin + location.pathname + '#' + o.ch)}">WhatsApp-এ জানাও</a>`}${o.status !== 'no' ? `<button class="btn" data-s="no">${o.status === 'ok' ? 'বন্ধ করো' : 'মেলেনি'}</button>` : ''}</div></div>`;
  const sec = (t, s, e) => `<h2 class="sub">${t} (${by(s).length})</h2>${by(s).map(row).join('') || `<p>${e}</p>`}`;
  box.innerHTML = `${sec('নতুন অর্ডার', 'new', 'এখন নতুন কোনো অর্ডার নেই।')}<p class="acts" style="margin-top:20px"><button class="btn" id="ag">আবার দেখো</button></p>${sec('অনুমোদিত ছাত্র', 'ok', 'এখনো কেউ নেই।')}${by('no').length ? sec('বাতিল বা বন্ধ', 'no', '') : ''}<h2 class="sub">অধ্যায় তোলা</h2><p>অধ্যায়ের <b>.qsb</b> ফাইলটা এখানে দাও। নতুন ভার্সন এলে একইভাবে আবার দিলেই হবে।</p><p><input type="file" id="up" accept=".qsb" aria-label="অধ্যায়ের ফাইল"></p><p id="um" role="status"></p>`;
  $('ag').onclick = admin; box.querySelectorAll('[data-s]').forEach(b => b.onclick = async () => { const s = b.dataset.s, r = b.closest('.ord'); if (s === 'no' && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'নিশ্চিত? আবার চাপো'; return } r.querySelectorAll('button').forEach(x => x.disabled = true); try { await L.updateDoc(L.doc(L.db, 'orders', r.dataset.id), { status: s }); admin() } catch { r.querySelectorAll('button').forEach(x => x.disabled = false); b.textContent = 'হয়নি, আবার চাপো' } });
  $('up').onchange = async e => { const f = e.target.files[0], m = $('um'); if (!f) return; m.textContent = 'উঠছে…'; let j; try { j = JSON.parse(await f.text()); if (!/^ssc-\d+$/.test(j.ch) || !(await un(j.d)).includes('BOOK[')) throw 0 } catch { m.textContent = 'এটা ঠিক ফাইল নয়। নামের শেষে .qsb থাকা ফাইলটা দাও।'; return } try { await L.setDoc(L.doc(L.db, 'chapters', j.ch), { d: j.d, at: L.serverTimestamp() }); m.textContent = nm(j.ch) + ' উঠে গেছে।' } catch { m.textContent = 'ওঠেনি। ইন্টারনেট দেখে আবার দাও।' } } }
const changed = () => { if (/^#ssc-\d+/.test(location.hash) && here) { if (!$('chx').querySelector('.sim')) Book.chapter(...here); else if (!QS.me()) { Book.forget(); Book.chapter(...here) } } if (location.hash === '#admin') admin() };
return { open, stamp, admin, changed, RULES } })();
