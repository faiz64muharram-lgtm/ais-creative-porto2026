import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// Gerobak 3D: bisa diputar 360° (ada detail belakang). TV = video loop. Tiang papan = menu.
const GREEN = 0x58d0a0, SRGB = THREE.SRGBColorSpace;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0.05, ...o });
const rb = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, 3, r);
const DF = px => `${px}px "Instrument Serif", Georgia, serif`, DI = px => `italic ${px}px "Instrument Serif", Georgia, serif`, HF = px => `700 ${px}px "Manrope", system-ui, sans-serif`, MF = px => `500 ${px}px "DM Mono", monospace`;
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = SRGB; t.anisotropy = 4; return t; }

function photoTex(w, h, src, paint) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); paint(g, null); const t = new THREE.CanvasTexture(c); t.colorSpace = SRGB; t.anisotropy = 4; if (src) { const im = new Image(); im.onload = () => { paint(g, im); t.needsUpdate = true; }; im.src = src; } return t; }
const cover = (g, im, x, y, w, h) => { const r = Math.max(w / im.width, h / im.height), dw = im.width * r, dh = im.height * r; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); g.restore(); };
function wrap(g, text, x, y, maxW, lh, maxLines) { const words = String(text).split(' '); let line = '', n = 0; for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, y + n * lh); line = w; if (++n >= maxLines) return; } else line = t; } g.fillText(line, x, y + n * lh); }

