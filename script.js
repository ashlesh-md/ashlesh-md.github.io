// One loop moves everything. Values glide towards the scroll position, so motion stays soft with any mouse.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
root.classList.add(calm ? "calm" : "live");

// Slow or metered internet gets fewer, lighter pictures and no videos that start by themselves.
const line = navigator.connection; let measured = false; const slow = () => measured || !!line && (line.saveData || /2g|3g/.test(line.effectiveType || "")), rest = ms => new Promise(go => setTimeout(go, ms));
const back = () => navigator.onLine ? rest(1500) : new Promise(go => addEventListener("online", go, { once: true }));
async function get(url) { for (let tries = 0; tries < 6; tries++) { try { const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000), answer = await fetch(url, { signal: stop.signal }); if (answer.ok) { const blob = await answer.blob(); clearTimeout(timer); return blob; } clearTimeout(timer); if (answer.status === 404) return null; } catch { /* tried again below */ } await back(); } return null; }

// Where the camera stands in each picture of the film: the middle of the stage (across, down) and its size. Made with the film.
const TRACK = {"wide":[[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4786,0.4201,0.5852],[0.4787,0.4204,0.585],[0.4789,0.4212,0.5844],[0.4793,0.4225,0.5832],[0.4797,0.4241,0.5813],[0.4803,0.426,0.5788],[0.481,0.4284,0.5754],[0.4818,0.431,0.5713],[0.4827,0.4339,0.5664],[0.4836,0.4371,0.5607],[0.4846,0.4406,0.5542],[0.4857,0.4443,0.547],[0.4867,0.4482,0.5391],[0.4878,0.4522,0.5306],[0.4888,0.4564,0.5215],[0.4899,0.4608,0.5119],[0.4909,0.4653,0.5019],[0.4918,0.4698,0.4915],[0.4927,0.4744,0.4809],[0.4936,0.4791,0.47],[0.4943,0.4837,0.4589],[0.4951,0.4884,0.4478],[0.4957,0.4931,0.4366],[0.4963,0.4977,0.4255],[0.4969,0.5022,0.4144],[0.4973,0.5067,0.4034],[0.4978,0.5111,0.3926],[0.4981,0.5155,0.382],[0.4985,0.5197,0.3716],[0.4987,0.5238,0.3614],[0.499,0.5278,0.3515],[0.4992,0.5316,0.3419],[0.4994,0.5354,0.3326],[0.4995,0.5389,0.3235],[0.4996,0.5424,0.3148],[0.4998,0.5457,0.3063],[0.4998,0.5489,0.2982],[0.4999,0.552,0.2904],[0.5,0.5549,0.2829],[0.5,0.5577,0.2756],[0.5,0.5604,0.2687],[0.5001,0.563,0.262],[0.5001,0.5654,0.2557],[0.5001,0.5677,0.2496],[0.5001,0.5699,0.2437],[0.5001,0.572,0.2381],[0.5001,0.574,0.2328],[0.5001,0.5759,0.2277],[0.5001,0.5777,0.2229],[0.5001,0.5794,0.2183],[0.5001,0.581,0.2139],[0.5001,0.5825,0.2097],[0.5001,0.5839,0.2057],[0.5001,0.5853,0.2019],[0.5001,0.5865,0.1983],[0.5001,0.5877,0.1949],[0.5,0.5889,0.1917],[0.5,0.5899,0.1886],[0.5,0.5909,0.1857],[0.5,0.5919,0.183],[0.5,0.5928,0.1804],[0.5,0.5936,0.178],[0.5,0.5943,0.1758],[0.5,0.5951,0.1736],[0.5,0.5957,0.1717],[0.5,0.5963,0.1699],[0.5,0.5969,0.1682],[0.5,0.5974,0.1666],[0.5,0.5979,0.1652],[0.5,0.5983,0.1639],[0.5,0.5986,0.1628],[0.5,0.599,0.1618],[0.5,0.5993,0.1609],[0.5,0.5995,0.1601],[0.5,0.5997,0.1595],[0.5,0.5999,0.159],[0.5,0.6,0.1587],[0.5,0.6,0.1585],[0.5,0.6001,0.1584]],"tall":[[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.4658,0.455,0.9363],[0.466,0.4552,0.9357],[0.4667,0.4558,0.9324],[0.468,0.4569,0.9252],[0.4698,0.4583,0.9137],[0.4721,0.4601,0.8977],[0.4747,0.4622,0.8772],[0.4775,0.4646,0.8527],[0.4803,0.4673,0.8248],[0.4832,0.4701,0.794],[0.4858,0.473,0.7612],[0.4883,0.4761,0.7271],[0.4904,0.4792,0.6925],[0.4923,0.4822,0.6578],[0.4939,0.4852,0.6237],[0.4952,0.4882,0.5905],[0.4963,0.491,0.5586],[0.4972,0.4937,0.5282],[0.4979,0.4962,0.4994],[0.4985,0.4986,0.4723],[0.4989,0.5008,0.4469],[0.4993,0.5029,0.4232],[0.4995,0.5048,0.4011],[0.4997,0.5066,0.3806],[0.4998,0.5082,0.3617],[0.4999,0.5098,0.3441],[0.5,0.5111,0.3279],[0.5,0.5124,0.3129],[0.5001,0.5136,0.2991],[0.5001,0.5146,0.2864],[0.5001,0.5156,0.2747],[0.5001,0.5165,0.2639],[0.5001,0.5173,0.2539],[0.5001,0.518,0.2448],[0.5001,0.5187,0.2364],[0.5001,0.5193,0.2286],[0.5,0.5198,0.2216],[0.5,0.5203,0.2151],[0.5,0.5208,0.2091],[0.5,0.5212,0.2037],[0.5,0.5215,0.1988],[0.5,0.5219,0.1943],[0.5,0.5222,0.1903],[0.5,0.5224,0.1867],[0.5,0.5227,0.1836],[0.5,0.5229,0.1808],[0.5,0.523,0.1783],[0.5,0.5232,0.1763],[0.5,0.5233,0.1746],[0.5,0.5234,0.1733],[0.5,0.5234,0.1724],[0.5,0.5235,0.1718],[0.5,0.5235,0.1716]]};

