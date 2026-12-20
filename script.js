/* ================= DATA ================= */
const WEDDING_TIME = new Date("2027-01-27T20:00:00+05:30").getTime();
const SCENE_DURATIONS = [6500, 6500, 7000, 8000, 8000, 10500, 9000, 7000, 8000, 0]; // 0 = last scene stays

/* ================= Language (हिंदी / English) ================= */
const EN = {
  ganesh: "|| Shri Ganeshaya Namah ||",
  shubhVivah: "Shubh Vivah",
  grace: "With the infinite grace of God<br>and the blessings of our elders",
  invite: "we cordially invite you and your family",
  groom: "Vishwajeet", groomAlt: "",
  weds: "weds",
  bride: "Chandrika", brideAlt: "",
  shlok1: "Mangalam Bhagavan Vishnuh, Mangalam Garudadhwajah.",
  shlok2: "Mangalam Pundarikakshah, Mangalaya Tano Harih.",
  date: "🗓️ 27 January 2027 · Wednesday",
  devLine: "Life was written in code,<br>now it will <b>compile</b> with love 💻❤️",
  famBrideName: "Chandrika", famBrideDO: "D/O –",
  famBrideParents: "Mrs. Jaminibala Das<br>Mr. Dibyendu Giri",
  famGroomName: "Vishwajeet", famGroomSO: "S/O –",
  famGroomParents: "Mrs. Ramsomari Devi<br>Mr. Siddhinath Choudhary",
  poem1:"Like gentle moonlight, <b>Chandrika</b> has come,",
  poem2: "bringing a new glow to <b>Vishwajeet</b>'s life;",
  poem3: "seven vows will bind them for seven lifetimes —",
  poem4: "do come and bless the new husband & wife ||",
  events: "Wedding Ceremonies",
  d27h: "27.01.2027 · Wednesday", eHaldi: "Haldi Ceremony",
  d27: "27.01.2027 · Wednesday", e27: "Wedding Ceremony (Night)",
  d31: "27.01.2027 · Wednesday", e31: "Dinner (Pritibhoj)",
  e31sub: "From 7 PM · At our residence<br>Village + Post - Nuapadhi<br>P.S. - Remuna, Dist. - Balasore, Odisha",
  bhojMap: "📍 Dinner Map",
  venue: "Wedding Venue",
  venueName: "Baladev Temple",
  venuePlace: "Nuapadhi, Balasore, Odisha",
  sender: "Invited by",
  senderName: "Jaminibala Das",
  address: "Village + Post - Nuapadhi<br>P.S. - Remuna, Dist. - Balasore, Odisha",
  venueBtn: "📍 Wedding Venue",
  bhojBtn: "📍 Dinner (27 Jan)",
  share: "📤 Share",
  replay: "↻ Replay",
  presence: "Your presence will be our honour 🙏",
  invTitle: "Invitation", invSub: "For You",
  tap: "▶ Tap to open the invitation<small>Tap to open · 🔊 sound on</small>",
};
/* Odia (ଓଡ଼ିଆ) text. Keys match the data-i18n attributes in index.html. */
const OD = {
  ganesh: "॥ ଶ୍ରୀ ଗଣେଶାୟ ନମଃ ॥",
  shubhVivah: "ଶୁଭ ବିବାହ",
  grace: "ଭଗବାନଙ୍କ ଅସୀମ କୃପା ଏବଂ<br>ବଡ଼ମାନଙ୍କ ଆଶୀର୍ବାଦରେ",
  invite: "ଆପଣଙ୍କୁ ସପରିବାର ସାଦର ନିମନ୍ତ୍ରଣ କରୁଛୁ",
  groom: "ବିଶ୍ୱା", groomAlt: "Vishwajeet",
  weds: "ସଙ୍ଗେ",
  bride: "ମାମୁନ", brideAlt: "Chandrika",
  date: "🗓️ 27 ଜାନୁଆରୀ 2027 · ବୁଧବାର",
  devLine: "କୋଡ୍‌ରେ ଲେଖା ହୋଇଥିଲା ଜୀବନ,<br>ଏବେ ପ୍ରେମରେ <b>compile</b> ହେବ 💻❤️",
  poem1: "ଚାଂଦର ଜ୍ୟୋତ୍ସ୍ନା ପରି <b>ମାମୁନ</b> ଆସିଛନ୍ତି,",
  poem2: "<b>ବିଶ୍ୱା</b>ଙ୍କ ଜୀବନରେ ନୂଆ ଆଲୋକ ଆଣିଛନ୍ତି ।",
  poem3: "ସାତ ଫେରାରେ ବନ୍ଧା ହେବେ, ସାତ ଜନ୍ମର ସାଥୀ,",
  poem4: "ଆସନ୍ତୁ ଆଶୀର୍ବାଦ ଦିଅନ୍ତୁ, ମସ୍ତକେ ରଖନ୍ତୁ ହାତ ॥",
  shlok1: "ମଙ୍ଗଳଂ ଭଗବାନ ବିଷ୍ଣୁଃ, ମଙ୍ଗଳଂ ଗରୁଡ଼ଧ୍ୱଜଃ ।",
  shlok2: "ମଙ୍ଗଳଂ ପୁଣ୍ଡରୀକାକ୍ଷଃ, ମଙ୍ଗଳାୟ ତନୋ ହରିଃ ॥",
  events: "ମାଙ୍ଗଳିକ କାର୍ଯ୍ୟକ୍ରମ",
  d27h: "27.01.2027 · ବୁଧବାର", eHaldi: "ହଳଦି",
  d27: "27.01.2027 · ବୁଧବାର", e27: "ରାତ୍ରିରେ ଶୁଭ ବିବାହ",
  d31: "27.01.2027 · ବୁଧବାର", e31: "ଭୋଜି (Dinner)",
  e31sub: "ସନ୍ଧ୍ୟା 7 ଟାରୁ · ଆମ ବାସଭବନରେ<br>ଗ୍ରାମ + ପୋଷ୍ଟ - ନୂଆପଢ଼ି<br>ଥାନା - ରେମୁଣା, ଜିଲ୍ଲା - ବାଲେଶ୍ୱର, ଓଡ଼ିଶା",
  bhojMap: "📍 ଭୋଜିର ମ୍ୟାପ",
  venue: "ବିବାହ ସ୍ଥଳ",
  venueName: "ବଳଦେବ ମନ୍ଦିର",
  venuePlace: "ନୂଆପଢ଼ି, ବାଲେଶ୍ୱର, ଓଡ଼ିଶା",
  sender: "ପ୍ରେରକ",
  senderName: "ଜାମିନୀବାଳା ଦାସ",
  address: "ଗ୍ରାମ + ପୋଷ୍ଟ - ନୂଆପଢ଼ି<br>ଥାନା - ରେମୁଣା, ଜିଲ୍ଲା - ବାଲେଶ୍ୱର, ଓଡ଼ିଶା",
  venueBtn: "📍 ବିବାହ ସ୍ଥଳ",
  bhojBtn: "📍 ଭୋଜି (27 ଜାନୁଆରୀ)",
  share: "📤 ଶେୟାର୍ କରନ୍ତୁ",
  replay: "↻ ପୁଣି ଦେଖନ୍ତୁ",
  presence: "ଆପଣଙ୍କ ଉପସ୍ଥିତି ଆମ ପାଇଁ ସୌଭାଗ୍ୟ ହେବ 🙏",
  invTitle: "ନିମନ୍ତ୍ରଣ", invSub: "ଆପଣଙ୍କ ପାଇଁ",
  tap: "▶ ନିମନ୍ତ୍ରଣ ଦେଖିବାକୁ ଟାପ୍ କରନ୍ତୁ<small>ଖୋଲିବାକୁ ଟାପ୍ କରନ୍ତୁ · 🔊 ସାଉଣ୍ଡ ଅନ୍</small>",
  famBrideName: "ମାମୁନ", famBrideDO: "ଝିଅ –",
  famBrideParents: "ଶ୍ରୀମତୀ ଜାମିନୀବାଳା ଦାସ<br>ଶ୍ରୀ ଦିବ୍ୟେନ୍ଦୁ ଗିରି",
  famGroomName: "ବିଶ୍ୱା", famGroomSO: "ପୁଅ –",
  famGroomParents: "ଶ୍ରୀମତୀ ରାମସୋମାରୀ ଦେବୀ<br>ଶ୍ରୀ ସିଦ୍ଧନାଥ ଚୌଧୁରୀ",
};
// Default markup from index.html, used only as a fallback for keys missing above
const HI = {};
document.querySelectorAll("[data-i18n]").forEach(el => HI[el.dataset.i18n] = el.innerHTML);

