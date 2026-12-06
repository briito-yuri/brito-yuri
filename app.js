'use strict';

/* ============================================================
   ESTADO DE IDIOMA (PT / EN / DE) — FONTE ÚNICA EM i18n.js
   ============================================================ */
const I18N = window.PORTFOLIO_I18N || {};
let currentLang = 'pt';
let currentIndex = 0;
let animsPaused = false;

function getDict() {
  return I18N[currentLang] || I18N.pt;
}

/* ============================================================
   1. MODAIS — TRAJETÓRIA & TECNOLOGIAS (TRILÍNGUE)
   ============================================================ */
const trajDialog = document.getElementById('trajetoria-modal');
const techDialog = document.getElementById('tech-modal');
const eduDialog = document.getElementById('edu-modal');
let lastFocusEl = null;

function openDialogSafe(dlg) {
  if (!dlg) return;
  if (typeof dlg.showModal === 'function') {
    dlg.showModal();
  } else {
    dlg.setAttribute('open', '');
  }
}

function closeDialogSafe(dlg) {
  if (!dlg) return;
  if (typeof dlg.close === 'function' && dlg.open) {
    dlg.close();
  } else {
    dlg.removeAttribute('open');
  }
}

function openTrajectoryModal(key, triggerEl) {
  const dict = getDict();
  const data = dict && dict.trajectoryModals && dict.trajectoryModals[key];
  if (!data || !trajDialog) return;
  lastFocusEl = triggerEl || null;

  document.getElementById('modal-bar-title').textContent = data.bar;
  document.getElementById('modal-org').textContent = data.org;
  document.getElementById('modal-tag').textContent = data.tag;
  document.getElementById('modal-role').textContent = data.role;
  document.getElementById('modal-summary').textContent = data.summary;
  document.getElementById('modal-section-heading').textContent = data.sectionHeading;
  document.getElementById('modal-takeaway-title').textContent = data.takeawayTitle;
  document.getElementById('modal-takeaway').textContent = data.takeaway;

  const toolsTitle = trajDialog.querySelector('.modal-tools-block h4');
  if (toolsTitle) toolsTitle.textContent = dict.projectLabels.toolsHeading;
  const closeBtn = trajDialog.querySelector('.modal-footer button');
  if (closeBtn) closeBtn.textContent = dict.btnClose;

  const itemsEl = document.getElementById('modal-items');
  itemsEl.replaceChildren();
  for (const item of data.items) {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = item.title;
    const p = document.createElement('p');
    p.textContent = item.desc;
    li.append(strong, p);
    itemsEl.append(li);
  }

  const toolsEl = document.getElementById('modal-tools');
  toolsEl.replaceChildren();
  for (const tool of data.tools) {
    const li = document.createElement('li');
    li.className = 'chip';
    li.textContent = tool;
    toolsEl.append(li);
  }

  openDialogSafe(trajDialog);
}

