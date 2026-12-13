import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { portfolio } from './data/portfolio.js';
import { buildCart } from './scene/cart.js';
import { Panels } from './ui/panels.js';

const $ = id => document.getElementById(id), isTouch = matchMedia('(pointer:coarse)').matches;
const pct = { v: 0 }, t0 = performance.now();
const toPct = v => gsap.to(pct, { v, duration: 0.8, ease: 'power1.out', onUpdate: () => ($('pctN').textContent = Math.round(pct.v)) });
toPct(12);
const renderer = new THREE.WebGLRenderer({ antialias: !isTouch, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
$('app').appendChild(renderer.domElement); const dom = renderer.domElement;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(isTouch ? 50 : 40, innerWidth / innerHeight, 0.1, 120);
const bgc = document.createElement('canvas'); bgc.width = 2; bgc.height = 256; { const g = bgc.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#060908'); gr.addColorStop(1, '#13231c'); g.fillStyle = gr; g.fillRect(0, 0, 2, 256); }
scene.background = new THREE.CanvasTexture(bgc); scene.background.colorSpace = THREE.SRGBColorSpace; scene.fog = new THREE.Fog(0x0a120f, 20, 48);
scene.add(new THREE.HemisphereLight(0xc9ffe6, 0x08110d, 0.55));
const key = new THREE.DirectionalLight(0xfff0dc, 0.75); key.position.set(6, 10, 8); scene.add(key);
const rim = new THREE.DirectionalLight(0x58d0a0, 0.6); rim.position.set(-8, 6, -9); scene.add(rim);
{ const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, 'rgba(88,208,160,.5)'); gr.addColorStop(1, 'rgba(88,208,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.scale.set(34, 20, 1); sp.position.set(0, 5, -16); scene.add(sp); }
let composer = null;
if (!isTouch) { composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera)); composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.22, 0.5, 0.92)); composer.addPass(new OutputPass()); }

await Promise.race([Promise.all([document.fonts.load('40px "Instrument Serif"'), document.fonts.load('italic 40px "Instrument Serif"'), document.fonts.load('700 20px "Manrope"'), document.fonts.load('500 20px "DM Mono"')]), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
toPct(45); await new Promise(r => setTimeout(r, 30));
const cart = buildCart(scene, portfolio), V = cart.views, secs = portfolio.sections, secMap = Object.fromEntries(secs.map((s, i) => [s.id, { ...s, i }]));
camera.position.set(9, 4.4, 12); const controls = new OrbitControls(camera, dom);
Object.assign(controls, { enableDamping: true, dampingFactor: 0.07, enablePan: false, minDistance: 3, maxDistance: 30, minPolarAngle: 0.35, maxPolarAngle: 1.55, enabled: false, rotateSpeed: 0.7, autoRotateSpeed: 1.4 });
controls.target.set(-0.2, 2.9, 0);
const VIEW = { about: 'board', skills: 'jars', experience: 'line', projects: 'menu', testimonials: 'cork', contact: 'mail' }, viewFor = s => s.view || VIEW[s.type] || 'sign';
const state = { intro: true, locked: true, cur: 'home', silent: false }, vo = { x: 0, y: 0 }; let lx = -1, ly = -1;

const fit = () => Math.max(1, Math.pow(1.25 / (innerWidth / innerHeight), 0.8));
function fly(v, dur = 1.5) {
  controls.enabled = false; const k = fit(), t = v.target, p = { x: t.x + (v.pos.x - t.x) * k, y: t.y + (v.pos.y - t.y) * k, z: t.z + (v.pos.z - t.z) * k };
  gsap.killTweensOf([camera.position, controls.target]);
  gsap.timeline({ onComplete: () => (controls.enabled = true) }).to(camera.position, { ...p, duration: dur, ease: 'power3.inOut' }, 0).to(controls.target, { ...t, duration: dur, ease: 'power3.inOut' }, 0);
}
// Geser tampilan agar gerobak tidak tertutup panel
const shift = on => { const d = innerWidth > 900; gsap.to(vo, { x: on && d ? (Math.min(480, innerWidth * 0.42) + 16) / 2 : 0, y: on && !d ? innerHeight * 0.17 : 0, duration: 0.8, ease: 'power3.inOut' }); document.body.classList.toggle('pan', on); };
const setNav = id => document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.go === id));
const panels = new Panels(portfolio, () => { if (state.silent) return; state.cur = 'home'; setNav('home'); shift(false); fly(V.home); });

