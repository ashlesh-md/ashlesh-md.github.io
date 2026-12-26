// One loop moves everything. Values glide towards the scroll position, so motion stays soft with any mouse.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
root.classList.add(calm ? "calm" : "live");

// Slow or metered internet gets fewer, lighter pictures and no videos that start by themselves.
const line = navigator.connection; let measured = false; const slow = () => measured || !!line && (line.saveData || /2g|3g/.test(line.effectiveType || "")), rest = ms => new Promise(go => setTimeout(go, ms));
const back = () => navigator.onLine ? rest(1500) : new Promise(go => addEventListener("online", go, { once: true }));
async function get(url) { for (let tries = 0; tries < 6; tries++) { try { const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000), answer = await fetch(url, { signal: stop.signal }); if (answer.ok) { const blob = await answer.blob(); clearTimeout(timer); return blob; } clearTimeout(timer); if (answer.status === 404) return null; } catch { /* tried again below */ } await back(); } return null; }

const scenes = [...document.querySelectorAll("[data-scene]")].map(el => ({ el, now: null, near: false, run: { film, chapters, words, drift, march }[el.dataset.scene](el) }));
const watch = new IntersectionObserver(list => list.forEach(e => { const s = scenes.find(s => s.el === e.target); s.near = e.isIntersecting; wake(); }), { rootMargin: "40% 0px" });
scenes.forEach(s => watch.observe(s.el));
let awake = false, before = 0;
function wake() { if (!awake) { awake = true; before = performance.now(); requestAnimationFrame(frame); } }
function frame(time) {
  let moving = false; const glide = 1 - Math.exp(-Math.min(50, Math.max(4, time - before)) / 1000 * 8.5); before = time;
  for (const s of scenes) {
    if (!s.near) continue; const box = s.el.getBoundingClientRect(), pinned = box.height > innerHeight * 1.5, goal = clamp(pinned ? -box.top / (box.height - innerHeight) : (innerHeight - box.top) / (innerHeight + box.height));
    s.now = s.now === null || calm ? goal : s.now + (goal - s.now) * glide; if (Math.abs(goal - s.now) > .00025) moving = true; else s.now = goal; s.run(s.now);
  }
  awake = moving; if (moving) requestAnimationFrame(frame);
}
addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); wake();