function openTechModal(key, triggerEl) {
  const dict = getDict();
  const data = dict && dict.techModals && dict.techModals[key];
  if (!data || !techDialog) return;
  lastFocusEl = triggerEl || null;

  document.getElementById('tmodal-bar-title').textContent = data.bar;
  document.getElementById('tmodal-title').textContent = data.title;
  document.getElementById('tmodal-badge').textContent = data.badge;
  document.getElementById('tmodal-summary').textContent = data.summary;
  document.getElementById('tmodal-list-heading').textContent = data.listHeading;

  const closeBtn = techDialog.querySelector('.modal-footer button');
  if (closeBtn) closeBtn.textContent = dict.btnClose;

  const stackWrap = document.getElementById('tmodal-stack-wrap');
  const stackLabel = document.getElementById('tmodal-stack-label');
  const stackList = document.getElementById('tmodal-stack');
  if (data.stack && data.stack.length > 0) {
    stackWrap.hidden = false;
    stackLabel.textContent = data.stackLabel || dict.projectLabels.toolsHeading;
    stackList.replaceChildren();
    for (const s of data.stack) {
      const li = document.createElement('li');
      li.className = 'chip';
      li.textContent = s;
      stackList.append(li);
    }
  } else {
    stackWrap.hidden = true;
  }

  const projList = document.getElementById('tmodal-projects');
  projList.replaceChildren();
  for (const proj of data.projects) {
    const li = document.createElement('li');
    li.className = 'tech-project-item';

    const head = document.createElement('div');
    head.className = 'tech-project-head';
    const strong = document.createElement('strong');
    strong.textContent = proj.name;
    const tag = document.createElement('span');
    tag.className = 'tech-project-tag';
    tag.textContent = proj.tag;
    head.append(strong, tag);

    const p = document.createElement('p');
    p.textContent = proj.desc;

    li.append(head, p);

    if (proj.href || proj.jumpId) {
      const act = document.createElement('div');
      act.className = 'tech-project-action';
      if (proj.href) {
        const a = document.createElement('a');
        a.className = 'tech-jump-link';
        a.href = proj.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = proj.linkLabel || dict.projectLabels.ctaRepo;
        act.append(a);
      } else if (proj.jumpId) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tech-jump-link';
        btn.textContent = dict.projectLabels.jumpPage;
        btn.addEventListener('click', () => {
          closeDialogSafe(techDialog);
          const target = document.getElementById(proj.jumpId);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        act.append(btn);
      }
      li.append(act);
    }

    projList.append(li);
  }

  openDialogSafe(techDialog);
}

function openEduModal(key, triggerEl) {
  const dict = getDict();
  const data = dict && dict.eduModals && dict.eduModals[key];
  if (!data || !eduDialog) return;
  lastFocusEl = triggerEl || null;
  eduDialog.dataset.activeKey = key;

  document.getElementById('emodal-bar-title').textContent = data.bar;
  document.getElementById('emodal-title').textContent = data.title;
  document.getElementById('emodal-badge').textContent = data.badge;
  document.getElementById('emodal-summary').textContent = data.summary;
  document.getElementById('emodal-section-heading').textContent = data.sectionHeading;

  const closeBtn = eduDialog.querySelector('.modal-footer button');
  if (closeBtn) closeBtn.textContent = dict.btnClose;

  const stackWrap = document.getElementById('emodal-stack-wrap');
  const stackLabel = document.getElementById('emodal-stack-label');
  const stackList = document.getElementById('emodal-stack');
  if (data.stack && data.stack.length > 0) {
    stackWrap.hidden = false;
    stackLabel.textContent = data.stackLabel || dict.projectLabels.toolsHeading;
    stackList.replaceChildren();
    for (const s of data.stack) {
      const li = document.createElement('li');
      li.className = 'chip';
      li.textContent = s;
      stackList.append(li);
    }
  } else {
    stackWrap.hidden = true;
  }

  const modList = document.getElementById('emodal-modules');
  modList.replaceChildren();
  for (const mod of data.modules) {
    const li = document.createElement('li');
    li.className = 'tech-project-item';

    const head = document.createElement('div');
    head.className = 'tech-project-head';
    const strong = document.createElement('strong');
    strong.textContent = mod.name;
    const tag = document.createElement('span');
    tag.className = 'tech-project-tag';
    tag.textContent = mod.tag;
    head.append(strong, tag);

    const p = document.createElement('p');
    p.textContent = mod.desc;

    li.append(head, p);
    modList.append(li);
  }

  openDialogSafe(eduDialog);
}

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => openTrajectoryModal(btn.dataset.modal, btn));
});
document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => closeDialogSafe(trajDialog));
});
document.querySelectorAll('[data-tech]').forEach((btn) => {
  btn.addEventListener('click', () => openTechModal(btn.dataset.tech, btn));
});
document.querySelectorAll('[data-close-tech-modal]').forEach((btn) => {
  btn.addEventListener('click', () => closeDialogSafe(techDialog));
});
document.querySelectorAll('[data-edu]').forEach((btn) => {
  btn.addEventListener('click', () => openEduModal(btn.dataset.edu, btn));
});
document.querySelectorAll('[data-close-edu-modal]').forEach((btn) => {
  btn.addEventListener('click', () => closeDialogSafe(eduDialog));
});

for (const dlg of [trajDialog, techDialog, eduDialog]) {
  if (!dlg) continue;
  dlg.addEventListener('click', (event) => {
    if (event.target === dlg) closeDialogSafe(dlg);
  });
  dlg.addEventListener('close', () => {
    if (lastFocusEl && typeof lastFocusEl.focus === 'function') {
      lastFocusEl.focus();
    }
  });
}

/* ============================================================
   2. BARRA DE ENDEREÇO VIVA & BOTÕES RETRÔ (◀ ▶ ↻)
   ============================================================ */
const sections = Array.from(document.querySelectorAll('[data-route]'));
const addrPath = document.getElementById('addr-path');
const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnTop = document.getElementById('btn-top');

