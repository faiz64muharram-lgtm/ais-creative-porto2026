import gsap from 'gsap';
// Panel isi portfolio. Semua konten dari portfolio.js. Tipe baru: tambah di `views`.
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = (label, href, primary) => !href || href === '#'
  ? `<span class="btn off" title="Link belum diatur di src/data/portfolio.js">${E(label)}</span>`
  : `<a class="btn${primary ? ' primary' : ''}" href="${E(href)}" target="_blank" rel="noopener noreferrer">${E(label)}</a>`;
const thumb = (src, name, cls = '') => `<div class="thumb ${cls}"><span>${E((name || '?')[0])}</span><img src="${E(src)}" alt="" loading="lazy" onerror="this.remove()"></div>`;
const LABEL = { email: 'Email', whatsapp: 'WhatsApp', github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram' };

const views = {
  about: (a, P) => `<div class="id">${thumb(P.profileImage, P.name, 'avatar')}<div><h3>${E(P.name)}</h3><p class="mono">${E(P.role)}</p></div></div>
    <p class="lead">${E(a.bio)}</p><dl class="facts">${(a.facts || []).map(f => `<div><dt>${E(f.label)}</dt><dd>${E(f.value)}</dd></div>`).join('')}</dl>`,
  skills: g => { let n = 0; return g.map(x => `<h3 class="grp">${E(x.group)}</h3>${x.items.map(i => `<div class="sk" data-i="${n++}"><div class="row"><b>${E(i.name)}</b><span class="mono">${E(i.level)}%</span></div><div class="meter"><i style="width:${Math.max(0, Math.min(100, +i.level || 0))}%"></i></div><p>${E(i.desc)}</p></div>`).join('')}`).join(''); },
  experience: l => `<ol class="tl">${l.map((x, i) => { const im = x.images || (x.image ? [x.image] : []); return `<li data-i="${i}"><span class="mono">${E(x.period)}</span><h3>${E(x.title)}</h3><em>${E(x.place)}</em><p>${E(x.desc)}</p>${im.length ? `<div class="xp">${im.map(u => thumb(u, x.title)).join('')}</div>` : ''}</li>`; }).join('')}</ol>`,
  projects: l => `<div class="cards">${l.map((p, i) => `<button class="card" data-p="${i}">${thumb(p.image, p.name)}<span class="pill">${E(p.category)}</span><b>${E(p.name)}</b></button>`).join('')}</div>`,
  testimonials: l => l.map((t, i) => `<blockquote data-i="${i}"><p>“${E(t.text)}”</p><footer><b>${E(t.name)}</b><span class="mono">${E(t.role)}</span></footer></blockquote>`).join(''),
  contact: c => { const keys = [...Object.keys(LABEL).filter(k => k in c), ...Object.keys(c).filter(k => !(k in LABEL) && k !== 'intro')];
    return `<p class="lead">${E(c.intro || '')}</p><div class="actions col">${keys.map((k, i) => link(LABEL[k] || k, k === 'email' && c[k]?.includes('@') ? 'mailto:' + c[k] : c[k], i === 0)).join('')}</div>`; },
  text: s => (s.content || []).map(t => `<p class="lead">${E(t)}</p>`).join('')
};
const detail = p => `<button class="back" data-back>← Semua project</button>${thumb(p.image, p.name, 'hero')}<span class="pill">${E(p.category)}${p.year ? ' · ' + E(p.year) : ''}</span><h3>${E(p.name)}</h3><p class="lead">${E(p.description)}</p>
  <ul class="chips">${(p.technologies || []).map(t => `<li>${E(t)}</li>`).join('')}</ul><div class="actions">${link('Live Demo', p.demo, true)}${link('GitHub', p.github)}</div>`;

export class Panels {
  constructor(P, onClose) {
    this.P = P; this.onClose = onClose; this.isOpen = false;
    this.layer = document.getElementById('panelLayer');
    this.layer.innerHTML = '<aside class="panel" role="dialog" aria-modal="false"><header><span class="kicker mono"></span><h2></h2><button class="close" aria-label="Tutup">×</button></header><div class="scroll"></div></aside>';
    this.el = this.layer.firstChild; this.body = this.el.querySelector('.scroll'); this.title = this.el.querySelector('h2'); this.kick = this.el.querySelector('.kicker');
    this.el.querySelector('.close').addEventListener('click', () => this.close());
    this.body.addEventListener('click', e => {
      const c = e.target.closest('[data-p]'); if (c) { this.body.innerHTML = detail(this.list[+c.dataset.p]); this.body.scrollTop = 0; }
      if (e.target.closest('[data-back]')) { this.body.innerHTML = views.projects(this.list); this.body.scrollTop = 0; }
    });
  }
  open(sec, index, focus) {
    const P = this.P, d = sec.data ?? P[sec.id] ?? P[sec.type]; this.list = sec.type === 'projects' ? d : null;
    this.kick.textContent = String(index + 1).padStart(2, '0'); this.title.textContent = sec.title || { about: 'Identitas Diri' }[sec.type] || sec.label;
    this.body.innerHTML = (views[sec.type] || views.text)(d ?? sec, P); this.body.scrollTop = 0;
    if (focus != null) {
      if (sec.type === 'projects' && this.list?.[focus]) this.body.innerHTML = detail(this.list[focus]);
      else { const t = this.body.querySelector(`[data-i="${focus}"]`); if (t) setTimeout(() => { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1800); }, 450); }
    }
    const was = this.isOpen; this.isOpen = true; this.layer.classList.add('show'); gsap.killTweensOf(this.el);
    const m = innerWidth <= 900; gsap.fromTo(this.el, m ? { y: 80, opacity: 0 } : { x: 50, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: was ? 0.25 : 0.55, ease: 'power3.out' });
  }
  close() {
    if (!this.isOpen) return; this.isOpen = false; this.onClose?.();
    const m = innerWidth <= 900; gsap.to(this.el, { ...(m ? { y: 80 } : { x: 50 }), opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => { if (!this.isOpen) this.layer.classList.remove('show'); } });
  }
}
