/* পেইড অধ্যায়: লগইন, অর্ডার, অনুমোদন আর মালিকের পেজ (#admin)।
   পেইড লেখা এই সাইটের কোনো ফাইলে নেই। Firebase থেকে আসে, শুধু অনুমোদিত ছাত্রের কাছে। */
const Access = (() => {
const $ = i => document.getElementById(i), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), V = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js';
let FS = null, timer = 0, turn = 0, here = null;
const db = () => FS ??= Promise.all([import(V), QS.auth()]).then(([L, f]) => ({ ...L, db: L.getFirestore(f.app) })).catch(e => { FS = null; throw e });
const user = async () => { const f = await QS.auth(); await f.a.authStateReady(); return f.a.currentUser };
const denied = e => /permission-denied/.test(String(e && e.code)), fbk = t => `<a href="${E(LINKS.page)}" target="_blank" rel="noopener">${t}</a>`;
const un = async s => new Response(new Blob([Uint8Array.from(atob(s), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2.5"/></svg>';
const gate = h => { $('chn').innerHTML = ''; $('chx').classList.remove('who-bg'); $('chx').innerHTML = `<div class="gate">${LOCK}${h}</div>` };
const ALL = 'ssc-all', done = () => SSC.filter(c => c.paid || c.file).length, bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const ask = () => SSC_ALL.price && SSC.every(c => !c.paid || c.price) ? '' : `<p>দাম জানতে আমাদের ${fbk('Facebook পেজে')} নক দাও।</p>`;
const cost = p => p ? `, <b>${E(p)}</b>` : '';
const offer = c => `<ul>${c ? `<li>শুধু এই অধ্যায়${cost(c.price)}</li>` : ''}<li>পুরো বই একসাথে, ${bn(SSC.length)} অধ্যায়${cost(SSC_ALL.price)}। এখন ${bn(done())}টা তৈরি, বাকিগুলো বের হলেই পাবে।</li></ul>${ask()}`;

const nm = ch => { if (ch === ALL) return 'SSC: পুরো বই'; const c = SSC[ch.slice(4) - 1]; return c ? 'SSC: ' + c.bn : ch };

/* ---------- ছাত্রের দিক ---------- */
async function open(n, part) { const all = n === 'all', c = all ? null : SSC[n - 1], ch = 'ssc-' + n, me = ++turn; let okd = false; clearTimeout(timer); here = [n, part]; const mine = () => me === turn && location.hash.startsWith('#' + ch);
  if (!QS.ready) { gate('<h2>শীঘ্রই আসছে</h2><p>এই অধ্যায় কেনার ব্যবস্থা তৈরি হচ্ছে।</p>'); return null }
  try { const u = await user(); if (!mine()) return null;
    if (!u) { gate(`<h2>${all ? 'পুরো বই একসাথে' : 'এই অধ্যায়টা পেইড'}</h2>${all ? '' : `<p>${E(c.about || '')}</p>`}${offer(c)}<p>কিনতে চাইলে বা আগে কিনে থাকলে, Google দিয়ে লগ ইন করো। যে Gmail দিয়ে কিনবে, শুধু সেই Gmail-এই খুলবে।</p><p><button class="btn go" id="gl">Google দিয়ে লগ ইন করো</button></p><p id="gm" role="status"></p>`); $('gl').onclick = () => QS.login(t => $('gm') && ($('gm').textContent = t)); return null }
    const L = await db(); let o = null, boss = false; try { boss = localStorage.qsAdmin === u.uid } catch { }
    const S = (await Promise.all([...new Set([ch, ALL])].map(k => L.getDoc(L.doc(L.db, 'orders', u.uid + '__' + k))))).filter(s => s.exists()).map(s => s.data()); o = S.find(x => x.status === 'ok') || S.find(x => x.status === 'new') || S[0] || null; if (!mine()) return null;
    if (all && o?.status === 'ok') { gate('<h2>পুরো বইটা তোমার</h2><p>তৈরি সব অধ্যায় এই Gmail-এ খোলা। নতুন অধ্যায় বের হলে সেটাও নিজে থেকে পাবে।</p><p><a class="btn go" href="#ssc">অধ্যায় বেছে নাও</a></p>'); return null }
    if (!all && (boss || o?.status === 'ok')) { okd = o?.status === 'ok'; const d = await L.getDoc(L.doc(L.db, 'chapters', ch)); if (!mine()) return null; if (!d.exists()) { gate('<h2>একটু অপেক্ষা করো</h2><p>অধ্যায়টার লেখা এখনো তোলা হয়নি। পরে আবার এসো।</p>'); return null } mark(o?.name || u.displayName || '', u.email); return await un(d.data().d) }
    if (o?.status === 'new') { gate(`<h2>যাচাই চলছে</h2><p>তোমার তথ্য পেয়েছি, টাকা মিলিয়ে দেখা হচ্ছে। <b>২৪ ঘণ্টার মধ্যে</b> খুলে যাবে, আর নিচের Gmail-এ জানানো হবে।</p><p>কিনছ: <b>${E(nm(o.ch))}</b><br>Gmail: <b>${E(u.email)}</b><br>Transaction ID: <b>${E(o.trx)}</b></p><p class="acts"><button class="btn go" id="gr">আবার দেখো</button><a class="btn" target="_blank" rel="noopener" href="${E(LINKS.page)}">Facebook পেজে নক দাও</a></p><p class="small">মেইল না পেলে Spam ঘরটাও দেখো। ২৪ ঘণ্টা পেরিয়ে গেলে পেজে মেসেজ দাও, সাথে Transaction ID-টা লিখে দিও।</p>`); const again = () => { if (location.hash.startsWith('#' + ch)) Book.chapter(n, part) }; $('gr').onclick = again; timer = setTimeout(again, 45000); return null }
    form(n, part, c, u, L, o); return null
  } catch (e) { if (mine()) { gate(`<h2>খোলা গেল না</h2><p>${denied(e) ? (okd ? `তোমার কেনা অনুমোদিত আছে, কিন্তু আমাদের দিকে একটা সেটিং বাকি। ${fbk('Facebook পেজে')} একবার জানাও, আবার টাকা দিতে হবে না।` : 'এই Gmail-এ অধ্যায়টা খোলার অনুমতি নেই।') : 'ইন্টারনেট দেখে আবার চেষ্টা করো।'}</p><p><button class="btn go" id="gr">আবার চেষ্টা করো</button></p>`); $('gr').onclick = () => Book.chapter(n, part) } return null } }
function form(n, part, c, u, L, o) { gate(`<h2>${o ? 'তথ্যটা মেলেনি' : 'কেনো'}</h2>${o ? '<p>এই Transaction ID দিয়ে টাকা পাওয়া যায়নি, বা অনুমতিটা বন্ধ করা হয়েছে। ঠিক তথ্য দিয়ে আবার পাঠাও।</p>' : ''}${ask()}<ol><li>${PAY ? `বিকাশ বা নগদে <b>${E(PAY)}</b> নম্বরে` : `${fbk('Facebook পেজে')} নক দিয়ে বিকাশ বা নগদ নম্বর নাও, তারপর সেই নম্বরে`} <b>সেন্ড মানি</b> করো।</li><li>নিচের ঘরগুলো পূরণ করে পাঠাও।</li><li>টাকা মিলিয়ে দেখে <b>২৪ ঘণ্টার মধ্যে</b> খুলে দেওয়া হবে, আর তোমার Gmail-এ জানানো হবে।</li></ol><p class="small">পিন বা পাসওয়ার্ড কাউকে দিও না, আমরা কখনো চাই না। বয়স ১৮-র কম হলে টাকা পাঠানোর আগে অভিভাবককে জানাও। কোনো সমস্যা হলে আমাদের ${fbk('Facebook পেজে')} নক দাও।</p>
  <form id="gf"><fieldset><legend>কী কিনবে</legend>${c ? `<label class="op"><input type="radio" name="k" value="ssc-${n}"${o?.ch === ALL ? '' : ' checked'}><span>শুধু এই অধ্যায়: ${E(c.bn)}${cost(c.price)}</span></label>` : ''}<label class="op"><input type="radio" name="k" value="${ALL}"${!c || o?.ch === ALL ? ' checked' : ''}><span>পুরো বই একসাথে, ${bn(SSC.length)} অধ্যায়${cost(SSC_ALL.price)}<small>এখন ${bn(done())}টা তৈরি, বাকিগুলো বের হলেই পাবে</small></span></label></fieldset><label for="o1">নাম</label><input id="o1" required minlength="2" maxlength="60" autocomplete="name" value="${E(o?.name || u.displayName)}"><label for="o2">মোবাইল নম্বর</label><input id="o2" required inputmode="numeric" pattern="01[3-9][0-9]{8}" maxlength="11" placeholder="01XXXXXXXXX" title="১১ সংখ্যার নম্বর, যেমন 01XXXXXXXXX" autocomplete="tel-national" value="${E(o?.phone)}"><label for="o3">Transaction ID</label><input id="o3" required minlength="6" maxlength="30" autocomplete="off" spellcheck="false"><p class="small">খুলবে শুধু এই Gmail-এ: <b>${E(u.email)}</b>। বয়স ১৮-র কম হলে টাকা পাঠানোর আগে অভিভাবককে জানাও। পিন বা পাসওয়ার্ড আমরা কখনো চাই না।</p><button class="btn go">তথ্য পাঠাও</button><p id="gm" role="status"></p></form><p><button class="lnk" id="gx">অন্য Gmail দিয়ে লগ ইন করো</button></p>`);
  $('gx').onclick = async () => { const f = await QS.auth(); await f.signOut(f.a) };
  $('gf').onsubmit = async e => { e.preventDefault(); const b = $('gf').querySelector('button'); b.disabled = true; $('gm').textContent = 'পাঠানো হচ্ছে…'; try { const ch = $('gf').elements.k.value; await L.setDoc(L.doc(L.db, 'orders', u.uid + '__' + ch), { uid: u.uid, email: u.email, name: $('o1').value.trim(), phone: $('o2').value.trim(), trx: $('o3').value.trim().toUpperCase(), ch, status: 'new', at: L.serverTimestamp() }); Book.chapter(n, part) } catch { b.disabled = false; $('gm').textContent = 'পাঠানো যায়নি। ইন্টারনেট দেখে আবার চাপো।' } } }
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
        && d.ch is string && d.ch.matches('ssc-([0-9]+|all)')
        && id == request.auth.uid + '__' + d.ch
        && d.name is string && d.name.size() >= 2 && d.name.size() <= 60
        && d.phone is string && d.phone.matches('01[3-9][0-9]{8}')
        && d.trx is string && d.trx.size() >= 6 && d.trx.size() <= 30;
    }
    function paid(item) {
      let id = request.auth.uid + '__' + item;
      return exists(/databases/$(db)/documents/orders/$(id))
        && get(/databases/$(db)/documents/orders/$(id)).data.status == 'ok';
    }
    match /version/{v} {
      allow get: if v == 'r3';
    }
    function goodEntry(id) {
      let d = request.resource.data;
      let c = get(/databases/$(db)/documents/contests/$(d.c)).data;
      return signedIn()
        && d.keys().hasOnly(['uid', 'email', 'name', 'cls', 'inst', 'show', 'c', 'pick', 'at'])
        && d.uid == request.auth.uid
        && d.email == request.auth.token.email
        && d.at == request.time
        && id == request.auth.uid + '__' + d.c
        && d.name is string && d.name.size() >= 2 && d.name.size() <= 60
        && d.cls is string && d.cls.size() >= 1 && d.cls.size() <= 40
        && d.inst is string && d.inst.size() >= 2 && d.inst.size() <= 100
        && d.show is bool
        && d.pick is list && d.pick.size() == c.n
        && request.time >= c.start && request.time < c.end;
    }
    match /contests/{c} {
      allow get: if owner() || request.time >= resource.data.start;
      allow write: if owner();
    }
    match /contestkeys/{c} {
      allow get: if owner() || request.time >= resource.data.end;
      allow write: if owner();
    }
    match /contestresults/{c} {
      allow get: if true;
      allow write: if owner();
    }
    match /entries/{id} {
      allow get: if owner() || (signedIn() && id.matches(request.auth.uid + '__.*'));
      allow list, delete: if owner();
      allow create: if goodEntry(id);
    }
    match /chapters/{ch} {
      allow read: if owner() || (signedIn()
        && (paid(ch) || (ch.matches('ssc-[0-9]+') && paid('ssc-all'))));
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
const mailto = o => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(o.email)}&su=${encodeURIComponent('Quantum School: ' + nm(o.ch) + ' খুলে গেছে')}&body=${encodeURIComponent(`প্রিয় ${o.name},\n\nতোমার পেমেন্ট মিলেছে (TrxID ${o.trx})। ${nm(o.ch)} এখন খোলা।\n\nপড়তে এই Gmail দিয়েই লগ ইন করো: ${o.email}\n${location.origin + location.pathname}#${o.ch === ALL ? 'ssc' : o.ch}\n\nকোনো সমস্যা হলে আমাদের Facebook পেজে নক দাও:\n${LINKS.page}\n\nQuantum School`)}`;
async function admin(just) { const box = $('adm'); box.innerHTML = '<p>খুলছে…</p>'; if (!QS.ready) { box.innerHTML = '<p>data.js-এ LOGIN পূরণ করা নেই।</p>'; return }
  let u; try { u = await user() } catch { box.innerHTML = '<p>Firebase-এ পৌঁছানো গেল না। ইন্টারনেট দেখে পেজটা আবার খোলো।</p>'; return }
  if (!u) { box.innerHTML = '<p>মালিকের Gmail দিয়ে লগ ইন করো।</p><p><button class="btn go" id="al">Google দিয়ে লগ ইন করো</button></p><p id="am" role="status"></p>'; $('al').onclick = () => QS.login(t => $('am') && ($('am').textContent = t)); return }
  let L, all; try { L = await db(); const s = await L.getDocs(L.query(L.collection(L.db, 'orders'), L.orderBy('at', 'desc'), L.limit(500))); all = s.docs.map(d => ({ id: d.id, ...d.data() })) } catch (e) { if (!denied(e)) { box.innerHTML = '<p>তথ্য আনা গেল না। ইন্টারনেট দেখে আবার খোলো।</p>'; return }
    box.innerHTML = `<h2 class="sub">প্রথমবারের সেটআপ</h2><p>এই পেজ শুধু সাইটের মালিকের জন্য। তুমি মালিক হলে নিচের নিয়মগুলো Firebase-এ বসাও। তোমার Gmail (<b>${E(u.email)}</b>) এর ভেতরে বসানো আছে।</p><ol><li><b>কপি করো</b> চাপো।</li><li>Firebase-এ <b>Firestore → Rules</b> ট্যাব খোলো।</li><li>ওখানকার সব লেখা মুছে এটা পেস্ট করো, তারপর <b>Publish</b> চাপো।</li><li>মিনিটখানেক পর এই পেজ আবার খোলো।</li></ol><p class="acts"><button class="btn go" id="cp">কপি করো</button><button class="btn" id="ag">আবার দেখো</button></p><textarea id="rl" readonly rows="14" spellcheck="false" aria-label="Firestore নিয়ম"></textarea>`; $('rl').value = RULES(u.email); $('cp').onclick = async () => { try { await navigator.clipboard.writeText($('rl').value) } catch { $('rl').select(); document.execCommand('copy') } $('cp').textContent = 'কপি হয়েছে' }; $('ag').onclick = () => admin(); return }
  try { localStorage.qsAdmin = u.uid } catch { }
  const cur = await L.getDoc(L.doc(L.db, 'version', 'r3')).then(() => true, e => !denied(e));
  const paidCh = SSC.map((c, i) => c.paid ? 'ssc-' + (i + 1) : 0).filter(Boolean), chk = async () => { const st = await Promise.all(paidCh.map(k => L.getDoc(L.doc(L.db, 'chapters', k)).then(d => d.exists() ? 1 : 0, () => -1))); if ($('uc')) $('uc').innerHTML = paidCh.map((k, i) => `<li>অধ্যায় ${SSC[k.slice(4) - 1].n}: ${E(SSC[k.slice(4) - 1].bn)}, <b${st[i] === 1 ? '' : ' style="color:#ff8f7a"'}>${st[i] === 1 ? 'তোলা আছে' : st[i] ? 'দেখা গেল না' : 'তোলা হয়নি'}</b></li>`).join('') };
  const seen = {}; all.forEach(o => (seen[o.trx] ??= new Set).add(o.uid)); const day = o => { try { return o.at.toDate().toLocaleString('bn-BD', { dateStyle: 'medium', timeStyle: 'short' }) } catch { return '' } }, by = s => all.filter(o => o.status === s);
  const row = o => `<div class="ord" data-id="${E(o.id)}"><div><b>${E(o.name)}</b> <span>${E(o.phone)}</span><br>${E(o.email)}<br>${E(nm(o.ch))}, TrxID <b>${E(o.trx)}</b>${seen[o.trx].size > 1 ? '<br><em>সাবধান: এই TrxID একাধিক জন দিয়েছে</em>' : ''}<br><small>${day(o)}</small></div><div class="acts">${o.status !== 'ok' ? '<button class="btn go" data-s="ok">অনুমোদন দাও</button>' : `<a class="btn" target="_blank" rel="noopener" href="${E(mailto(o))}">ইমেইলে জানাও</a>`}${o.status !== 'no' ? `<button class="btn" data-s="no">${o.status === 'ok' ? 'বন্ধ করো' : 'মেলেনি'}</button>` : ''}</div></div>`;
  const sec = (t, s, e) => `<h2 class="sub">${t} (${by(s).length})</h2>${by(s).map(row).join('') || `<p>${e}</p>`}`;
  const J = just && all.find(o => o.id === just);
  box.innerHTML = `${cur ? '' : `<div class="gate" id="oldr" style="margin:0 0 36px"><h2>Firebase-এর নিয়ম পুরোনো</h2><p>এজন্য <b>পুরো বই কেনা ছাত্ররা অধ্যায় খুলতে পারছে না</b>। একবার ঠিক করলেই সবার খুলে যাবে।</p><ol><li>নিচের <b>নিয়ম কপি করো</b> চাপো।</li><li><b>Firebase খোলো</b> চাপো। Rules-এর লেখার ঘর আসবে।</li><li>ঘরে ক্লিক করে <b>Ctrl + A</b>, তারপর <b>Ctrl + V</b> চাপো।</li><li><b>Publish</b> চাপো।</li><li>এক মিনিট পর এখানে এসে <b>আবার দেখো</b> চাপো। এই বাক্সটা চলে গেলে কাজ শেষ।</li></ol><p class="acts"><button class="btn go" data-cp>নিয়ম কপি করো</button><a class="btn" target="_blank" rel="noopener" href="https://console.firebase.google.com/project/${E(LOGIN.projectId)}/firestore/rules">Firebase খোলো</a><button class="btn" id="ag2">আবার দেখো</button></p></div>`}${J ? `<div class="ord" id="jm" role="status"><div><b>${E(J.name)}-কে অনুমোদন দেওয়া হয়েছে।</b><br>এখন মেইলে জানিয়ে দাও। চিঠি লেখা আছে, Gmail খুললে শুধু Send চাপো।</div><div class="acts"><a class="btn go" target="_blank" rel="noopener" href="${E(mailto(J))}">মেইল পাঠাও</a></div></div>` : ''}${sec('নতুন অর্ডার', 'new', 'এখন নতুন কোনো অর্ডার নেই।')}<p class="acts" style="margin-top:20px"><button class="btn" id="ag">আবার দেখো</button></p>${sec('অনুমোদিত ছাত্র', 'ok', 'এখনো কেউ নেই।')}${by('no').length ? sec('বাতিল বা বন্ধ', 'no', '') : ''}<h2 class="sub">ফাইল তোলা</h2><p>অধ্যায় বা কনটেস্টের <b>.qsb</b> ফাইল এখানে দাও, কয়েকটা একসাথেও দেওয়া যায়। নতুন ভার্সন এলে একইভাবে আবার দিলেই হবে।</p><ul id="uc"><li>দেখা হচ্ছে…</li></ul><p><input type="file" id="up" multiple accept=".qsb" aria-label="অধ্যায়ের ফাইল"></p><p id="um" role="status"></p><div id="ac"></div><h2 class="sub">Firestore নিয়ম</h2><p>সাইট আপডেটের পর নিয়ম বদলাতে বললে এখান থেকে কপি করে Firebase-এর Firestore → Rules-এ বসাও, তারপর Publish চাপো।</p><p><button class="btn" data-cp>নিয়ম কপি করো</button></p>`; chk(); if ($('ag2')) $('ag2').onclick = () => admin();
  box.querySelectorAll('[data-cp]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(RULES(u.email)); b.textContent = 'কপি হয়েছে' } catch { const t = document.createElement('textarea'); t.value = RULES(u.email); document.body.append(t); t.select(); b.textContent = document.execCommand('copy') ? 'কপি হয়েছে' : 'কপি হয়নি'; t.remove() } });
  Contest.admin($('ac'), L); $('ag').onclick = () => admin(); box.querySelectorAll('[data-s]').forEach(b => b.onclick = async () => { const s = b.dataset.s, r = b.closest('.ord'); if (s === 'no' && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'নিশ্চিত? আবার চাপো'; return } r.querySelectorAll('button').forEach(x => x.disabled = true); try { await L.updateDoc(L.doc(L.db, 'orders', r.dataset.id), { status: s }); await admin(s === 'ok' ? r.dataset.id : null); $('jm')?.scrollIntoView({ block: 'center' }) } catch { r.querySelectorAll('button').forEach(x => x.disabled = false); b.textContent = 'হয়নি, আবার চাপো' } });
  const put1 = async (f, m) => { m.textContent = 'উঠছে…'; let j; try { j = JSON.parse(await f.text()); if (j.contest) { const go = await Contest.upload(j, L); try { m.textContent = await go() + ' উঠে গেছে।'; $('ac').innerHTML = ''; Contest.admin($('ac'), L) } catch (x) { m.textContent = denied(x) ? 'ওঠেনি। আগে নিচের নতুন নিয়মটা Firebase-এ বসাও, তারপর আবার দাও।' : 'ওঠেনি। ইন্টারনেট দেখে আবার দাও।' } return } if (!/^ssc-\d+$/.test(j.ch) || !(await un(j.d)).includes('BOOK[')) throw 0 } catch { m.textContent = 'এটা ঠিক ফাইল নয়। নামের শেষে .qsb থাকা ফাইলটা দাও।'; return } try { await L.setDoc(L.doc(L.db, 'chapters', j.ch), { d: j.d, at: L.serverTimestamp() }); m.textContent = nm(j.ch) + ' উঠে গেছে।' } catch { m.textContent = 'ওঠেনি। ইন্টারনেট দেখে আবার দাও।' } };
  $('up').onchange = async e => { const fs = [...e.target.files]; $('um').innerHTML = ''; for (const f of fs) { const p = document.createElement('span'); p.style.display = 'block'; $('um').append(p); await put1(f, p) } e.target.value = ''; chk() } }
const changed = () => { if (/^#ssc-(\d+|all)/.test(location.hash) && here) { if (!$('chx').querySelector('.sim')) Book.chapter(...here); else if (!QS.me()) { Book.forget(); Book.chapter(...here) } } if (location.hash === '#admin') admin() };
return { open, stamp, admin, changed, RULES, db, user, un, denied } })();
