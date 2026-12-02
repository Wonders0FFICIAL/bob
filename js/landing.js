const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

/* Headline: git-diff style scramble */
const words = ["inside", "burning", "trapped", "collapsed"];
const swap = document.getElementById("swap");
const GL = "abcdefghijklmnopqrstuvwxyz0123456789#%&";
let wi = 0, timer = 0;
function scramble(from, to) {
  const n = Math.max(from.length, to.length);
  let f = 0;
  clearInterval(timer);
  timer = setInterval(() => {
    f++;
    let out = "";
    for (let i = 0; i < n; i++) {
      const settled = f > 6 + i * 2;
      if (settled) { out += i < to.length ? esc(to[i]) : ""; continue; }
      const ch = esc(GL[(Math.random() * GL.length) | 0]);
      out += `<i class="${Math.random() < 0.5 ? "a" : "d"}">${ch}</i>`;
    }
    swap.innerHTML = out;
    if (f > 6 + n * 2) { clearInterval(timer); swap.textContent = to; }
  }, 45);
}
if (!reduce) setInterval(() => { const prev = words[wi]; wi = (wi + 1) % words.length; scramble(prev, words[wi]); }, 3000);

/* Product tour: autoplay tabs with progress bar */
const tour = [
  ["Live feed", "Bob's eyes", "Phone camera over HTTPS, switch front or back, zoom, snapshot.", [["n", "channel   bob1"], ["m", "- latency  unknown"], ["p", "+ stream   1080p live"], ["p", "+ reconnect automatic"]], 92],
  ["Thermal", "Heat through smoke", "A thermal palette shows people and fire the plain camera can't.", [["n", "palette   iron"], ["m", "- visible  smoke 90%"], ["p", "+ thermal 1 person at 3.2 m"]], 74],
  ["Pip drone", "A scout from above", "Pip launches from Bob's hangar and finds people before Bob squeezes in.", [["n", "pip       docked"], ["p", "+ launch   ok"], ["p", "+ survivor flagged, NE corner"]], 58],
  ["Missions", "Scored runs", "Random arenas, report-fire and survivor-search missions with scoring.", [["n", "mission   survivor search"], ["m", "- survivors 0 / 3"], ["p", "+ survivors 3 / 3"], ["p", "+ return to base"]], 100],
  ["Replay", "Learn from every run", "Replays and video export so the team can review what Bob saw.", [["n", "run       #14"], ["p", "+ replay   saved"], ["p", "+ export   video.webm"]], 40],
];
const tabs = document.getElementById("tabs"), panel = document.getElementById("panel");
let cur = 0, start = 0, raf = 0;
const btns = tour.map((t, i) => {
  const b = document.createElement("button");
  b.role = "tab";
  b.innerHTML = `0${i + 1} ${t[0]}<span class="bar"></span>`;
  b.onclick = () => select(i);
  tabs.append(b);
  return b;
});
function select(i) {
  cur = i; start = performance.now();
  btns.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.querySelector(".bar").style.width = "0"; });
  const t = tour[i];
  panel.innerHTML = `<div><h4>${t[1]}</h4><p>${t[2]}</p><div class="meter"><i style="width:${t[4]}%"></i></div></div>
    <div>${t[3].map(([c, s]) => `<span class="ln ${c}">${esc(s)}</span>`).join("")}</div>`;
}
function tick(now) {
  const p = Math.min((now - start) / 5000, 1);
  btns[cur].querySelector(".bar").style.width = p * 100 + "%";
  if (p >= 1) select((cur + 1) % tour.length);
  raf = requestAnimationFrame(tick);
}
select(0);
if (!reduce) raf = requestAnimationFrame(tick);