// Our posts link here with ?from=instagram and so on. The name travels along to Google Play inside the links, and nothing is stored.
const from = new URLSearchParams(location.search).get("from");
if (["instagram", "youtube", "tiktok", "whatsapp", "facebook", "reddit", "creator"].includes(from)) document.querySelectorAll("a[href]").forEach(link => {
  const to = new URL(link.href); if (link.matches("[data-store]")) to.searchParams.set("referrer", `utm_source=${from}&utm_campaign=posts`); else if (to.origin === location.origin) to.searchParams.set("from", from); else return; link.href = to;
});

const touch = matchMedia("(hover: none)").matches;
// The height of the screen. On phones it ignores the address bar, which comes and goes while scrolling.
let high = innerHeight, across = innerWidth; addEventListener("resize", () => { if (!touch || innerWidth !== across) { high = innerHeight; across = innerWidth; } });

const scenes = [...document.querySelectorAll("[data-scene]")].map(el => ({ el, now: null, near: false, run: { film, chapters, words, drift, march }[el.dataset.scene](el) }));
const watch = new IntersectionObserver(list => list.forEach(e => { const s = scenes.find(s => s.el === e.target); s.near = e.isIntersecting; wake(); }), { rootMargin: "40% 0px" });
scenes.forEach(s => watch.observe(s.el));
let awake = false, before = 0;
function wake() { if (!awake) { awake = true; before = performance.now(); requestAnimationFrame(frame); } }
function frame(time) {
  let moving = false; const glide = 1 - Math.exp(-Math.min(50, Math.max(4, time - before)) / 1000 * (touch ? 22 : 8.5)); before = time;
  for (const s of scenes) {
    if (!s.near) continue; const box = s.el.getBoundingClientRect(), pinned = box.height > high * 1.5, goal = clamp(pinned ? -box.top / (box.height - high) : (high - box.top) / (high + box.height));
    s.now = s.now === null || calm ? goal : s.now + (goal - s.now) * glide; if (Math.abs(goal - s.now) > .0001) moving = true; else s.now = goal; s.run(s.now);
  }
  awake = moving; if (moving) requestAnimationFrame(frame);
}
addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); wake();