const params = new URLSearchParams(location.search);
const guest = params.get("name");
let lang = params.get("lang");
if (!lang) { try { lang = localStorage.getItem("lang"); } catch (e) {} }
if (lang !== "en") lang = "od";
const T = (od, en) => lang === "en" ? en : od;

function setLang(l) {
  lang = l;
  document.documentElement.lang = l === "en" ? "en" : "or";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = l === "en" ? (EN[k] ?? HI[k]) : (OD[k] ?? HI[k]);
  });
  if (guest) {
    const g = T(`ଶ୍ରଦ୍ଧେୟ ${guest}`, `Dear ${guest}`);
    document.getElementById("guestLine").textContent = g;
    document.querySelector(".guest-name").textContent = g;
  }
  document.getElementById("langBtn").textContent = T("EN", "ଓଡ଼ିଆ");
  document.querySelectorAll(".lang-pick button").forEach(b => b.classList.toggle("on", b.dataset.lang === l));
  if (typeof tick === "function") tick();
  try { localStorage.setItem("lang", l); } catch (e) {}
}
document.querySelectorAll(".lang-pick button").forEach(b =>
  b.addEventListener("click", e => { e.stopPropagation(); setLang(b.dataset.lang); }));
document.getElementById("langBtn").addEventListener("click", () => setLang(lang === "en" ? "od" : "en"));