function updateActiveSection(index) {
  const safeIdx = Math.max(0, Math.min(sections.length - 1, index));
  currentIndex = safeIdx;
  const activeSec = sections[safeIdx];
  const dict = getDict();
  if (addrPath) {
    addrPath.textContent = (dict && dict.routes && dict.routes[activeSec.id]) || activeSec.dataset.route || '';
  }
  const activeId = activeSec.id;
  for (const link of navLinks) {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
  }
}

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        const idx = sections.indexOf(visible[0].target);
        if (idx !== -1) updateActiveSection(idx);
      }
    },
    { rootMargin: '-18% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
  );
  sections.forEach((sec) => observer.observe(sec));
}

function goToSection(idx) {
  const safeIdx = Math.max(0, Math.min(sections.length - 1, idx));
  updateActiveSection(safeIdx);
  sections[safeIdx].scrollIntoView({ behavior: 'smooth', block: 'start' });
}

if (btnPrev) btnPrev.addEventListener('click', () => goToSection(currentIndex - 1));
if (btnNext) btnNext.addEventListener('click', () => goToSection(currentIndex + 1));
if (btnTop) {
  btnTop.addEventListener('click', () => {
    btnTop.classList.remove('spinning');
    void btnTop.offsetWidth;
    btnTop.classList.add('spinning');
    goToSection(0);
  });
}

/* ============================================================
   3. TROCA COMPLETA DE IDIOMA (PT / EN / DE)
   ============================================================ */
const langButtons = Array.from(document.querySelectorAll('[data-lang]'));

const LANG_CUE_ACTIVE = {
  pt: '✓ Idioma ativo',
  en: '✓ Active language',
  de: '✓ Aktive Sprache',
};
const LANG_CUE_SWITCH = {
  pt: 'Ver em PT ↗',
  en: 'Switch to EN ↗',
  de: 'Auf DE ansehen ↗',
};