// The opening film: rendered pictures, chosen by scroll position. A light copy comes first; sharp pictures replace it, nearest first.
function film(el) {
  const canvas = el.querySelector("canvas"), pen = canvas.getContext("2d", { alpha: false }), tall = innerWidth / innerHeight < .8, kind = tall ? "tall" : "wide", count = tall ? 30 : 90, widest = tall ? 1240 : 2560;
  const layers = [{ folder: "lite/", keep: 18, files: [], ready: new Map() }, { folder: "", keep: tall ? 3 : 6, files: [], ready: new Map() }], busy = new Set(), order = [], title = el.querySelector(".title"), end = el.querySelector(".end"), hint = el.querySelector(".hint");
  let shown = "", want = calm ? count - 1 : 0, moved = 0, near = true;
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
  if (calm) order.splice(0, order.length, count - 1);
  const name = (layer, i) => `/preview/assets/film/${layer.folder}${kind}_${String(tall ? i * 2 : i).padStart(3, "0")}.webp`;
  const began = performance.now(); let bytes = 0, judged = false;
  async function light() { while (order.length) { const i = order.shift(); if (slow() && i % 4) continue; const file = layers[0].files[i] = await get(name(layers[0], i)); if (file && (bytes += file.size) > 150000 && !judged) { judged = true; measured = bytes / (performance.now() - began) < 250; } prepare(); } }
  async function sharp() {
    for (;;) {
      let next = null; const files = layers[1].files, reach = slow() || calm ? 0 : count;
      if (near && (!slow() || performance.now() - moved > 350)) for (let d = 0; d <= reach && next === null; d++) for (const i of [want + d, want - d]) if (i >= 0 && i < count && files[i] === undefined) { next = i; break; }
      if (next === null) { if (files.filter(Boolean).length === count) return; await rest(250); continue; }
      files[next] = false; files[next] = await get(name(layers[1], next)) || null; prepare();
    }
  }
  Promise.all(Array.from({ length: 6 }, light)).then(() => { for (let n = 0; n < 4; n++) sharp(); });
  // Keeps the pictures around the current one decoded, and lets go of the rest.
  function prepare() {
    layers.forEach((layer, l) => {
      for (const [i, picture] of layer.ready) if (Math.abs(i - want) > layer.keep + 4) { picture.close(); layer.ready.delete(i); }
      for (let d = 0; d <= layer.keep && busy.size < 5; d++) for (const i of d ? [want + d, want - d] : [want]) { const key = `${l} ${i}`; if (layer.files[i] && !layer.ready.has(i) && !busy.has(key)) { busy.add(key); createImageBitmap(layer.files[i]).then(picture => { layer.ready.set(i, picture); if (Math.abs(i - want) < 3) draw(); }, () => { layer.files[i] = null; }).finally(() => { busy.delete(key); prepare(); }); } }
    });
  }
  function draw() {
    let best = null, from = null; for (const layer of [layers[1], layers[0]]) for (const i of layer.ready.keys()) if (best === null || Math.abs(i - want) < Math.abs(best - want)) { best = i; from = layer; } if (best === null) return;
    const scale = Math.min(devicePixelRatio, widest / canvas.clientWidth), w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale), key = `${from.folder}${best}`; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; pen.imageSmoothingQuality = "high"; shown = ""; } if (key === shown) return; shown = key;
    const picture = from.ready.get(best), k = Math.max(w / picture.width, h / picture.height); pen.drawImage(picture, (w - picture.width * k) / 2, (h - picture.height * k) * .85, picture.width * k, picture.height * k); canvas.classList.add("on");
  }
  new IntersectionObserver(([seen]) => { near = seen.isIntersecting; }, { rootMargin: "50%" }).observe(el);
  return at => {
    if (calm) at = 1; const next = Math.round(clamp(at / .86) * (count - 1)); if (next !== want) { want = next; moved = performance.now(); } draw(); prepare(); const leave = calm ? 1 : clamp(at / .2), come = calm ? 1 : ease(clamp((at - .78) / .1));
    title.style.opacity = 1 - leave; title.style.transform = `translate3d(0, ${-leave * 70}px, 0)`; title.style.visibility = leave >= 1 ? "hidden" : ""; hint.style.opacity = 1 - clamp(at / .05);
    end.style.opacity = come; end.style.transform = `translate3d(0, ${(1 - come) * 46}px, 0)`; end.style.visibility = come <= 0 ? "hidden" : "";
  };
}

// The pinned phone: each game takes its turn on the screen.
function chapters(el) {
  const all = [...el.querySelectorAll(".chapter")], phone = el.querySelector(".phone"), screens = [...el.querySelectorAll(".phone video")], n = all.length; let playing = -1;
  return at => {
    if (calm) return; const k = at * n, active = Math.min(n - 1, Math.floor(k));
    all.forEach((c, i) => { const d = k - i - .5, shown = (i === 0 && d < 0) || (i === n - 1 && d > 0) ? 1 : ease(clamp((.5 - Math.abs(d)) / .17)); c.style.opacity = shown; c.style.visibility = shown ? "" : "hidden"; c.style.setProperty("--d", d.toFixed(4)); });
    screens.forEach((v, i) => { v.style.clipPath = i === 0 ? "" : `inset(${(1 - ease(clamp((k - i + .14) / .28))) * 100}% 0 0 0)`; });
    phone.style.transform = `perspective(1400px) rotateY(${((k % 1) - .5) * -11 * (k < .5 || k > n - .5 ? 0 : 1)}deg)`; if (active !== playing) { playing = active; screens.forEach((v, i) => Math.abs(i - active) < 1 && !slow() ? v.play().catch(() => {}) : v.pause()); }
  };
}