/* ================= Background art ================= */
(function buildMandala() {
  const svg = document.getElementById("mandala");
  let s = "";
  const ring = (n, r, len, w, op) => {
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      s += `<ellipse cx="0" cy="${-r}" rx="${w}" ry="${len}" transform="rotate(${a})" fill="none" stroke="#e6be6a" stroke-width=".6" opacity="${op}"/>`;
    }
  };
  ring(8, 18, 12, 5, 1); ring(16, 40, 14, 5, .9); ring(24, 64, 16, 5, .8); ring(32, 86, 12, 4, .7);
  [10, 30, 54, 78, 98].forEach(r => s += `<circle r="${r}" fill="none" stroke="#e6be6a" stroke-width=".5"/>`);
  svg.innerHTML = s;
})();

(function buildToran() {
  const svg = document.getElementById("toran");
  let s = `<path d="M0 1.2 Q50 6 100 1.2" stroke="#2e7d32" stroke-width=".5" fill="none"/>`;
  const colors = ["#ff9800", "#ffc107", "#ff6f00"];
  for (let i = 0; i <= 50; i++) {
    const x = i * 2, y = 1.2 + 4.8 * (1 - Math.pow((x - 50) / 50, 2));
    s += `<circle cx="${x}" cy="${y}" r="1.15" fill="${colors[i % 3]}"/>`;
    if (i % 5 === 2) { // hanging strings
      const len = 6 + (i % 10 === 2 ? 4 : 0);
      for (let k = 1; k <= len / 1.8; k++)
        s += `<circle cx="${x}" cy="${y + k * 1.7}" r=".85" fill="${colors[(i + k) % 3]}"/>`;
      s += `<path d="M${x} ${y + len + 1.2} l.8 1.6 -.8 1.6 -.8 -1.6z" fill="#2e7d32"/>`;
    }
  }
  svg.innerHTML = s;
})();