// Paints the film between two pictures. Near things move more than far ones: "flow" holds how much, taken from the 3D scene the pictures were made in.
function blender(canvas, kind, track, failed) {
  const pen = canvas.getContext("webgl", { alpha: false, antialias: false }); if (!pen) return null;
  const [across, down] = kind === "wide" ? [96, 54] : [50, 80], cells = across * down, most = kind === "wide" ? .018338 : .040357, held = new Map(); let flow = null, slot, flowing, spare, last = "", proven = false;
  const code = `precision highp float; uniform sampler2D A, B, F; uniform vec4 box; uniform vec3 a, b, n; uniform vec2 dot; uniform float part, most; uniform vec2 have;
    vec3 look(vec2 at) {
      vec2 u = (at - box.xy) / box.zw, off = u - n.xy, near = a.xy + off * a.z / n.z, move = (texture2D(F, near).ra * 255. - 128.) / 127. * most;
      vec2 p = a.xy + (off - part * move) * a.z / n.z, q = b.xy + (off + (1. - part) * move) * b.z / n.z; float past = max(max(-p.x, p.x - 1.), max(-p.y, p.y - 1.));
      float first = have.y < .5 ? 1. : have.x * (1. - part) * (1. - smoothstep(0., .004, past)), second = 1. - first;
      return texture2D(A, p).rgb * first + texture2D(B, q).rgb * second;
    }
    void main() { vec2 at = vec2(gl_FragCoord.x, dot.y - gl_FragCoord.y); gl_FragColor = vec4((look(at + vec2(.25, .1)) + look(at + vec2(-.25, -.1)) + look(at + vec2(-.1, .25)) + look(at + vec2(.1, -.25))) * .25, 1.); }`;
  function start() {
    const program = pen.createProgram();
    for (const [type, text] of [[pen.VERTEX_SHADER, "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }"], [pen.FRAGMENT_SHADER, code]]) { const shader = pen.createShader(type); pen.shaderSource(shader, text); pen.compileShader(shader); pen.attachShader(program, shader); }
    pen.bindAttribLocation(program, 0, "p"); pen.linkProgram(program); if (!pen.getProgramParameter(program, pen.LINK_STATUS)) return false;
    pen.useProgram(program); pen.bindBuffer(pen.ARRAY_BUFFER, pen.createBuffer()); pen.bufferData(pen.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), pen.STATIC_DRAW); pen.enableVertexAttribArray(0); pen.vertexAttribPointer(0, 2, pen.FLOAT, false, 0, 0);
    slot = Object.fromEntries(["A", "B", "F", "box", "a", "b", "n", "dot", "part", "most", "have"].map(name => [name, pen.getUniformLocation(program, name)])); pen.uniform1i(slot.A, 0); pen.uniform1i(slot.B, 1); pen.uniform1i(slot.F, 2); pen.pixelStorei(pen.UNPACK_ALIGNMENT, 1); flowing = sheet(); pen.texImage2D(pen.TEXTURE_2D, 0, pen.LUMINANCE_ALPHA, 1, 1, 0, pen.LUMINANCE_ALPHA, pen.UNSIGNED_BYTE, new Uint8Array([128, 128])); spare = -1; return true;
  }
  function sheet() { const made = pen.createTexture(); pen.bindTexture(pen.TEXTURE_2D, made); for (const [what, how] of [[pen.TEXTURE_WRAP_S, pen.CLAMP_TO_EDGE], [pen.TEXTURE_WRAP_T, pen.CLAMP_TO_EDGE], [pen.TEXTURE_MIN_FILTER, pen.LINEAR], [pen.TEXTURE_MAG_FILTER, pen.LINEAR]]) pen.texParameteri(pen.TEXTURE_2D, what, how); return made; }
  // Puts one picture on the graphics chip, and keeps the last four there.
  function load(unit, i, picture) {
    pen.activeTexture(pen.TEXTURE0 + unit); let kept = held.get(i); if (kept) held.delete(i); if (kept && kept.picture === picture) { held.set(i, kept); pen.bindTexture(pen.TEXTURE_2D, kept.made); return; }
    if (!kept && held.size > 3) { const [oldest, old] = held.entries().next().value; held.delete(oldest); kept = old; } const made = kept ? kept.made : sheet(); pen.bindTexture(pen.TEXTURE_2D, made); pen.texImage2D(pen.TEXTURE_2D, 0, pen.RGBA, pen.RGBA, pen.UNSIGNED_BYTE, picture); held.set(i, { made, picture });
  }
  if (!start()) return null; canvas.addEventListener("webglcontextlost", failed);
  get(`/assets/film/${kind}.flow`).then(async file => {
    if (!file || !window.DecompressionStream) return; const raw = new Uint8Array(await new Response(file.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()), steps = track.length - 1, sums = new Int8Array(raw.length); if (raw.length !== steps * cells * 2) return;
    for (let n = 0; n < raw.length; n++) sums[n] = raw[n] + (n % (steps * cells) >= cells ? sums[n - cells] : 0);
    flow = Array.from({ length: steps }, (_, i) => { const grid = new Uint8Array(cells * 2); for (let c = 0; c < cells; c++) { grid[c * 2] = sums[i * cells + c] + 128; grid[c * 2 + 1] = sums[(steps + i) * cells + c] + 128; } return grid; });
  }).catch(() => {});
  return (ready, i, part, w, h) => {
    if (pen.isContextLost()) return null; let one = ready(i), two = ready(i + 1), from = i, to = i + 1;
    if (!one && !two) { for (let d = 1; d < track.length && !two; d++) for (const n of [i + 1 + d, i - d]) if (!two && n >= 0 && n < track.length && ready(n)) { two = ready(n); to = n; } if (!two) return false; }
    const size = two || one, moved = flow && one && two, key = [from, to, part, w, h, !!moved].join(); if (key === last && (!one || held.get(from)?.picture === one) && (!two || held.get(to)?.picture === two)) return true; last = key;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } pen.viewport(0, 0, w, h);
    load(0, one ? from : to, one || two); load(1, two ? to : from, two || one); pen.activeTexture(pen.TEXTURE2); pen.bindTexture(pen.TEXTURE_2D, flowing);
    if (moved && spare !== i) { pen.texImage2D(pen.TEXTURE_2D, 0, pen.LUMINANCE_ALPHA, across, down, 0, pen.LUMINANCE_ALPHA, pen.UNSIGNED_BYTE, flow[i]); spare = i; }
    const k = Math.max(w / size.width, h / size.height), a = track[i], b = track[i + 1], now = a.map((v, n) => v + (b[n] - v) * part);
    pen.uniform4f(slot.box, (w - size.width * k) / 2, (h - size.height * k) * .85, size.width * k, size.height * k); pen.uniform2f(slot.dot, w, h); pen.uniform3fv(slot.a, track[from]); pen.uniform3fv(slot.b, track[to]); pen.uniform3fv(slot.n, now); pen.uniform1f(slot.part, part); pen.uniform1f(slot.most, moved ? most : 0); pen.uniform2f(slot.have, one ? 1 : 0, two ? 1 : 0); pen.drawArrays(pen.TRIANGLES, 0, 3);
    if (!proven) { const dots = new Uint8Array(w * 4); pen.readPixels(0, h >> 1, w, 1, pen.RGBA, pen.UNSIGNED_BYTE, dots); proven = !pen.getError() && dots.some((v, n) => n % 4 < 3 && v > 8); if (!proven) return null; }
    return true;
  };
}