export function buildCart(scene, portfolio) {
  const root = new THREE.Group(); scene.add(root);
  const hot = [], lights = [], pulses = []; let power = 0.3;
  const add = (geo, mat, x, y, z, p = root) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); p.add(m); return m; };
  const light = (c, i, x, y, z, d = 14) => { const l = new THREE.PointLight(c, 0, d, 1.6); l.position.set(x, y, z); l.userData.base = i; root.add(l); lights.push(l); };
  const mark = (o, d) => { o.userData = { hot: true, ...d }; hot.push(o); return o; };
  const wood = M(0x7a5638), dwood = M(0x2a211b), metal = M(0x2a2f2d, { metalness: 0.6, roughness: 0.4 }), char = M(0x151a18), gdark = M(0x1d4a38), awn = M(0xc9c1b0, { roughness: 0.9 }), cream = M(0xe8ece9, { roughness: 0.5 });
  const glowM = (c, i) => { const m = M(c, { emissive: c, emissiveIntensity: i, roughness: 0.5 }); m.userData.i = i; pulses.push(m); return m; };

  // Tanah polos (tanpa lingkaran/grid) + alas gerobak
  const floorT = tex(512, 512, (g, w, h) => { const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256); gr.addColorStop(0, '#1c2b25'); gr.addColorStop(0.16, '#131d19'); gr.addColorStop(0.4, '#0a100d'); gr.addColorStop(1, '#070a09'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  add(new THREE.CircleGeometry(40, 48), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55, metalness: 0.1 }), 0, 0, 0).rotation.x = -Math.PI / 2;
  add(rb(9, 0.05, 6, 0.02), M(0x17211d, { roughness: 0.8 }), 0, 0.025, 0.8);

  // Badan gerobak
  add(rb(4.4, 1.2, 2.1, 0.06), dwood, 0, 1.1, 0); add(rb(4.5, 0.1, 2.2, 0.03), wood, 0, 1.75, 0); add(rb(4.8, 0.1, 1.0, 0.03), wood, 0, 1.75, 1.5);
  add(rb(4.3, 1.7, 0.1, 0.03), char, 0, 2.6, -1.05);
  const axle = add(new THREE.CylinderGeometry(0.05, 0.05, 4.9, 10), metal, 0, 0.55, -0.1); axle.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) {
    const w = new THREE.Group(); w.position.set(s * 2.4, 0.55, -0.1); root.add(w);
    const tire = add(new THREE.TorusGeometry(0.5, 0.08, 10, 28), M(0x0d0f0e, { roughness: 0.9 }), 0, 0, 0, w); tire.rotation.y = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.14, 12), metal, 0, 0, 0, w).rotation.z = Math.PI / 2;
    for (let k = 0; k < 4; k++) { const sp = add(new THREE.BoxGeometry(0.04, 0.95, 0.04), wood, 0, 0, 0, w); sp.rotation.x = (k * Math.PI) / 4; }
  }
  for (const s of [-1, 1]) { add(rb(0.1, 0.1, 2.7, 0.03), wood, s * 1.8, 0.82, -2.0).rotation.x = -0.1; add(rb(0.1, 0.5, 0.1, 0.02), wood, s * 1.5, 0.3, 1.2); }
  add(rb(3.7, 0.1, 0.1, 0.03), wood, 0, 0.7, -3.3);
  // Tiang + atap miring
  for (const s of [-1, 1]) { add(rb(0.12, 1.65, 0.12, 0.02), dwood, s * 2.1, 2.58, 1.0); add(rb(0.12, 2.4, 0.12, 0.02), dwood, s * 2.1, 2.95, -1.0); }
  for (let i = 0; i < 5; i++) add(rb(0.93, 0.06, 3.25, 0.02), i % 2 ? gdark : awn, -1.92 + i * 0.96, 3.75, 0.37).rotation.x = 0.2257;
  // Papan nama (neon) + belakangnya
  add(rb(3.8, 1.0, 0.35, 0.06), char, 0, 4.78, -0.9);
  const signT = tex(1024, 270, (g, w, h) => {
    g.fillStyle = '#0b110e'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(88,208,160,.9)'; g.lineWidth = 3; g.strokeRect(16, 16, w - 32, h - 32); g.strokeStyle = 'rgba(244,239,228,.25)'; g.lineWidth = 1; g.strokeRect(26, 26, w - 52, h - 52);
    const [a1, ...rest] = portfolio.brand.split(' '), t1 = a1 + (rest.length ? ' ' : ''), t2 = rest.join(' ');
    g.font = DF(124); const w1 = g.measureText(t1).width; g.font = DI(124); const w2 = g.measureText(t2).width, x0 = (w - w1 - w2) / 2;
    g.textAlign = 'left'; g.shadowColor = 'rgba(88,208,160,.5)'; g.shadowBlur = 22; g.fillStyle = '#f4efe4'; g.font = DF(124); g.fillText(t1, x0, 160); g.fillStyle = '#9fe3c4'; g.font = DI(124); g.fillText(t2, x0 + w1, 160);
    g.shadowBlur = 0; g.textAlign = 'center'; g.fillStyle = '#9aa59d'; g.font = MF(25); g.fillText(portfolio.role.toUpperCase(), w / 2, 225, w - 120);
  });
  const sm = new THREE.MeshBasicMaterial({ map: signT }); add(new THREE.PlaneGeometry(3.6, 0.95), sm, 0, 4.78, -0.72);
  add(new THREE.PlaneGeometry(3.6, 0.95), sm, 0, 4.78, -1.08).rotation.y = Math.PI;
  light(0xcfffe6, 6, 0, 5.2, 1.8, 9);

  // TV (video loop). Fallback animasi kalau video belum ada.
  for (const x of [-0.9, 0.9]) add(rb(0.1, 0.5, 0.1, 0.02), metal, x, 5.5, -0.9);
  const tvG = new THREE.Group(); tvG.position.set(0, 6.45, -0.9); tvG.rotation.x = -0.05; root.add(tvG);
  add(rb(2.7, 1.55, 0.14, 0.05), M(0x050706, { roughness: 0.4 }), 0, 0, 0, tvG); add(rb(1.1, 0.8, 0.3, 0.05), char, 0, 0, -0.2, tvG);
  const fc = document.createElement('canvas'); fc.width = 480; fc.height = 270; const fg = fc.getContext('2d'), ftex = new THREE.CanvasTexture(fc); ftex.colorSpace = SRGB;
  const drawFallback = t => {
    const gr = fg.createLinearGradient(0, 0, 480, 270); gr.addColorStop(0, '#0b1511'); gr.addColorStop(1, '#16281f'); fg.fillStyle = gr; fg.fillRect(0, 0, 480, 270);
    for (let i = 0; i < 4; i++) { const x = 240 + Math.sin(t * 0.5 + i * 1.7) * 170, y = 135 + Math.cos(t * 0.4 + i * 2.1) * 80, r = fg.createRadialGradient(x, y, 0, x, y, 120); r.addColorStop(0, 'rgba(88,208,160,.22)'); r.addColorStop(1, 'rgba(88,208,160,0)'); fg.fillStyle = r; fg.fillRect(0, 0, 480, 270); }
    fg.textAlign = 'center'; fg.fillStyle = '#f4efe4'; fg.font = DF(46); fg.fillText(portfolio.brand, 240, 138, 420); fg.fillStyle = '#8fa89b'; fg.font = MF(12); fg.fillText('SHOWREEL  ·  taruh video di public/assets/tv.mp4', 240, 170, 440);
    fg.fillStyle = 'rgba(0,0,0,.14)'; for (let y = 0; y < 270; y += 3) fg.fillRect(0, y, 480, 1); ftex.needsUpdate = true;
  };
  drawFallback(0);
  const screenM = new THREE.MeshBasicMaterial({ map: ftex }); add(new THREE.PlaneGeometry(2.5, 1.38), screenM, 0, 0, 0.075, tvG);
  const video = document.createElement('video'); Object.assign(video, { src: portfolio.tv?.video || '', loop: true, muted: true, playsInline: true, crossOrigin: 'anonymous', preload: 'auto' }); video.setAttribute('playsinline', '');
  let fallback = true; const vtex = new THREE.VideoTexture(video); vtex.colorSpace = SRGB;
  video.addEventListener('loadeddata', () => { screenM.map = vtex; screenM.needsUpdate = true; fallback = false; video.play().catch(() => {}); });
  if (portfolio.tv?.video) video.load();
  mark(tvG, { type: 'view', id: 'tv', label: 'TV', noScale: true });
  add(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 6), metal, -1.9, 5.85, -0.9); add(new THREE.BoxGeometry(0.7, 0.03, 0.03), metal, -1.9, 6.3, -0.9); add(new THREE.BoxGeometry(0.5, 0.03, 0.03), metal, -1.9, 6.0, -0.9);

  // Detail sisi dalam & belakang
  for (const x of [-0.9, 0.9]) { add(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 18), wood, x, 0.8, 2.5); add(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 8), metal, x, 0.4, 2.5); }
  add(rb(3.0, 0.08, 0.7, 0.02), wood, 0, 0.98, -1.6);
  add(new THREE.CylinderGeometry(0.25, 0.25, 1.0, 16), M(0x2f7a55, { metalness: 0.4, roughness: 0.4 }), 1.0, 1.52, -1.6); add(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 10), metal, 1.0, 2.08, -1.6);
  add(rb(0.85, 0.5, 0.6, 0.03), wood, -0.9, 1.27, -1.6); add(rb(0.7, 0.4, 0.5, 0.03), dwood, -0.95, 1.72, -1.6);
  add(new THREE.CylinderGeometry(0.09, 0.09, 1.9, 10), metal, 1.7, 3.1, -1.2); add(new THREE.CylinderGeometry(0.15, 0.09, 0.12, 10), metal, 1.7, 4.12, -1.2);
  add(new THREE.TorusGeometry(0.28, 0.05, 8, 20), M(0x0d0f0e), -1.5, 2.7, -1.12);
  const bt = tex(512, 160, (g, w, h) => { g.fillStyle = '#0a0f0d'; g.fillRect(0, 0, w, h); g.strokeStyle = '#58d0a0'; g.lineWidth = 4; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#e8efe9'; g.font = MF(34); g.textAlign = 'center'; g.fillText('BACK OFFICE', w / 2, 76); g.fillStyle = '#58d0a0'; g.font = MF(22); g.fillText('/ staff only', w / 2, 120); });
  add(new THREE.PlaneGeometry(1.4, 0.44), new THREE.MeshBasicMaterial({ map: bt }), 0.1, 2.9, -1.11).rotation.y = Math.PI;
  const lan = glowM(0xfff1d6, 0.7); add(new THREE.CylinderGeometry(0.14, 0.14, 0.3, 12), lan, -2.1, 3.35, -1.25);

  // Lampu jalan (kanan-belakang)
  const LX = 4.6, LZ = -1.8;
  add(new THREE.CylinderGeometry(0.1, 0.14, 5.4, 12), metal, LX, 2.7, LZ); add(rb(0.5, 0.2, 0.5, 0.04), char, LX, 0.1, LZ);
  add(new THREE.BoxGeometry(1.8, 0.08, 0.08), metal, LX, 5.0, LZ);
  for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.34, 20, 16), glowM(0xfff1d6, 0.75), LX + s * 0.85, 4.75, LZ);
  light(0xfff1d6, 6, LX, 5.4, LZ + 0.6, 9);
  const cable = (a, b, sag) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = A.clone().lerp(B, 0.5); m.y -= sag; add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([A, m, B]), 20, 0.03, 6), M(0x0b0d0c), 0, 0, 0); };
  cable([LX - 0.85, 5.0, LZ], [1.9, 5.1, -0.9], 0.9); cable([LX, 5.35, LZ], [1.9, 3.9, -1.1], 1.2);

  // Papan A-frame berisi FOTO PROFIL (-> Identitas)
  const bd = new THREE.Group(); bd.position.set(3.6, 0, 3.2); bd.rotation.y = 0.5; root.add(bd);
  const pt = photoTex(440, 640, portfolio.profileImage, (g, im) => {
    g.fillStyle = '#101614'; g.fillRect(0, 0, 440, 640); g.strokeStyle = '#58d0a0'; g.lineWidth = 4; g.strokeRect(10, 10, 420, 620); g.fillStyle = '#1a2320'; g.fillRect(30, 30, 380, 460);
    if (im) cover(g, im, 30, 30, 380, 460); else { g.fillStyle = '#2c3a35'; g.beginPath(); g.arc(220, 200, 80, 0, 7); g.fill(); g.beginPath(); g.ellipse(220, 440, 140, 110, 0, Math.PI, 0); g.fill(); }
    g.fillStyle = '#f1f6f3'; g.textAlign = 'center'; g.font = DF(60); g.fillText(portfolio.name, 220, 560, 380); g.fillStyle = '#58d0a0'; g.font = MF(20); g.fillText('klik untuk kenalan', 220, 600);
  });
  const panel = new THREE.Group(); panel.position.y = 1.15; panel.rotation.x = -0.1; bd.add(panel);
  add(rb(1.3, 1.9, 0.08, 0.04), dwood, 0, 0, 0, panel); add(new THREE.PlaneGeometry(1.2, 1.74), new THREE.MeshBasicMaterial({ map: pt }), 0, 0, 0.05, panel);
  for (const s of [-1, 1]) add(rb(0.08, 1.5, 0.08, 0.02), dwood, s * 0.5, 0.65, -0.35, bd).rotation.x = 0.28;
  mark(bd, { type: 'section', id: portfolio.sections.find(s => s.type === 'about')?.id || 'about', label: 'Identitas' });

  // Tiang papan menu (tombol navigasi)
  const n = portfolio.sections.length, step = Math.min(0.64, 4.2 / n), PX = -5.6, PZ = 1.2, H = Math.max(5.6, 1.6 + n * step + 0.7);
  add(new THREE.CylinderGeometry(0.08, 0.1, H, 12), metal, PX, H / 2, PZ); add(rb(0.6, 0.16, 0.6, 0.04), char, PX, 0.08, PZ); add(new THREE.SphereGeometry(0.14, 12, 10), glowM(GREEN, 0.8), PX, H + 0.1, PZ);
  const sh = new THREE.Shape(), w = 2.1, h = 0.46, p = 0.26; sh.moveTo(-w / 2, -h / 2); sh.lineTo(w / 2 - p, -h / 2); sh.lineTo(w / 2, 0); sh.lineTo(w / 2 - p, h / 2); sh.lineTo(-w / 2, h / 2); sh.closePath();
  const arrow = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false }); arrow.translate(0, 0, -0.04); const edges = new THREE.EdgesGeometry(arrow);
  portfolio.sections.forEach((sec, i) => {
    const dir = i % 2 ? -1 : 1, g = new THREE.Group(); g.position.set(PX + dir * 0.8, H - 0.9 - i * step, PZ); g.rotation.y = (i % 3 - 1) * 0.12; root.add(g);
    const body = new THREE.Mesh(arrow, M(0x131917, { emissive: GREEN, emissiveIntensity: 0.06 })); body.scale.x = dir; g.add(body);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: GREEN })); line.scale.x = dir; g.add(line);
    const t = tex(512, 104, (c, W, Hh) => { c.fillStyle = '#58d0a0'; c.font = MF(30); c.textAlign = 'left'; c.fillText(String(i + 1).padStart(2, '0'), 24, 66); c.fillStyle = '#f1f6f3'; c.font = HF(44); c.fillText(sec.label, 100, 68, 370); });
    add(new THREE.PlaneGeometry(1.75, 0.355), new THREE.MeshBasicMaterial({ map: t, transparent: true }), -dir * 0.1, 0, 0.05, g);
    mark(g, { type: 'section', id: sec.id, label: sec.label });
  });
  light(0xdfffee, 5, PX + 1.2, 3.8, PZ + 2.5, 8);


  // ---- Aset interaktif per menu (klik papan di tiang ATAU objeknya langsung) ----
  const sid = t => portfolio.sections.find(x => x.type === t)?.id;

  // SKILL -> toples biji kopi di rak dalam gerobak (tinggi isi = level)
  if (sid('skills')) {
    const list = portfolio.skills.flatMap(g => g.items), n = list.length, sp = Math.min(0.42, 3.7 / Math.max(n, 1));
    add(rb(4.0, 0.06, 0.5, 0.02), wood, 0, 2.2, -0.78); light(0xffe2b8, 6, 0, 2.7, 0.2, 5);
    list.forEach((k, i) => {
      const g = new THREE.Group(); g.position.set((i - (n - 1) / 2) * sp, 2.23, -0.78); root.add(g);
      const lv = Math.max(0.08, Math.min(1, (+k.level || 50) / 100));
      add(new THREE.CylinderGeometry(0.15, 0.15, 0.46 * lv, 14), M(0x3a2a20, { roughness: 0.9 }), 0, 0.23 * lv, 0, g);
      add(new THREE.CylinderGeometry(0.17, 0.17, 0.5, 14), new THREE.MeshStandardMaterial({ color: 0xcfe9df, transparent: true, opacity: 0.2, roughness: 0.1, depthWrite: false }), 0, 0.25, 0, g);
      add(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 14), M(0x1d5c40), 0, 0.53, 0, g);
      const lt = tex(256, 96, (c, W, H) => { c.fillStyle = '#e9ece8'; c.fillRect(0, 0, W, H); c.fillStyle = '#0c1210'; c.font = HF(40); c.textAlign = 'center'; c.fillText(k.name, W / 2, 62, W - 16); });
      add(new THREE.PlaneGeometry(0.3, 0.11), new THREE.MeshBasicMaterial({ map: lt }), 0, 0.2, 0.175, g);
      mark(g, { type: 'section', id: sid('skills'), focus: i, label: `${k.name} · ${k.level}%` });
    });
  }

  // PENGALAMAN -> tali jemuran polaroid (foto dari experience[].images)
  if (sid('experience')) {
    const L = portfolio.experience.slice(0, 8), n = L.length, curve = new THREE.CatmullRomCurve3([new THREE.Vector3(-2.15, 3.34, 1.85), new THREE.Vector3(0, 3.08, 1.85), new THREE.Vector3(2.15, 3.34, 1.85)]);
    add(new THREE.TubeGeometry(curve, 24, 0.012, 5), M(0x0b0d0c), 0, 0, 0);
    const sc = Math.min(1, 4 / (n * 0.56 + 0.1));
    L.forEach((x, i) => {
      const pos = curve.getPoint((i + 0.5) / n), g = new THREE.Group(); g.position.set(pos.x, pos.y - 0.34 * sc, pos.z); g.rotation.z = Math.sin(i * 2.3) * 0.09; g.scale.setScalar(sc); root.add(g);
      const src = (x.images && x.images[0]) || x.image || '';
      const t = photoTex(300, 372, src, (c, im) => { c.fillStyle = '#ecebe5'; c.fillRect(0, 0, 300, 372); c.fillStyle = '#1b2420'; c.fillRect(18, 18, 264, 264); if (im) cover(c, im, 18, 18, 264, 264); else { c.fillStyle = '#34463e'; c.font = HF(110); c.textAlign = 'center'; c.fillText((x.title || '?')[0], 150, 190); }
        c.fillStyle = '#16201b'; c.textAlign = 'center'; c.font = DF(32); c.fillText(x.title || '', 150, 326, 262); c.fillStyle = '#4a5a52'; c.font = MF(19); c.fillText(x.period || '', 150, 352, 262); });
      add(new THREE.PlaneGeometry(0.5, 0.62), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }), 0, 0, 0, g); add(rb(0.04, 0.09, 0.02, 0.01), M(0xe8ece9), 0, 0.33, 0.01, g);
      mark(g, { type: 'section', id: sid('experience'), focus: i, label: x.title });
    });
  }

  // PROJECT -> papan menu kopi (tiap baris = satu project, bisa diklik langsung)
  if (sid('projects')) {
    const L = portfolio.projects.slice(0, 9), n = Math.max(L.length, 1), rowH = Math.min(62, 540 / n), mg = new THREE.Group(); mg.position.set(-3.5, 0, 3.0); mg.rotation.y = 0.6; root.add(mg);
    const mt = tex(512, 768, (g, w, h) => {
      g.fillStyle = '#0f1a15'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(240,244,241,.55)'; g.setLineDash([10, 8]); g.lineWidth = 3; g.strokeRect(18, 18, w - 36, h - 36); g.setLineDash([]);
      g.textAlign = 'center'; g.fillStyle = '#f1f6f3'; g.font = DI(112); g.fillText('Menu', w / 2, 125); g.fillStyle = '#58d0a0'; g.font = MF(22); g.fillText('~ pilih project ~', w / 2, 160);
      L.forEach((p, i) => { const y = 190 + (i + 0.5) * rowH; g.textAlign = 'left'; g.fillStyle = '#f1f6f3'; g.font = DF(Math.min(42, rowH * 0.7)); g.fillText(p.name, 44, y + 10, 290); g.textAlign = 'right'; g.fillStyle = '#8fa399'; g.font = MF(17); g.fillText(p.category || '', w - 44, y + 6, 150);
        g.strokeStyle = 'rgba(255,255,255,.18)'; g.setLineDash([3, 6]); g.beginPath(); g.moveTo(44, y + rowH / 2); g.lineTo(w - 44, y + rowH / 2); g.stroke(); g.setLineDash([]); });
    });
    const bp = new THREE.Group(); bp.position.y = 1.55; bp.rotation.x = -0.08; mg.add(bp);
    add(rb(1.9, 2.75, 0.1, 0.05), dwood, 0, 0, 0, bp); add(new THREE.PlaneGeometry(1.74, 2.6), new THREE.MeshBasicMaterial({ map: mt }), 0, 0, 0.056, bp);
    for (const x of [-0.7, 0.7]) add(rb(0.08, 2.2, 0.08, 0.02), dwood, x, 1.0, -0.4, mg).rotation.x = 0.3;
    mark(mg, { type: 'section', id: sid('projects'), label: 'Menu Project' });
    L.forEach((p, i) => {
      const hl = new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0, depthWrite: false }), r = add(new THREE.PlaneGeometry(1.6, (rowH / 768) * 2.6), hl, 0, ((384 - (190 + (i + 0.5) * rowH)) / 768) * 2.6, 0.065, bp);
      mark(r, { type: 'section', id: sid('projects'), focus: i, label: p.name, noScale: true, hl });
    });
  }

  // TESTIMONI -> papan gabus dengan sticky notes
  if (sid('testimonials')) {
    const L = portfolio.testimonials.slice(0, 8), cg2 = new THREE.Group(); cg2.position.set(5.7, 0, 2.5); cg2.rotation.y = 0.3; root.add(cg2);
    const bp = new THREE.Group(); bp.position.y = 1.65; bp.rotation.x = -0.06; cg2.add(bp);
    add(rb(2.1, 1.6, 0.08, 0.04), dwood, 0, 0, 0, bp); add(rb(1.94, 1.44, 0.04, 0.02), M(0x5a4634, { roughness: 1 }), 0, 0, 0.04, bp);
    for (const x of [-0.8, 0.8]) add(rb(0.08, 1.3, 0.08, 0.02), dwood, x, 0.58, -0.35, cg2).rotation.x = 0.28;
    const cols = ['#e9e4d2', '#cfe8d9', '#dcdcd6'];
    L.forEach((t, i) => {
      const g = new THREE.Group(); g.position.set(-0.7 + (i % 4) * 0.47, 0.34 - Math.floor(i / 4) * 0.62, 0.075); g.rotation.z = Math.sin(i * 1.7) * 0.1; bp.add(g);
      const nt = tex(256, 256, (c, W, H) => { c.fillStyle = cols[i % 3]; c.fillRect(0, 0, W, H); c.fillStyle = '#16201b'; c.font = DI(31); c.textAlign = 'left'; wrap(c, '“' + String(t.text).slice(0, 70) + '”', 18, 52, W - 36, 32, 5); c.fillStyle = '#4a5a52'; c.font = MF(20); c.fillText('— ' + t.name, 18, H - 20, W - 36); });
      add(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: nt }), 0, 0, 0, g); add(new THREE.SphereGeometry(0.025, 8, 6), M(GREEN), 0, 0.17, 0.02, g);
      mark(g, { type: 'section', id: sid('testimonials'), focus: i, label: t.name });
    });
  }

  // KONTAK -> kotak surat
  if (sid('contact')) {
    const mb = new THREE.Group(); mb.position.set(7.2, 0, 0.8); mb.rotation.y = -0.45; root.add(mb);
    add(rb(0.12, 1.1, 0.12, 0.02), metal, 0, 0.55, 0, mb); add(rb(0.8, 0.5, 0.55, 0.1), M(0x1c2622, { metalness: 0.4, roughness: 0.5 }), 0, 1.3, 0, mb);
    add(rb(0.04, 0.34, 0.04, 0.01), M(GREEN), 0.43, 1.45, 0.1, mb); add(rb(0.12, 0.08, 0.04, 0.01), M(GREEN), 0.47, 1.62, 0.1, mb);
    const ml = tex(256, 96, (c, W, H) => { c.fillStyle = '#0c1210'; c.fillRect(0, 0, W, H); c.fillStyle = '#f1f6f3'; c.font = HF(46); c.textAlign = 'center'; c.fillText('KONTAK', W / 2, 64); });
    add(new THREE.PlaneGeometry(0.6, 0.22), new THREE.MeshBasicMaterial({ map: ml }), 0, 1.3, 0.282, mb);
    mark(mb, { type: 'section', id: sid('contact'), label: 'Kontak' });
  }

  // Espresso machine (dekorasi di meja)
  add(rb(0.8, 0.5, 0.5, 0.06), metal, -1.6, 2.05, 1.5); add(rb(0.84, 0.08, 0.54, 0.03), M(0x0d0f0e), -1.6, 2.34, 1.5); add(new THREE.CylinderGeometry(0.07, 0.07, 0.12, 10), M(0x777f7b, { metalness: 0.8 }), -1.45, 1.92, 1.78);
  for (const x of [-0.3, 0.5]) { add(new THREE.CylinderGeometry(0.11, 0.08, 0.13, 14), cream, x, 1.87, 1.55); add(new THREE.CylinderGeometry(0.16, 0.16, 0.015, 16), cream, x, 1.81, 1.55); }

  // Partikel debu halus
  const NP = 140, pp = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) { pp[i * 3] = (Math.random() - 0.5) * 20; pp[i * 3 + 1] = Math.random() * 8; pp[i * 3 + 2] = (Math.random() - 0.5) * 20; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xbfe9d2, size: 0.05, transparent: true, opacity: 0.45, depthWrite: false })); root.add(dust);

  let lastFb = 0;
  return {
    hot,
    views: {
      home: { pos: { x: 8.2, y: 4.4, z: 12.5 }, target: { x: 0.4, y: 2.9, z: 0 } },
      sign: { pos: { x: -2.8, y: 3.2, z: 7.8 }, target: { x: -5.6, y: 3.0, z: 1.2 } },
      board: { pos: { x: 5.6, y: 2.2, z: 7.2 }, target: { x: 3.6, y: 1.5, z: 3.2 } },
      jars: { pos: { x: 0, y: 2.4, z: 5.4 }, target: { x: 0, y: 2.4, z: -0.8 } },
      line: { pos: { x: 0, y: 2.8, z: 6.0 }, target: { x: 0, y: 3.0, z: 1.8 } },
      menu: { pos: { x: -1.2, y: 2.1, z: 7.4 }, target: { x: -3.5, y: 1.6, z: 3.0 } },
      cork: { pos: { x: 5.2, y: 2.1, z: 6.2 }, target: { x: 5.7, y: 1.7, z: 2.5 } },
      mail: { pos: { x: 5.6, y: 1.9, z: 4.6 }, target: { x: 7.2, y: 1.2, z: 0.8 } },
      tv: { pos: { x: 2.6, y: 6.2, z: 7.6 }, target: { x: 0, y: 5.8, z: -0.9 } },
      back: { pos: { x: -5.2, y: 3.8, z: -10.5 }, target: { x: 0, y: 2.7, z: -0.5 } }
    },
    setPower(v) { power = v; lights.forEach(l => (l.intensity = l.userData.base * v)); },
    play() { if (!fallback) video.play().catch(() => {}); else if (portfolio.tv?.video) video.play().catch(() => {}); },
    update(t) {
      if (fallback && t - lastFb > 0.06) { lastFb = t; drawFallback(t); }
      const a = dust.geometry.attributes.position; for (let i = 0; i < NP; i++) { a.array[i * 3 + 1] += 0.001 + Math.sin(t + i) * 0.0008; if (a.array[i * 3 + 1] > 8) a.array[i * 3 + 1] = 0; } a.needsUpdate = true;
      pulses.forEach((m, k) => (m.emissiveIntensity = m.userData.i * power * (1 + Math.sin(t * 1.6 + k) * 0.08)));
    }
  };
}