/* ================= Particles (sparkles + petals) ================= */
const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");
let W, H, parts = [];
function resize() {
  const r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  W = r.width; H = r.height;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resize); resize();

function spawn(type) {
  if (type === "spark") return { type, x: Math.random() * W, y: H + 10, r: Math.random() * 1.8 + .4,
    vy: -(Math.random() * .6 + .2), vx: (Math.random() - .5) * .3, life: 1, tw: Math.random() * 6 };
  return { type, x: Math.random() * W, y: -20, r: Math.random() * 5 + 4, vy: Math.random() * 1 + .6,
    vx: (Math.random() - .5) * .6, rot: Math.random() * 6, vr: (Math.random() - .5) * .05, life: 1,
    c: ["#f2b8b0", "#e3999a", "#f7d9c4", "#d9a95a"][Math.floor(Math.random() * 4)] };
}
for (let i = 0; i < 50; i++) { const p = spawn("spark"); p.y = Math.random() * H; parts.push(p); }
let petalRate = .03;

function draw() {
  ctx.clearRect(0, 0, W, H);
  if (Math.random() < .35) parts.push(spawn("spark"));
  if (Math.random() < petalRate) parts.push(spawn("petal"));
  parts = parts.filter(p => p.y > -30 && p.y < H + 30 && p.life > 0);
  for (const p of parts) {
    p.x += p.vx; p.y += p.vy;
    if (p.type === "spark") {
      p.tw += .1; p.life -= .0015;
      ctx.globalAlpha = (.5 + .5 * Math.sin(p.tw)) * p.life;
      ctx.fillStyle = "#ffe08a";
      ctx.shadowBlur = 8; ctx.shadowColor = "#ffcc66";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    } else if (p.type === "fw") {
      p.vy += .035; p.vx *= .985; p.vy *= .985; p.life -= .012;
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.fillStyle = p.c; ctx.shadowBlur = 10; ctx.shadowColor = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    } else {
      p.rot += p.vr; p.x += Math.sin(p.y / 40) * .4;
      ctx.globalAlpha = .9; ctx.shadowBlur = 0;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7); ctx.fill();
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  requestAnimationFrame(draw);
}
draw();
function petalBurst(n = 40) { for (let i = 0; i < n; i++) { const p = spawn("petal"); p.y = -Math.random() * H * .5; parts.push(p); } }

// Golden fireworks
function firework(x = W * (.2 + Math.random() * .6), y = H * (.15 + Math.random() * .3)) {
  const colors = ["#ffe08a", "#ffb347", "#ff6f91", "#fff3c4", "#ffd166"];
  const c = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, sp = Math.random() * 3.2 + 1;
    parts.push({ type: "fw", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: Math.random() * 1.6 + .8, life: 1, c });
  }
}
function fireworkShow(times = [600, 1400, 2200, 3000]) { times.forEach(t => setTimeout(() => firework(), t)); }

/* ================= Developer terminal (typing) ================= */
const TERM = [
  ["cmd",  "git checkout -b forever"],
  ["cmd",  "git merge mamun --no-ff"],
  ["ok",   "✔ Merged: Vishwa ❤ Mamun"],
  ["cmd",  "npm run wedding -- --date=27.01.2027"],
  ["info", "🚀 Deploying to Balasore, Odisha..."],
  ["ok",   "✔ Status: Happily ever after ∞"],
];
let termToken = 0;
async function typeTerminal() {
  const my = ++termToken, el = document.getElementById("term");
  const wait = ms => new Promise(r => setTimeout(r, ms));
  el.innerHTML = "<div></div>";
  await wait(1000);
  el.innerHTML = "";
  for (const [type, text] of TERM) {
    if (my !== termToken) return;
    const line = document.createElement("div");
    line.className = "t-" + type;
    el.appendChild(line);
    if (type === "cmd") {
      line.innerHTML = '<span class="ps">$</span> ';
      const span = document.createElement("span");
      line.appendChild(span);
      for (const ch of text) {
        if (my !== termToken) return;
        span.textContent += ch;
        await wait(45);
      }
      await wait(350);
    } else {
      line.textContent = text;
      await wait(550);
    }
  }
  if (my === termToken) el.insertAdjacentHTML("beforeend", '<div><span class="ps">$</span> </div>');
}