function go(id, focus) {
  if (state.locked) return; const s = secMap[id]; state.cur = id; $('backBtn').textContent = id === 'back' ? 'Lihat depan' : id === 'tv' ? 'Kembali' : 'Lihat belakang'; setNav(s ? id : id === 'home' ? 'home' : '');
  if (s) { fly(V[viewFor(s)], 1.4); panels.open(s, s.i, focus); shift(true); }
  else { state.silent = true; panels.close(); state.silent = false; shift(false); fly(V[id]); }
}
$('backBtn').addEventListener('click', () => go(state.cur === 'back' || state.cur === 'tv' ? 'home' : 'back'));
$('rotateBtn').addEventListener('click', e => { controls.autoRotate = !controls.autoRotate; e.currentTarget.setAttribute('aria-pressed', controls.autoRotate); });
addEventListener('keydown', e => { if (e.code === 'Escape') panels.close(); });

// Klik / hover
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, hover = null;
function pick(e) {
  const r = dom.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, camera);
  const h = ray.intersectObjects(cart.hot, true)[0]; if (!h) return null; let o = h.object; while (o && !o.userData.hot) o = o.parent; return o || null;
}
dom.addEventListener('pointerdown', e => (down = { x: e.clientX, y: e.clientY }));
dom.addEventListener('pointerup', e => {
  if (down && !state.locked && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) { const o = pick(e); if (o) { $('tag').classList.remove('show'); go(o.userData.id, o.userData.focus); } } down = null;
});
dom.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || state.locked || down) return; const o = pick(e), tag = $('tag');
  if (o !== hover) {
    if (hover) { gsap.to(hover.scale, { x: 1, y: 1, z: 1, duration: 0.2 }); if (hover.userData.hl) gsap.to(hover.userData.hl, { opacity: 0, duration: 0.2 }); }
    if (o) { if (!o.userData.noScale) gsap.to(o.scale, { x: 1.06, y: 1.06, z: 1.06, duration: 0.2 }); if (o.userData.hl) gsap.to(o.userData.hl, { opacity: 0.18, duration: 0.2 }); } hover = o;
  }
  dom.style.cursor = o ? 'pointer' : 'grab'; tag.classList.toggle('show', !!o); if (o) { tag.textContent = o.userData.label; tag.style.left = e.clientX + 'px'; tag.style.top = e.clientY + 'px'; }
});

// Loading: hitam + cangkir putih + persen -> masuk otomatis
toPct(80); await new Promise(r => setTimeout(r, Math.max(0, 1800 - (performance.now() - t0)))); toPct(100); await new Promise(r => setTimeout(r, 1000));
$('intro').classList.add('out'); setTimeout(() => $('intro').classList.add('hidden'), 1000);
cart.play(); state.intro = false; fly(V.home, 2.8); $('hud').classList.remove('hidden'); setNav('home');
const pw = { v: 0.3 }; gsap.to(pw, { v: 1, duration: 2.5, ease: 'power2.inOut', onUpdate: () => cart.setPower(pw.v) });
gsap.from('.hud-logo,.hud-tools,#tip', { y: 16, opacity: 0, duration: 0.8, stagger: 0.1, delay: 1.2 }); setTimeout(() => (state.locked = false), 1800);

addEventListener('resize', () => { lx = -1; camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); composer?.setSize(innerWidth, innerHeight); if (!state.locked && !state.intro) { shift(panels.isOpen); const s = secMap[state.cur]; fly(V[s ? viewFor(s) : state.cur] || V.home, 0.5); } });
renderer.setSize(innerWidth, innerHeight); composer?.setSize(innerWidth, innerHeight);
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  if (state.intro) camera.position.set(Math.sin(t * 0.22) * 11, 4.2, Math.cos(t * 0.22) * 11 + 1);
  cart.update(t); controls.update();
  if (vo.x !== lx || vo.y !== ly) { lx = vo.x; ly = vo.y; vo.x || vo.y ? camera.setViewOffset(innerWidth, innerHeight, vo.x, vo.y, innerWidth, innerHeight) : camera.clearViewOffset(); }
  composer ? composer.render() : renderer.render(scene, camera);
});