/* Flowing ribbons */
function fit(c) {
  const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  c.width = r.width * d; c.height = r.height * d;
  const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0);
  return [x, r.width, r.height];
}
const wc = document.getElementById("waves");
let [wx, ww, wh] = fit(wc);
const pal = ["#00B9FF", "#25E2A8", "#FFC247", "#FF4D4D"];
function waves(t) {
  wx.clearRect(0, 0, ww, wh);
  wx.strokeStyle = "rgba(255,255,255,.04)";
  for (let g = 0; g < ww; g += 32) { wx.beginPath(); wx.moveTo(g, 0); wx.lineTo(g, wh); wx.stroke(); }
  for (let g = 0; g < wh; g += 32) { wx.beginPath(); wx.moveTo(0, g); wx.lineTo(ww, g); wx.stroke(); }
  for (let i = 0; i < 28; i++) {
    const k = i / 28, y = wh * (0.2 + 0.6 * k), ph = t / 1800 + k * 5;
    const gr = wx.createLinearGradient(0, 0, ww, 0);
    gr.addColorStop(0, pal[0]); gr.addColorStop(0.5, pal[1]); gr.addColorStop(0.8, pal[2]); gr.addColorStop(1, pal[3]);
    wx.strokeStyle = gr; wx.globalAlpha = 0.18 + 0.4 * Math.abs(Math.sin(k * 3));
    wx.beginPath(); wx.moveTo(0, y);
    wx.bezierCurveTo(ww * 0.3, y + Math.sin(ph) * 60, ww * 0.6, y - Math.cos(ph * 0.8) * 70, ww, y + Math.sin(ph + 1) * 40);
    wx.stroke();
  }
  wx.globalAlpha = 1;
}
/* Orbiting node graph + accordion */
const items = [
  ["Rocker-bogie suspension", "Six wheels that keep their grip over rubble, stairs and gaps."],
  ["Phone for eyes", "Any phone in Chrome becomes the camera. No app, no special hardware."],
  ["Pip the drone", "A scout that launches from Bob's hangar and flies ahead."],
  ["Thermal view", "See heat through smoke and darkness, with reflective tape visible too."],
  ["Private channels", "Each robot has its own room and passcodes, so teams only see their feed."],
];
const acc = document.getElementById("acc"), pills = document.getElementById("pills");
let act = 0;
const oc = document.getElementById("orb");
let [ox, ow, oh] = fit(oc);
const dots = Array.from({ length: 420 }, () => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()); return [a, r, Math.random()]; });
const pillEls = items.map((it, i) => {
  const s = document.createElement("span");
  const a = -1.2 + i * 1.25;
  s.textContent = it[0].split(" ")[0].toLowerCase() + "." + (i + 1);
  s.style.left = 50 + 46 * Math.cos(a) + "%"; s.style.top = 50 + 46 * Math.sin(a) + "%"; s.style.transform = "translate(-50%,-50%)";
  pills.append(s); return s;
});
items.forEach((it, i) => {
  const b = document.createElement("button"), d = document.createElement("div");
  b.textContent = it[0]; d.textContent = it[1];
  b.setAttribute("aria-expanded", i === 0);
  b.onclick = () => { act = i; acc.querySelectorAll("button").forEach((x, k) => x.setAttribute("aria-expanded", k === i)); mark(); };
  acc.append(b, d);
});
const mark = () => pillEls.forEach((p, i) => p.classList.toggle("on", i === act));
mark();
function orb(t) {
  ox.clearRect(0, 0, ow, oh);
  const cx = ow / 2, cy = oh / 2, R = Math.min(ow, oh) * 0.36;
  for (const [a, r, s] of dots) {
    const an = a + t / 9000 * (0.4 + s), x = cx + Math.cos(an) * r * R, y = cy + Math.sin(an) * r * R;
    ox.fillStyle = `rgba(250,250,250,${0.15 + s * 0.4})`; ox.fillRect(x, y, 1.6, 1.6);
  }
  items.forEach((_, i) => {
    const on = i === act, rr = R * (1.1 + i * 0.08), st = t / 2500 * (i % 2 ? -1 : 1) + i;
    ox.strokeStyle = on ? "#00B9FF" : "rgba(37,226,168,.25)"; ox.lineWidth = on ? 2.5 : 1;
    ox.beginPath(); ox.arc(cx, cy, rr, st, st + 1.4); ox.stroke();
    if (on) { const a = -1.2 + i * 1.25; ox.strokeStyle = "rgba(0,185,255,.5)"; ox.lineWidth = 1; ox.beginPath(); ox.moveTo(cx, cy); ox.lineTo(cx + Math.cos(a) * R * 1.3, cy + Math.sin(a) * R * 1.3); ox.stroke(); }
  });
  ox.lineWidth = 1;
}
/* One shared 60fps loop, paused when off-screen */
let vis = new Set();
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)));
io.observe(wc); io.observe(oc);
function loop(t) { if (vis.has(wc)) waves(t); if (vis.has(oc)) orb(t); if (!reduce) requestAnimationFrame(loop); }
if (reduce) { vis.add(wc); vis.add(oc); loop(3000); } else requestAnimationFrame(loop);
addEventListener("resize", () => { [wx, ww, wh] = fit(wc); [ox, ow, oh] = fit(oc); });