/* ================= Music (Web Audio – shankh + bhajan (harmonium, manjira, dholak) + tanpura) ================= */
let ac, master, musicOn = true, musicTimer;
const SA = 261.63; // C4
const ratio = { S: 1, R: 9/8, G: 5/4, P: 3/2, D: 5/3, "S'": 2 };
// Raag-style phrase: [note, beats]
// Raag Bhupali (S R G P D) – aarti / bhajan jaisi saral dhun
const tune = [
  ["G",2],["G",1],["R",1],["S",2],["R",2],
  ["G",2],["P",2],["G",4],
  ["P",2],["D",2],["S'",2],["D",1],["P",1],
  ["G",2],["R",2],["S",4],
];
function startAudio() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.gain.value = .5;
  const rev = ac.createConvolver(); // simple reverb
  const len = ac.sampleRate * 2.5, buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  rev.buffer = buf;
  const wet = ac.createGain(); wet.gain.value = .35;
  master.connect(ac.destination); master.connect(rev); rev.connect(wet); wet.connect(ac.destination);
  shankh(); bell();
  // Shankh ke baad Tirupati song (tirupati.mp3). File na mile to apna bhajan bajega.
  const fallback = () => { drone(); loopTune(); };
  song.play()
    .then(() => {               // gesture ke time unlock kar lo, phir shankh ke baad bajao
      song.pause(); song.currentTime = 0;
      musicTimer = setTimeout(() => song.play().catch(fallback), 3200);
    })
    .catch(() => { musicTimer = setTimeout(fallback, 3200); });
}
const song = document.getElementById("song");
function drone() {
  [SA / 2, SA * 3 / 4].forEach(f => {
    const o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
    o.type = "sine"; o.frequency.value = f;
    lp.type = "lowpass"; lp.frequency.value = 500;
    g.gain.value = .03;
    o.connect(lp); lp.connect(g); g.connect(master); o.start();
  });
}
// Shankh (conch) – shuruaat mein
function shankh() {
  const t = ac.currentTime + .1, dur = 2.8;
  const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
  o.type = "sawtooth"; o2.type = "sawtooth";
  o.frequency.setValueAtTime(SA * .78, t); o.frequency.linearRampToValueAtTime(SA * .84, t + .6);
  o2.frequency.setValueAtTime(SA * .78 * 2.005, t); o2.frequency.linearRampToValueAtTime(SA * .84 * 2.005, t + .6);
  lp.type = "lowpass"; lp.frequency.setValueAtTime(400, t); lp.frequency.linearRampToValueAtTime(1500, t + 1.2); lp.Q.value = 4;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(.12, t + 1);
  g.gain.setValueAtTime(.12, t + dur - .8);
  g.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(master);
  [o, o2].forEach(x => { x.start(t); x.stop(t + dur + .1); });
}
// Harmonium jaisi awaaz – bhajan ki dhun
function harmonium(freq, t, dur) {
  const g = ac.createGain(), lp = ac.createBiquadFilter();
  lp.type = "lowpass"; lp.frequency.value = 1100;
  [freq, freq * 1.004, freq / 2].forEach((f, i) => {
    const o = ac.createOscillator();
    o.type = i === 2 ? "square" : "sawtooth"; o.frequency.value = f;
    const og = ac.createGain(); og.gain.value = i === 2 ? .3 : .5;
    o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + .1);
  });
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(.045, t + .15);
  g.gain.setValueAtTime(.045, t + dur - .2);
  g.gain.linearRampToValueAtTime(0, t + dur);
  lp.connect(g); g.connect(master);
}
// Manjira (chhote jhanjh)
function manjira(t, vol = .05) {
  [2650, 3980].forEach(f => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + .9);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 1);
  });
}
// Dholak ki halki thaap
function dholak(t) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(55, t + .25);
  g.gain.setValueAtTime(.14, t); g.gain.exponentialRampToValueAtTime(.0001, t + .35);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + .4);
}
function bell() {
  if (!ac) return;
  const t = ac.currentTime;
  [1, 2.76, 5.4].forEach((m, i) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = SA * 2 * m; o.type = "sine";
    g.gain.setValueAtTime(.12 / (i + 1), t); g.gain.exponentialRampToValueAtTime(.0001, t + 2.5);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 2.6);
  });
}
function loopTune() {
  const beat = .65, start = ac.currentTime + .3; let t = start;
  for (const [n, b] of tune) { harmonium(SA * ratio[n], t, b * beat); t += b * beat; }
  const beats = tune.reduce((s, x) => s + x[1], 0);
  for (let k = 0; k < beats; k += 2) {
    manjira(start + k * beat);
    if (k % 4 === 0) dholak(start + k * beat);
  }
  musicTimer = setTimeout(loopTune, (beats * beat + 1.5) * 1000);
}