// The opening film: rendered pictures, chosen by scroll position. A light copy comes first; sharp pictures replace it, nearest first.
// Between two pictures both are moved to where the camera is now and blended, so the movement never steps. That is painted on a second canvas on top. If the browser cannot do it, or stops doing it, the top one goes and the lower one enlarges the later picture.
function film(el) {
  const canvas = el.querySelector("canvas"), tall = innerWidth / innerHeight < .8, kind = tall ? "tall" : "wide", track = TRACK[kind], count = track.length, widest = tall ? 1500 : 2560, pen = canvas.getContext("2d", { alpha: false }), top = document.createElement("canvas");
  let smooth = null; const plain = () => { if (smooth) { smooth = null; top.remove(); draw(); } }; if (!calm) try { smooth = blender(top, kind, track, plain); } catch { /* the lower canvas does the work */ } if (smooth) canvas.after(top);
  const layers = [{ folder: "lite/", keep: tall ? 12 : 18, files: [], ready: new Map() }, { folder: "", keep: tall ? 5 : 6, files: [], ready: new Map() }], busy = new Set(), order = [], title = el.querySelector(".title"), end = el.querySelector(".end"), hint = el.querySelector(".hint");
  let shown = "", want = calm ? count - 1 : 0, spot = want, moved = 0, near = true, wide = 0, deep = 0, drawn = null;
  const measure = () => { wide = canvas.clientWidth; deep = canvas.clientHeight; shown = ""; }; measure(); addEventListener("resize", () => { if (!touch || canvas.clientWidth !== wide) { measure(); draw(); } });
  for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i);
  if (calm) order.splice(0, order.length, count - 1);
  const name = (layer, i) => `/assets/film/${layer.folder}${kind}_${String(i).padStart(3, "0")}.webp`;
  const began = performance.now(); let bytes = 0, judged = false;
  async function light() { while (order.length) { const i = order.shift(); const file = layers[0].files[i] = await get(name(layers[0], i)); if (file && (bytes += file.size) > 150000 && !judged) { judged = true; measured = bytes / (performance.now() - began) < 250; } prepare(); } }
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
  const ready = i => layers[1].ready.get(i) || layers[0].ready.get(i);
  function draw() {
    if (smooth) { const i = Math.min(count - 2, Math.floor(spot)), scale = Math.min(devicePixelRatio, widest / wide); let done = null; try { done = smooth(ready, i, spot - i, Math.round(wide * scale), Math.round(deep * scale)); } catch { /* handled as a failure */ } if (done === null) return plain(); if (done) top.classList.add("on"); return; }
    let best = null, from = null; for (const layer of [layers[1], layers[0]]) for (const i of layer.ready.keys()) if (best === null || Math.abs(i - want) < Math.abs(best - want)) { best = i; from = layer; } if (best === null) return;
    const scale = Math.min(devicePixelRatio, widest / wide), w = Math.round(wide * scale), h = Math.round(deep * scale), key = `${from.folder}${best}`; if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; pen.imageSmoothingQuality = "high"; shown = ""; } if (key === shown) return place(); shown = key;
    const picture = from.ready.get(best), k = Math.max(w / picture.width, h / picture.height); pen.drawImage(picture, (w - picture.width * k) / 2, (h - picture.height * k) * .85, picture.width * k, picture.height * k); canvas.classList.add("on");
    drawn = { i: best, left: (w - picture.width * k) / 2 / scale, top: (h - picture.height * k) * .85 / scale, w: picture.width * k / scale, h: picture.height * k / scale }; place();
  }
  // Moves the drawn picture to where the camera is right now.
  function place() {
    if (!drawn) return; const a = track[Math.floor(spot)], b = track[Math.min(count - 1, Math.floor(spot) + 1)], part = spot % 1, now = a.map((v, n) => v + (b[n] - v) * part), own = track[drawn.i], grow = now[2] / own[2]; if (grow < 1.0002) { canvas.style.transform = "none"; return; }
    const spotX = drawn.left + drawn.w * own[0], spotY = drawn.top + drawn.h * own[1], x = Math.min(0, Math.max(wide * (1 - grow), drawn.left + drawn.w * now[0] - grow * spotX)), y = Math.min(0, Math.max(deep * (1 - grow), drawn.top + drawn.h * now[1] - grow * spotY)); canvas.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${grow})`;
  }
  new IntersectionObserver(([seen]) => { near = seen.isIntersecting; }, { rootMargin: "50%" }).observe(el);
  return at => {
    if (calm) at = 1; spot = clamp(at / .86) * (count - 1); const next = Math.ceil(spot - .001); if (next !== want) { want = next; moved = performance.now(); } draw(); prepare(); const leave = calm ? 1 : clamp(at / .2), come = calm ? 1 : ease(clamp((at - .78) / .1));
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
    screens.forEach((v, i) => { const over = i === 0 ? 1 : ease(clamp((k - i + .14) / .28)); if (touch) v.style.opacity = over; else v.style.clipPath = i === 0 ? "" : `inset(${(1 - over) * 100}% 0 0 0)`; v.dataset.over = over > .5 ? 1 : ""; });
    if (!touch) phone.style.transform = `perspective(1400px) rotateY(${((k % 1) - .5) * -11 * (k < .5 || k > n - .5 ? 0 : 1)}deg)`; if (active !== playing) { playing = active; screens.forEach((v, i) => Math.abs(i - active) < 1 && !slow() ? v.play().catch(() => {}) : v.pause()); }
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
document.querySelectorAll(".phone").forEach(phone => phone.addEventListener("click", () => { const video = [...phone.querySelectorAll("video")].reverse().find(v => v.dataset.over !== ""); if (video) video.paused ? video.play().catch(() => {}) : video.pause(); }));
// A picture or video that did not arrive stays out of sight and is fetched again when the internet is back.
const lost = new Set(), miss = part => { part.classList.add("lost"); lost.add(part); };
addEventListener("error", e => { if (e.target.matches?.("img, video")) miss(e.target); }, true); document.querySelectorAll("img").forEach(i => { if (i.complete && i.currentSrc && !i.naturalWidth) miss(i); });
addEventListener("load", e => { if (e.target.matches?.("img.lost")) e.target.classList.remove("lost"); }, true); addEventListener("online", () => { lost.forEach(part => part.matches("video") ? (part.classList.remove("lost"), part.load()) : part.src = part.src); lost.clear(); });
if ("serviceWorker" in navigator && location.protocol === "https:" || location.hostname === "localhost") navigator.serviceWorker.register("/offline.js").catch(() => {});

// A light tap under the finger. Android vibrates; Safari has no vibration for websites, but its own switch control ticks when it is flipped.
function tick() {
  if (!touch || calm) return; if (navigator.vibrate) { navigator.vibrate(8); return; }
  const label = document.createElement("label"), flip = document.createElement("input"); flip.type = "checkbox"; flip.setAttribute("switch", ""); label.style.display = "none"; label.append(flip); document.head.append(label); label.click(); label.remove();
}
document.addEventListener("click", e => { if (e.target.closest?.(".pill, .card, .arrows button, .phone, .bar a, .next, .shut, footer a, .paper li a")) tick(); });

// Once the page is ready, fetch the pictures further down before anybody gets there.
addEventListener("load", () => setTimeout(() => { if (!slow()) document.querySelectorAll("img[loading=lazy]").forEach(i => { i.loading = "eager"; i.decoding = "async"; }); }, 1500));