function applyLanguage(lang, persist) {
  const validLang = I18N[lang] ? lang : 'pt';
  currentLang = validLang;
  const d = I18N[validLang];

  document.documentElement.lang = d.htmlLang;
  document.title = d.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', d.metaDesc);

  const skipEl = document.querySelector('.skip-link');
  if (skipEl) skipEl.textContent = d.skipLink;
  const brandSpan = document.querySelector('.win-brand span');
  if (brandSpan) brandSpan.textContent = d.winBrand;
  const addrLabel = document.getElementById('addr-label');
  if (addrLabel) addrLabel.textContent = d.addrLabel;
  if (btnPrev) { btnPrev.title = d.btnPrevTitle; btnPrev.setAttribute('aria-label', d.btnPrevTitle); }
  if (btnNext) { btnNext.title = d.btnNextTitle; btnNext.setAttribute('aria-label', d.btnNextTitle); }
  if (btnTop) { btnTop.title = d.btnTopTitle; btnTop.setAttribute('aria-label', d.btnTopTitle); }

  // Update active switcher pills & clickable flag cards
  for (const btn of langButtons) {
    const targetLang = btn.dataset.lang;
    const active = targetLang === validLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    const cue = btn.querySelector('.lang-switch-cue');
    if (cue) {
      cue.textContent = active ? (LANG_CUE_ACTIVE[validLang] || '✓') : (LANG_CUE_SWITCH[targetLang] || '');
    }
  }

  // Card header titles
  const setBar = (sel, txt) => {
    const el = document.querySelector(sel);
    if (el) el.textContent = txt;
  };
  setBar('#inicio .card-bar-title', d.cards.inicio);
  setBar('#sobre .card-bar-title', d.cards.sobre);
  setBar('#tecnologias .card-bar-title', d.cards.tecnologias);
  setBar('#formacao .card-bar-title', d.cards.formacao);
  setBar('#proj-fns-card .card-bar-title', d.cards.proj0);
  setBar('#proj-psc-card .card-bar-title', d.cards.proj1);
  setBar('#proj-ilha-card .card-bar-title', d.cards.proj2);
  setBar('#proj-painel-card .card-bar-title', d.cards.proj3);
  setBar('#contato .card-bar-title', d.cards.contato);

  // Navigation
  navLinks.forEach((a, i) => {
    if (d.nav[i]) a.textContent = d.nav[i];
  });

  // Hero
  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) heroSub.textContent = d.heroSub;
  const focusTitle = document.querySelector('.focus-title');
  if (focusTitle) focusTitle.textContent = d.focusTitle;
  const focusBody = document.querySelector('.focus-body');
  if (focusBody) {
    focusBody.replaceChildren(
      document.createTextNode(d.focusBodyLines[0]),
      document.createElement('br'),
      document.createTextNode(d.focusBodyLines[1])
    );
  }

  // Sobre mim & Trajetória
  const sobreTitle = document.getElementById('sobre-titulo');
  if (sobreTitle) sobreTitle.textContent = d.aboutTitle;
  const aboutPs = document.querySelectorAll('.about-text p');
  aboutPs.forEach((p, i) => {
    if (d.aboutParagraphs[i]) p.textContent = d.aboutParagraphs[i];
  });
  const trajTitle = document.getElementById('trajetoria-titulo');
  if (trajTitle) trajTitle.textContent = d.trajectoryTitle;
  const trajHint = document.querySelector('.trajectory-hint');
  if (trajHint) trajHint.textContent = d.trajectoryHint;

  const trajKeys = ['acelera', 'vtf', 'fagundes', 'sesi'];
  document.querySelectorAll('.trajectory-item').forEach((li, i) => {
    const key = trajKeys[i];
    const prev = d.trajectoryPreviews[key];
    if (!prev) return;
    const btn = li.querySelector('.btn-mini');
    if (btn) btn.textContent = d.btnSeeMore;
    const meta = li.querySelector('.trajectory-meta');
    if (meta) meta.textContent = prev.meta;
    const desc = li.querySelector('.trajectory-desc');
    if (desc) desc.textContent = prev.desc;
  });

  // Tecnologias
  const techTitle = document.getElementById('tech-titulo');
  if (techTitle) techTitle.textContent = d.techTitle;
  const techHint = document.querySelector('.section-sub-hint');
  if (techHint) {
    const strong = document.createElement('strong');
    strong.textContent = d.techHintStrong;
    techHint.replaceChildren(
      document.createTextNode(d.techHintPrefix),
      strong,
      document.createTextNode(d.techHintSuffix)
    );
  }
  const toggleBtn = document.getElementById('toggle-anim');
  if (toggleBtn) toggleBtn.textContent = animsPaused ? d.animPaused : d.animActive;

  const techStatusMap = [
    d.techStatusProjects,
    d.techStatusUseStudy,
    d.techStatusProjects,
    d.techStatusProjects,
    d.techStatusProjects,
    d.techStatusStudy,
    d.techStatusStudy,
    d.techStatusUseStudy,
  ];
  document.querySelectorAll('.tech-card').forEach((card, i) => {
    const info = card.querySelector('.tech-info');
    if (!info) return;
    if (i === 7) {
      const st = info.querySelector('strong');
      if (st) st.textContent = d.techIaName;
    }
    const spans = info.querySelectorAll('span');
    if (spans[0] && techStatusMap[i]) spans[0].textContent = techStatusMap[i];
    const cue = info.querySelector('.tech-cue');
    if (cue) cue.textContent = d.techCue;
    const trk = info.querySelector('.tech-study-tag');
    if (trk) trk.textContent = d.techTrack;
  });

  // Formação, Cursos e Idiomas
  const eduColHeads = document.querySelectorAll('.edu-columns-head h2');
  eduColHeads.forEach((h, i) => {
    if (d.eduCols[i]) h.textContent = d.eduCols[i];
  });
  const eduHint = document.querySelector('.edu-hint');
  if (eduHint && d.eduHint) eduHint.textContent = d.eduHint;
  const mobLabels = document.querySelectorAll('.mobile-col-label');
  mobLabels.forEach((el, i) => {
    if (d.eduCols[i]) el.textContent = d.eduCols[i];
  });
  document.querySelectorAll('.edu-subcard').forEach((card, i) => {
    const data = d.eduCards[i];
    if (!data) return;
    const badge = card.querySelector('.olive-badge');
    if (badge) badge.textContent = data.badge;
    const gbtn = card.querySelector('.edu-grade-btn');
    if (gbtn && d.eduGradeBtn) gbtn.textContent = d.eduGradeBtn;
    const h3 = card.querySelector('h3');
    if (h3) h3.textContent = data.title;
    card.querySelectorAll('.topic-list li').forEach((li, j) => {
      if (!data.items[j]) return;
      const st = li.querySelector('strong');
      const p = li.querySelector('p');
      if (st) st.textContent = data.items[j][0];
      if (p) p.textContent = data.items[j][1];
    });
  });

  const langHeading = document.querySelector('.lang-heading');
  if (langHeading) langHeading.textContent = d.langHeading;
  document.querySelectorAll('.lang-item').forEach((item, i) => {
    const ld = d.languages[i];
    if (!ld) return;
    const st = item.querySelector('.lang-meta strong');
    const lv = item.querySelector('.lang-level');
    if (st) st.textContent = ld.name;
    if (lv) lv.textContent = ld.level;
  });
  const certLine = document.querySelector('.cert-line');
  if (certLine) certLine.textContent = d.certLine;

  // Projetos
  document.querySelectorAll('.project-card').forEach((card, i) => {
    const pr = d.projects[i];
    if (!pr) return;
    const h2 = card.querySelector('.project-left h2');
    if (h2) h2.textContent = pr.title;
    const leftH3s = card.querySelectorAll('.project-left h3');
    if (leftH3s[0]) leftH3s[0].textContent = d.projectLabels.about;
    if (leftH3s[1]) leftH3s[1].textContent = d.projectLabels.why;
    const leftPs = card.querySelectorAll('.project-left > p');
    if (leftPs[0]) leftPs[0].textContent = pr.about;
    if (leftPs[1]) leftPs[1].textContent = pr.why;
    const cta = card.querySelector('.btn-cta');
    if (cta) cta.textContent = d.projectLabels.ctaRepo;
    const ctaSecondary = card.querySelector('.btn-cta-secondary');
    if (ctaSecondary) ctaSecondary.textContent = d.projectLabels.ctaLive;

    const rightH3s = card.querySelectorAll('.project-right h3');
    if (rightH3s[0]) rightH3s[0].textContent = d.projectLabels.info;
    if (rightH3s[1]) rightH3s[1].textContent = d.projectLabels.studies;

    const infoLis = card.querySelectorAll('.project-right .topic-list:first-of-type li');
    infoLis.forEach((li, j) => {
      if (!pr.info[j]) return;
      const st = li.querySelector('strong');
      const p = li.querySelector('p');
      if (st) st.textContent = pr.info[j][0];
      if (p) p.textContent = pr.info[j][1];
    });
    const studiesP = card.querySelector('.project-right .topic-list:last-of-type p');
    if (studiesP) studiesP.textContent = pr.studies;
  });

  // Contato & Status
  const ctTitle = document.getElementById('contato-titulo');
  if (ctTitle) ctTitle.textContent = d.contactTitle;
  const ctSub = document.querySelector('.contact-sub');
  if (ctSub) ctSub.textContent = d.contactSub;
  const emailBtn = document.querySelector('.contact-links a[href^="mailto:"]');
  if (emailBtn) emailBtn.textContent = d.emailLabel;

  const statusLeft = document.querySelector('.status-left');
  if (statusLeft) {
    const dot = document.createElement('span');
    dot.className = 'status-dot';
    dot.setAttribute('aria-hidden', 'true');
    statusLeft.replaceChildren(dot, document.createTextNode(' ' + d.statusLeft));
  }
  const statusRight = document.querySelector('.status-right');
  if (statusRight) statusRight.textContent = d.statusRight;

  // Sync live address bar route
  updateActiveSection(currentIndex);

  if (persist) {
    try {
      localStorage.setItem('yuri_portfolio_lang', validLang);
    } catch (_) {
      /* ignore storage restrictions */
    }
    try {
      const url = new URL(window.location.href);
      if (validLang === 'pt') url.searchParams.delete('lang');
      else url.searchParams.set('lang', validLang);
      window.history.replaceState(null, '', url);
    } catch (_) {
      /* file:// URLs may disallow replaceState */
    }
  }
}

