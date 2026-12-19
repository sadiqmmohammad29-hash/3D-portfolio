import { DATA as D } from "./data.js";
import { answer } from "./assistant.js";
const $ = (s, r=document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// ---- Content ----
$("#name").textContent = D.name; $("#headline").textContent = D.headline; $("#tagline").textContent = D.tagline;
$("#summary").textContent = D.summary;
$("#resume").href = D.resume;
$("#mail").href = "mailto:" + D.email; $("#mail").textContent = D.email;
$("#tel").href = "tel:+91" + D.phone.replace(/\s/g,""); $("#tel").textContent = D.phone;
$("#year").textContent = new Date().getFullYear();

$("#timeline").append(...D.experience.map(e => el("li","tl", `<h3>${esc(e.company)}</h3><p class="when">${esc(e.period)}</p><ul>${e.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`)));

$("#projects").append(...D.projects.map(p => el("details","proj", `
  <summary><span class="pt">${esc(p.title)}</span><span class="pm">${esc(p.employer)} for client ${esc(p.client)} · ${esc(p.domain)}</span></summary>
  <p>${esc(p.context)}</p><h4>What I did</h4><ul>${p.highlights.map(h=>`<li>${esc(h)}</li>`).join("")}</ul>
  ${p.outcomes.length ? `<h4>Outcomes (as stated on the CV)</h4><ul>${p.outcomes.map(h=>`<li>${esc(h)}</li>`).join("")}</ul>` : ""}`)));

$("#skills").append(...Object.entries(D.strengths).map(([k,v]) => el("div","sk", `<h3>${esc(k)}</h3><p>${v.map(esc).join(", ")}</p>`)));
$("#tools").textContent = D.tools.join(" · ");
$("#edu").innerHTML = D.education.map(e=>`<p><strong>${esc(e.what)}</strong><br>${esc(e.where)}, ${e.year}</p>`).join("") + `<p>${D.certifications.map(esc).join("<br>")}</p>`;

// ---- Contact (opens the visitor's mail app; no backend needed) ----
$("#cform").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), n = f.get("name").trim(), m = f.get("message").trim();
  if (!n || !m) return;
  location.href = `mailto:${D.email}?subject=${encodeURIComponent(f.get("subject") || "Portfolio enquiry")}&body=${encodeURIComponent(m + "\n\n– " + n + " (" + f.get("email") + ")")}`;
  $("#cstatus").textContent = "Your email app should open with the message ready to send.";
});

// ---- Assistant ----
const log = $("#log");
function say(text, who) { const m = el("div","msg " + who); m.textContent = text; log.append(m); log.scrollTop = log.scrollHeight; }
function ask(q) { if (!q.trim()) return; say(q, "me"); setTimeout(() => say(answer(q), "bot"), 250); }
say("Hi, I'm Sadiq's portfolio assistant. I answer only from his CV. Ask me anything below.", "bot");
$("#chat").addEventListener("submit", e => { e.preventDefault(); const i = $("#q"); ask(i.value); i.value = ""; });
document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => ask(c.textContent)));

// ---- 3D system map (GSLTS → downstream systems, 4 regions) with graceful fallback ----
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
(async () => {
  const cv = $("#scene");
  try {
    if (!cv.getContext("webgl2") && !cv.getContext("webgl")) throw 0;
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 9;
    const g = new THREE.Group(); s.add(g);
    const mk = (pos, size, col) => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(size, 1), new THREE.MeshBasicMaterial({ color: col, wireframe: true })); m.position.set(...pos); g.add(m); return m; };
    const core = mk([0,0,0], 1.2, 0x7c9cff);
    const down = [[-4,1.6,-1],[4,1.8,.5],[.5,-3.2,1.5]].map(p => mk(p, .55, 0xffb454));   // PSLTS, SERVIS II, GACES
    const reg = [[-2.2,-1.8,2],[2.4,-1.2,-2],[-1.8,2.9,1.5],[2,3,-1]].map(p => mk(p, .28, 0x9aa6c4)); // NA, SA, AP, EU
    const lm = new THREE.LineBasicMaterial({ color: 0x3a4a78, transparent: true, opacity: .8 });
    [...down, ...reg].forEach(n => g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([core.position, n.position]), lm)));
    const size = () => { const w = cv.clientWidth, h = cv.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    size(); addEventListener("resize", size);
    let px = 0, py = 0; addEventListener("pointermove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
    const tick = t => { g.rotation.y = reduce ? .4 : t * .00012 + px * .8; g.rotation.x = py * .5; core.rotation.y = t * .0003; r.render(s, cam); if (!reduce) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    if (reduce) addEventListener("pointermove", () => requestAnimationFrame(tick));
  } catch { cv.hidden = true; document.body.classList.add("no3d"); }
})();