// A sentence that lights up word by word.
function words(el) { const line = el.querySelector("p"), parts = line.textContent.trim().split(/\s+/); line.setAttribute("aria-label", line.textContent.trim()); line.innerHTML = parts.map(w => `<span aria-hidden="true">${w} </span>`).join(""); const spans = [...line.children]; return at => { const k = calm ? 99 : clamp((at - .22) / .42) * (parts.length + 3); spans.forEach((s, i) => s.style.opacity = .16 + .84 * clamp((k - i) / 3)); }; }

// Things that glide a little faster or slower than the page.
function drift(el) { const parts = [...el.querySelectorAll("[data-by]")]; return at => { if (!calm) parts.forEach(p => { const by = p.dataset.by.split(","); p.style.transform = `translate3d(${(at - .5) * (by[0] || 0)}px, ${(at - .5) * (by[1] || 0)}px, 0) scale(${1 + (at - .5) * (by[2] || 0)})`; }); }; }

// Our own march of progress: shadows that turn into characters, one after another.
function march(el) { const all = [...el.querySelectorAll("li")]; return at => all.forEach((one, i) => one.classList.toggle("lit", calm || at > .3 + .3 * i / all.length)); }

const see = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { if (e.target.matches("video") && !calm && !slow()) e.target.play().catch(() => {}); e.target.classList.add("seen"); } else if (e.target.matches("video")) e.target.pause(); }), { threshold: .25 });
document.querySelectorAll("video.alone, .rise").forEach(v => see.observe(v));
document.querySelectorAll("[data-row]").forEach(box => { const row = box.querySelector("ul"), [back, on] = box.querySelectorAll("button"); if (!back) return; const go = way => row.scrollBy({ left: way * row.clientWidth * .8, behavior: calm ? "auto" : "smooth" }), state = () => { back.disabled = row.scrollLeft < 8; on.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; }; back.onclick = () => go(-1); on.onclick = () => go(1); row.addEventListener("scroll", state, { passive: true }); state(); });

// Writing to us: phones open their mail app at once; computers may not have one, so they get a choice.
const mail = document.querySelector("dialog.mail"), copy = mail.querySelector("[data-copy]");
document.querySelectorAll("[data-mail]").forEach(link => link.addEventListener("click", e => { if (!matchMedia("(hover: hover)").matches || !mail.showModal) return; e.preventDefault(); copy.textContent = "Copy address"; const letter = new URL(link.href);
  mail.querySelector("h2").textContent = link.dataset.mail || "Write to us"; mail.querySelector(".app").href = link.href; mail.querySelector(".gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${letter.pathname}` + (letter.searchParams.has("subject") ? `&su=${encodeURIComponent(letter.searchParams.get("subject"))}&body=${encodeURIComponent(letter.searchParams.get("body"))}` : ""); mail.showModal(); }));
mail.querySelector(".shut").onclick = () => mail.close(); mail.addEventListener("click", e => { if (e.target === mail || e.target.matches("a")) mail.close(); });
copy.onclick = async () => { try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = "Copied"; } catch { getSelection().selectAllChildren(mail.querySelector("p")); copy.textContent = "Press Ctrl or ⌘ + C"; } };

// A tap starts or stops a video, also when it did not start by itself.
document.querySelectorAll(".phone").forEach(phone => phone.addEventListener("click", () => { const video = [...phone.querySelectorAll("video")].reverse().find(v => !/inset\(100/.test(v.style.clipPath)); if (video) video.paused ? video.play().catch(() => {}) : video.pause(); }));
// A picture or video that did not arrive stays out of sight and is fetched again when the internet is back.
const lost = new Set(), miss = part => { part.classList.add("lost"); lost.add(part); };
addEventListener("error", e => { if (e.target.matches?.("img, video")) miss(e.target); }, true); document.querySelectorAll("img").forEach(i => { if (i.complete && i.currentSrc && !i.naturalWidth) miss(i); });
addEventListener("load", e => { if (e.target.matches?.("img.lost")) e.target.classList.remove("lost"); }, true); addEventListener("online", () => { lost.forEach(part => part.matches("video") ? (part.classList.remove("lost"), part.load()) : part.src = part.src); lost.clear(); });