document.addEventListener('click', (event) => {
  const btn = event.target && event.target.closest ? event.target.closest('[data-lang]') : null;
  if (!btn) return;
  const lang = btn.getAttribute('data-lang');
  if (lang) applyLanguage(lang, true);
});

/* ============================================================
   4. MOTOR 60FPS — BANDEIRAS DE TECIDO REAL (44 POLÍGONOS + LUZ/SOMBRA)
      + 8 ÍCONES DE TECNOLOGIAS FLUIDOS
   ============================================================ */

function createFlagTexture(code) {
  const w = 144;
  const h = 96;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const ctx = off.getContext('2d');

  if (code === 'BR') {
    ctx.fillStyle = '#3b8744';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#deb03c';
    ctx.beginPath();
    ctx.moveTo(w / 2, 11);
    ctx.lineTo(w - 13, h / 2);
    ctx.lineTo(w / 2, h - 11);
    ctx.lineTo(13, h / 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#142b5b';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 22, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = '#fff9e7';
    ctx.lineWidth = 4.6;
    ctx.beginPath();
    ctx.arc(w / 2 - 6, h / 2 + 34, 42, -Math.PI * 0.72, -Math.PI * 0.24);
    ctx.stroke();
    ctx.fillStyle = '#fff9e7';
    const stars = [[62, 55], [70, 60], [78, 56], [73, 41], [82, 62]];
    for (const [sx, sy] of stars) ctx.fillRect(sx, sy, 2.2, 2.2);
    ctx.restore();
  } else if (code === 'UK') {
    ctx.fillStyle = '#142b5b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#fff9e7';
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w, h);
    ctx.moveTo(w, 0); ctx.lineTo(0, h);
    ctx.stroke();
    ctx.strokeStyle = '#b63e2d';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w, h);
    ctx.moveTo(w, 0); ctx.lineTo(0, h);
    ctx.stroke();
    ctx.fillStyle = '#fff9e7';
    ctx.fillRect(w / 2 - 13, 0, 26, h);
    ctx.fillRect(0, h / 2 - 13, w, 26);
    ctx.fillStyle = '#b63e2d';
    ctx.fillRect(w / 2 - 7.5, 0, 15, h);
    ctx.fillRect(0, h / 2 - 7.5, w, 15);
  } else {
    ctx.fillStyle = '#22281e';
    ctx.fillRect(0, 0, w, h / 3);
    ctx.fillStyle = '#b63e2d';
    ctx.fillRect(0, h / 3, w, h / 3);
    ctx.fillStyle = '#deb03c';
    ctx.fillRect(0, (h * 2) / 3, w, h / 3);
  }

  return off;
}

