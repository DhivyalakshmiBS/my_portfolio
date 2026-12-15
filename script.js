/* ---------- Certificates data (add or remove items here) ---------- */
const CERTS = [
  {t:"Building AI Agents with MongoDB", by:"MongoDB", d:"Aug 2026", c:"AI & ML", url:"https://www.credly.com/badges/029b72e9-166b-4e7d-8d46-02aad776a3b2"},
  {t:"Building RAG Apps Using MongoDB", by:"MongoDB", d:"Aug 2026", c:"AI & ML", url:"https://www.credly.com/badges/640ff3b9-0ce1-486f-b934-1e40709496b4"},
  {t:"AI-Powered Search with MongoDB Vector Search", by:"MongoDB", d:"Aug 2026", c:"AI & ML", url:"https://www.credly.com/badges/0c1cdef9-a043-42fc-aaae-cc1a49d28766"},
  {t:"Introduction to Generative AI", by:"Google Cloud via Simplilearn", d:"Jun 2026", c:"AI & ML"},
  {t:"CNNs with TensorFlow: Basics of Machine Learning", by:"Coursera Project Network", d:"Apr 2026", c:"AI & ML", url:"https://coursera.org/verify/8DAZBHH5E93U"},
  {t:"Scikit-Learn to Solve Regression Problems", by:"Coursera Project Network", d:"Apr 2026", c:"AI & ML", url:"https://coursera.org/verify/QX871GAF9FHD"},
  {t:"The Arduino Platform and C Programming", by:"UC Irvine", d:"Sep 2026", c:"Embedded & IoT", url:"https://coursera.org/verify/UYG2THJEMGMB"},
  {t:"Interfacing with the Arduino", by:"UC Irvine", d:"Nov 2026", c:"Embedded & IoT", url:"https://coursera.org/verify/RJLXQKQV81TX"},
  {t:"Introduction to the Internet of Things and Embedded Systems", by:"UC Irvine", d:"Oct 2026", c:"Embedded & IoT", url:"https://coursera.org/verify/67U3ACCZGSP7"},
  {t:"Intro to Embedded Systems Software and Development Environments", by:"University of Colorado Boulder", d:"Nov 2026", c:"Embedded & IoT", url:"https://coursera.org/verify/OCPQ86EEC1I7"},
  {t:"Introduction to Electronics", by:"Georgia Institute of Technology", d:"Oct 2026", c:"Embedded & IoT", url:"https://coursera.org/verify/ZTPCABUBU883"},
  {t:"Python Essentials 1 and 2", by:"Cisco Networking Academy", d:"Nov – Dec 2025", c:"Programming"},
  {t:"Python (Basic)", by:"HackerRank", d:"Dec 2025", c:"Programming"},
  {t:"Code Craft, 2nd prize", by:"ZENFOX 2K26, P.A. College of Engineering and Technology", d:"Sep 2026", c:"Competitions", win:true},
  {t:"Adobe University Hackathon", by:"Adobe", d:"Aug 2026", c:"Competitions"},
  {t:"SPECTRAX 2.0 Project Presentation", by:"IEEE Industrial Electronics Society, KPRIET", d:"Aug 2026", c:"Competitions"},
  {t:"Srinivasa Ramanujan Mathematical Competitions, up to National Level (Level 3)", by:"ISTE Tamil Nadu Section", d:"Jan – Feb 2026", c:"Competitions"}
];

const list = document.getElementById("certs");
const bar = document.getElementById("filters");
const cats = ["All", ...new Set(CERTS.map(c => c.c))];
let active = "All";

function render(){
  list.innerHTML = "";
  CERTS.filter(c => active === "All" || c.c === active).forEach(c => {
    const li = document.createElement("li");
    li.className = "cert" + (c.win ? " win" : "");
    if (c.win){ const b = document.createElement("span"); b.className = "badge"; b.textContent = "Prize winner"; li.append(b); }
    const h = document.createElement("h3"); h.textContent = c.t;
    const by = document.createElement("span"); by.className = "by"; by.textContent = c.by;
    const d = document.createElement("span"); d.className = "date"; d.textContent = c.d;
    li.append(h, by, d);
    if (c.url){ const a = document.createElement("a"); a.href = c.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Verify credential"; li.append(a); }
    list.append(li);
  });
  [...bar.children].forEach(b => b.setAttribute("aria-pressed", b.textContent === active));
}
cats.forEach(name => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = name;
  b.addEventListener("click", () => { active = name; render(); });
  bar.append(b);
});
render();

/* ---------- Hero waveform: normal sine with a periodic sag/swell ---------- */
const cv = document.getElementById("wave"), note = document.getElementById("waveNote");
const ctx = cv.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let W, H, t = 0;
function size(){
  const r = devicePixelRatio || 1;
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * r; cv.height = H * r; ctx.setTransform(r,0,0,r,0,0);
}
function amp(x){
  const cycle = (t / 60) % 12;               // seconds-ish
  let a = 1;
  if (cycle > 7 && cycle < 9)  a = 0.45;     // sag
  if (cycle > 9.5 && cycle < 11) a = 1.5;    // swell
  return a;
}
function draw(){
  const css = getComputedStyle(document.documentElement);
  ctx.clearRect(0,0,W,H);
  ctx.lineWidth = 2.5; ctx.strokeStyle = css.getPropertyValue("--signal").trim();
  ctx.beginPath();
  for (let x = 0; x <= W; x += 3){
    const y = H/2 + Math.sin(x/38 - t/18) * 48 * amp();
    x ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
  }
  ctx.stroke();
  const a = amp();
  const label = a < 1 ? "Live signal: sag detected" : a > 1 ? "Live signal: swell detected" : "Live signal: normal";
  if (note.textContent !== label){ note.textContent = label; note.classList.toggle("alert", a !== 1); }
}
function loop(){ t++; draw(); requestAnimationFrame(loop); }
size(); addEventListener("resize", () => { size(); draw(); });
still ? draw() : loop();