/* ================= Scene player ================= */
const scenes = [...document.querySelectorAll(".scene")];
const bars = document.getElementById("bars");
bars.innerHTML = scenes.map(() => "<span><i></i></span>").join("");
const fills = [...bars.querySelectorAll("i")];
let idx = -1, elapsed = 0, paused = false, last = 0;

function show(i) {
  if (i < 0 || i >= scenes.length) return;
  if (scenes[idx]) { const old = scenes[idx]; old.classList.add("leave"); old.classList.remove("active"); setTimeout(() => old.classList.remove("leave"), 1000); }
  idx = i; elapsed = 0;
  // restart animations
  const s = scenes[i]; s.querySelectorAll(".a").forEach(el => { el.style.animation = "none"; el.offsetHeight; el.style.animation = ""; });
  s.classList.add("active");
  fills.forEach((f, k) => f.style.width = k < i ? "100%" : "0%");
  if (i === 2 || i === scenes.length - 1) { petalBurst(i === 2 ? 50 : 70); fireworkShow(); }
  petalRate = i === 2 ? .08 : .03;
  if (s.classList.contains("dev")) typeTerminal(); else termToken++;
  bell();
}
function loop(ts) {
  const dt = last ? ts - last : 0; last = ts;
  const dur = SCENE_DURATIONS[idx];
  if (!paused && idx >= 0 && dur) {
    elapsed += dt;
    fills[idx].style.width = Math.min(100, elapsed / dur * 100) + "%";
    if (elapsed >= dur) show(idx + 1);
  } else if (idx === scenes.length - 1) fills[idx].style.width = "100%";
  requestAnimationFrame(loop);
}

const startEl = document.getElementById("start");
startEl.addEventListener("click", () => {
  if (startEl.classList.contains("open")) return;
  startEl.classList.add("open");                    // palace doors swing open
  try { startAudio(); } catch (e) {}
  show(0); requestAnimationFrame(loop);
  setTimeout(() => startEl.classList.add("hide"), 2000);
});

// Tap left = previous, right = next
document.getElementById("stage").addEventListener("click", e => {
  if (idx < 0 || e.target.closest("button, a, #start")) return;
  const r = e.currentTarget.getBoundingClientRect();
  (e.clientX - r.left < r.width / 3) ? show(Math.max(0, idx - 1)) : show(Math.min(scenes.length - 1, idx + 1));
});
addEventListener("keydown", e => {
  if (idx < 0) return;
  if (e.key === "ArrowRight") show(Math.min(scenes.length - 1, idx + 1));
  if (e.key === "ArrowLeft") show(Math.max(0, idx - 1));
});