const clothFlagInstances = Array.from(document.querySelectorAll('canvas.cloth-flag')).map((canvas, idx) => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const cssW = 58;
  const cssH = 44;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return {
    canvas,
    ctx,
    cssW,
    cssH,
    phase: idx * 1.45,
    tex: createFlagTexture(canvas.dataset.flag || 'BR'),
  };
});

function renderClothFlag(inst, t) {
  const { ctx, cssW, cssH, phase, tex } = inst;
  ctx.clearRect(0, 0, cssW, cssH);

  const poleX = 5.5;
  const topY = 7;
  ctx.fillStyle = '#142b5b';
  ctx.fillRect(poleX - 1.5, topY - 1, 3, cssH - topY - 1);
  ctx.fillStyle = '#c49228';
  ctx.beginPath();
  ctx.arc(poleX, topY - 1.5, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#142b5b';
  ctx.lineWidth = 1;
  ctx.stroke();

  const startX = poleX + 1.5;
  const flagW = 45;
  const flagH = 29;
  const baseY = topY + 2;
  const slices = 44;
  const srcStep = tex.width / slices;

  const topPts = [];
  const botPts = [];
  let curX = startX;

  function waveY(u) {
    const env = Math.pow(u, 1.12);
    const w1 = Math.sin(u * 5.6 - t * 4.2 + phase);
    const w2 = Math.sin(u * 10.4 - t * 6.9 + phase * 1.35) * 0.30;
    return env * 3.8 * (w1 + w2);
  }

  for (let i = 0; i < slices; i++) {
    const u0 = i / slices;
    const u1 = (i + 1) / slices;
    const dy0 = waveY(u0);
    const dy1 = waveY(u1);
    const rawDx = flagW / slices;
    const slope = (dy1 - dy0) / rawDx;
    const foreshorten = 1 / Math.sqrt(1 + slope * slope * 0.42);
    const drawW = rawDx * foreshorten;
    const yDraw = baseY + dy0;

    ctx.drawImage(
      tex,
      i * srcStep, 0, srcStep + 0.5, tex.height,
      curX, yDraw, drawW + 0.65, flagH
    );

    if (slope < -0.02) {
      const alpha = Math.min(0.28, -slope * 0.36);
      ctx.fillStyle = `rgba(255, 250, 232, ${alpha.toFixed(3)})`;
      ctx.fillRect(curX, yDraw, drawW + 0.5, flagH);
    } else if (slope > 0.02) {
      const alpha = Math.min(0.36, slope * 0.44);
      ctx.fillStyle = `rgba(14, 28, 58, ${alpha.toFixed(3)})`;
      ctx.fillRect(curX, yDraw, drawW + 0.5, flagH);
    }

    topPts.push([curX, yDraw]);
    botPts.push([curX, yDraw + flagH]);
    if (i === slices - 1) {
      topPts.push([curX + drawW, baseY + dy1]);
      botPts.push([curX + drawW, baseY + dy1 + flagH]);
    }
    curX += drawW;
  }

  ctx.strokeStyle = 'rgba(20, 43, 91, 0.85)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(topPts[0][0], topPts[0][1]);
  for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i][0], topPts[i][1]);
  for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1]);
  ctx.closePath();
  ctx.stroke();
}

const techRefs = {
  java: {
    s1: document.querySelector('[data-anim-tech="java"] .j-steam-1'),
    s2: document.querySelector('[data-anim-tech="java"] .j-steam-2'),
    s3: document.querySelector('[data-anim-tech="java"] .j-steam-3'),
  },
  sql: {
    l1: document.querySelector('[data-anim-tech="sql"] .sql-l1'),
    l2: document.querySelector('[data-anim-tech="sql"] .sql-l2'),
    l3: document.querySelector('[data-anim-tech="sql"] .sql-l3'),
    led: document.querySelector('[data-anim-tech="sql"] .sql-led'),
  },
  git: {
    pkt: document.querySelector('[data-anim-tech="git"] .git-packet'),
  },
  html: {
    l: document.querySelector('[data-anim-tech="html"] .html-l'),
    r: document.querySelector('[data-anim-tech="html"] .html-r'),
    s: document.querySelector('[data-anim-tech="html"] .html-s'),
  },
  css: {
    v1: document.querySelector('[data-anim-tech="css"] .css-v1'),
    v2: document.querySelector('[data-anim-tech="css"] .css-v2'),
    h1: document.querySelector('[data-anim-tech="css"] .css-h1'),
    h2: document.querySelector('[data-anim-tech="css"] .css-h2'),
  },
  spring: {
    leaf: document.querySelector('[data-anim-tech="spring"] .spring-leaf'),
    dew: document.querySelector('[data-anim-tech="spring"] .spring-dew'),
  },
  docker: {
    ship: document.querySelector('[data-anim-tech="docker"] .docker-ship'),
    wave: document.querySelector('[data-anim-tech="docker"] .docker-wave'),
  },
  ia: {
    core: document.querySelector('[data-anim-tech="ia"] .ia-core'),
    ring: document.querySelector('[data-anim-tech="ia"] .ia-ring'),
    pins: Array.from(document.querySelectorAll('[data-anim-tech="ia"] .ia-pin')),
  },
};