document.getElementById("pauseBtn").addEventListener("click", e => {
  paused = !paused; e.currentTarget.textContent = paused ? "▶" : "❚❚";
});
document.getElementById("muteBtn").addEventListener("click", e => {
  if (!ac) return;
  musicOn = !musicOn;
  master.gain.setTargetAtTime(musicOn ? .5 : 0, ac.currentTime, .1);
  song.muted = !musicOn;
  e.currentTarget.textContent = musicOn ? "🔊" : "🔇";
});
document.getElementById("replayBtn").addEventListener("click", () => show(0));

/* ================= Countdown ================= */
function tick() {
  const diff = WEDDING_TIME - Date.now(), box = document.getElementById("countdown");
  if (diff <= 0) { box.innerHTML = "<div style='width:auto;padding:2cqw 5cqw'><b>🎉</b><small>" + T("ଶୁଭ ବିବାହ ସମ୍ପନ୍ନ", "Happily Married") + "</small></div>"; return; }
  const v = [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60];
  box.innerHTML = v.map((n, i) => `<div><b>${String(n).padStart(2, "0")}</b><small>${T(["ଦିନ", "ଘଣ୍ଟା", "ମିନିଟ", "ସେକେଣ୍ଡ"], ["Days", "Hours", "Mins", "Secs"])[i]}</small></div>`).join("");
}
tick(); setInterval(tick, 1000);

/* ================= Share (phone ka share menu: WhatsApp, Facebook, SMS, Telegram...) ================= */
document.getElementById("shareBtn").addEventListener("click", async e => {
  const btn = e.currentTarget;
  const url = location.href.split("?")[0];
  const msg = T(
    "🙏 ଶୁଭ ବିବାହ ନିମନ୍ତ୍ରଣ 🙏\n\n" +
    "💍 ବିଶ୍ୱା ସଙ୍ଗେ ମାମୁନ (Vishwajeet & Chandrika)\n" +
    "🗓️ ଶୁଭ ବିବାହ: 27.01.2027 (ବୁଧବାର)\n" +
    "📍 ବଳଦେବ ନୂଆପଢ଼ି, ବାଲେଶ୍ୱର, ଓଡ଼ିଶା\n\n" +
    "🍽️ ଭୋଜି: 27.01.2027 (ବୁଧବାର), ସନ୍ଧ୍ୟା 7 ଟାରୁ\n" +
    "📍 ନୂଆପଢ଼ି, ରେମୁଣା, ବାଲେଶ୍ୱର, ଓଡ଼ିଶା\n\n" +
    "ପ୍ରେରକ: ଜାମିନୀବାଳା ଦାସ\n\n" +
    "▶ ଭିଡିଓ ନିମନ୍ତ୍ରଣ ଦେଖନ୍ତୁ:",
    "🙏 Wedding Invitation 🙏\n\n" +
    "💍 Vishwajeet weds Chandrika\n" +
    "🗓️ Wedding: 27.01.2027 (Wednesday)\n" +
    "📍 Baladev Nuapadhi, Balasore, Odisha\n\n" +
    "🍽️ Dinner: 27.01.2027 (Wednesday), from 7 PM\n" +
    "📍 Nuapadhi, Remuna, Balasore, Odisha\n\n" +
    "Invited by: Jaminibala Das\n\n" +
    "▶ Watch the video invitation:");
  const shareUrl = lang === "en" ? url + "?lang=en" : url;
  if (navigator.share) {
    try { await navigator.share({ title: T("ଶୁଭ ବିବାହ - ବିଶ୍ୱା ସଙ୍ଗେ ମାମୁନ", "Vishwajeet weds Chandrika"), text: msg, url: shareUrl }); } catch (err) {}
    return;
  }
  // Computer par: message + link copy ho jayega
  try {
    await navigator.clipboard.writeText(msg + " " + shareUrl);
    btn.textContent = T("✅ କପି ହୋଇଗଲା", "✅ Copied");
  } catch (err) {
    prompt(T("ଏହି ଲିଙ୍କ କପି କରନ୍ତୁ:", "Copy this link:"), shareUrl);
  }
  setTimeout(() => btn.innerHTML = T(OD.share, EN.share), 2500);
});

setLang(lang);