function renderTechIcons(t) {
  const steamConf = [
    [techRefs.java.s1, 0.0],
    [techRefs.java.s2, 0.33],
    [techRefs.java.s3, 0.66],
  ];
  for (const [el, offset] of steamConf) {
    if (!el) continue;
    const p = (t * 0.48 + offset) % 1;
    const dy = 2.5 - p * 6.0;
    const dx = Math.sin(p * Math.PI * 2) * 1.1;
    const op = Math.sin(p * Math.PI);
    el.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    el.setAttribute('opacity', op.toFixed(3));
  }

  if (techRefs.sql.l1) {
    techRefs.sql.l1.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.6) * 1.3).toFixed(2)})`);
    techRefs.sql.l2.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.6 - 0.7) * 1.0).toFixed(2)})`);
    techRefs.sql.l3.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.6 - 1.4) * 0.7).toFixed(2)})`);
    if (techRefs.sql.led) {
      const glow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 5.0));
      techRefs.sql.led.setAttribute('opacity', glow.toFixed(2));
    }
  }

  if (techRefs.git.pkt) {
    const p = (t * 0.42) % 1;
    let gx = 16.5;
    let gy = 12.5;
    if (p < 0.5) {
      gy = 12.5 + (p / 0.5) * 15.0;
    } else {
      const k = (p - 0.5) / 0.5;
      gx = 16.5 + k * 8.0;
      gy = 16.5 + k * 5.0;
    }
    techRefs.git.pkt.setAttribute('cx', gx.toFixed(2));
    techRefs.git.pkt.setAttribute('cy', gy.toFixed(2));
  }

  if (techRefs.html.l) {
    const spread = Math.sin(t * 2.7) * 1.8;
    techRefs.html.l.setAttribute('transform', `translate(${(-spread).toFixed(2)} 0)`);
    techRefs.html.r.setAttribute('transform', `translate(${spread.toFixed(2)} 0)`);
    const tilt = Math.sin(t * 2.7) * 5.5;
    techRefs.html.s.setAttribute('transform', `rotate(${tilt.toFixed(2)} 20 20)`);
  }

  if (techRefs.css.v1) {
    const dx = Math.sin(t * 2.4) * 1.3;
    const dy = Math.cos(t * 2.4) * 1.1;
    techRefs.css.v1.setAttribute('transform', `translate(${(-dx).toFixed(2)} 0)`);
    techRefs.css.v2.setAttribute('transform', `translate(${dx.toFixed(2)} 0)`);
    techRefs.css.h1.setAttribute('transform', `translate(0 ${(-dy).toFixed(2)})`);
    techRefs.css.h2.setAttribute('transform', `translate(0 ${dy.toFixed(2)})`);
  }

  if (techRefs.spring.leaf) {
    const ang = Math.sin(t * 2.1) * 5.0 + Math.sin(t * 4.7) * 1.4;
    techRefs.spring.leaf.setAttribute('transform', `rotate(${ang.toFixed(2)} 10 30)`);
    if (techRefs.spring.dew) {
      const p = (t * 0.45) % 1;
      techRefs.spring.dew.setAttribute('transform', `translate(${(Math.sin(p * 6) * 1.5).toFixed(2)} ${(-p * 6).toFixed(2)})`);
      techRefs.spring.dew.setAttribute('opacity', Math.sin(p * Math.PI).toFixed(3));
    }
  }

  if (techRefs.docker.ship) {
    const bobY = Math.sin(t * 2.8) * 1.5;
    const pitch = Math.cos(t * 2.8) * 3.0;
    techRefs.docker.ship.setAttribute('transform', `translate(0 ${bobY.toFixed(2)}) rotate(${pitch.toFixed(2)} 20 22)`);
    if (techRefs.docker.wave) {
      const wx = -((t * 14) % 24);
      techRefs.docker.wave.setAttribute('transform', `translate(${wx.toFixed(2)} 0)`);
    }
  }

  if (techRefs.ia.core) {
    const pulse = 1 + 0.14 * Math.sin(t * 3.6);
    techRefs.ia.core.setAttribute('transform', `translate(20 20) scale(${pulse.toFixed(3)}) translate(-20 -20)`);
    if (techRefs.ia.ring) {
      const p = (t * 0.6) % 1;
      techRefs.ia.ring.setAttribute('r', (3.6 + p * 6.2).toFixed(2));
      techRefs.ia.ring.setAttribute('opacity', ((1 - p) * 0.75).toFixed(3));
    }
    const pins = techRefs.ia.pins;
    const activePin = (t * 5.5) % pins.length;
    for (let i = 0; i < pins.length; i++) {
      let dist = Math.abs(i - activePin);
      if (dist > pins.length / 2) dist = pins.length - dist;
      const hot = Math.max(0, 1 - dist / 2.2);
      pins[i].setAttribute('stroke', hot > 0.35 ? '#d77a2a' : '#142b5b');
    }
  }
}

/* ============================================================
   5. LOOP 60FPS + INICIALIZAÇÃO
   ============================================================ */
const toggleAnimBtn = document.getElementById('toggle-anim');
const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let rafId = null;
let animTime = 0.85;
let lastTs = null;

function renderFrame(t) {
  for (const inst of clothFlagInstances) renderClothFlag(inst, t);
  renderTechIcons(t);
}

function tick(ts) {
  if (animsPaused) {
    rafId = null;
    lastTs = null;
    return;
  }
  if (lastTs !== null) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    animTime += dt;
  }
  lastTs = ts;
  renderFrame(animTime);
  rafId = requestAnimationFrame(tick);
}

function setAnimationsPaused(paused) {
  animsPaused = paused;
  document.body.classList.toggle('anims-paused', paused);
  const d = getDict();
  if (toggleAnimBtn && d) {
    toggleAnimBtn.setAttribute('aria-pressed', String(paused));
    toggleAnimBtn.textContent = paused ? d.animPaused : d.animActive;
  }
  if (paused) {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = null;
    renderFrame(animTime);
  } else if (rafId === null) {
    lastTs = null;
    rafId = requestAnimationFrame(tick);
  }
}

// Detect initial language from ?lang= query param -> localStorage -> default 'pt'
function detectInitialLang() {
  try {
    const q = new URL(window.location.href).searchParams.get('lang');
    if (q && I18N[q.toLowerCase()]) return q.toLowerCase();
  } catch (_) {}
  try {
    const saved = localStorage.getItem('yuri_portfolio_lang');
    if (saved && I18N[saved]) return saved;
  } catch (_) {}
  return 'pt';
}

renderFrame(animTime);
applyLanguage(detectInitialLang(), false);
setAnimationsPaused(prefersReduced);

if (toggleAnimBtn) {
  toggleAnimBtn.addEventListener('click', () => setAnimationsPaused(!animsPaused));
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden && rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
    lastTs = null;
  } else if (!document.hidden && !animsPaused && rafId === null) {
    rafId = requestAnimationFrame(tick);
  }
});
