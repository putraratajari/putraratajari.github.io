const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasIO = 'IntersectionObserver' in window;

/* ---------- Mobile menu: animated open/close, Esc and outside click close it ---------- */
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !menuButton.contains(e.target)) setMenu(false);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Hero headline: split into words for a staggered blur-in ---------- */
const headline = document.querySelector('.hero h1');
if (headline && !reduceMotion) {
  let n = 0;
  const split = (node) => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement('span');
          w.className = 'w';
          w.style.setProperty('--w', n++);
          w.textContent = part;
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        split(child);
      }
    });
  };
  split(headline);
  headline.classList.add('is-split');
}

/* ---------- Trailing ↗ arrows get their own span so they can nudge on hover ---------- */
document.querySelectorAll('a').forEach(a => {
  const last = a.lastChild;
  if (last && last.nodeType === Node.TEXT_NODE && /↗\s*$/.test(last.textContent)) {
    last.textContent = last.textContent.replace(/\s*↗\s*$/, '');
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    a.appendChild(arrow);
  }
});

/* ---------- Stagger indexes ---------- */
document.querySelectorAll('.reveal').forEach(el => {
  const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--i', Math.min(siblings.indexOf(el), 5));
});
document.querySelectorAll('.timeline-item').forEach((el, i) => el.style.setProperty('--i', i));
document.querySelectorAll('.automation-flow > *').forEach((el, i) => el.style.setProperty('--s', i));
document.querySelectorAll('.chips').forEach(group => {
  [...group.children].forEach((chip, i) => chip.style.setProperty('--c', i));
});

/* ---------- Count-up for SIPERI figures ---------- */
const countUp = (el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  const spoken = document.createElement('span');
  spoken.className = 'sr-only';
  spoken.textContent = target + suffix;
  el.replaceChildren(shown, spoken);
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t); // expo out
    shown.textContent = Math.round(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

/* ---------- Scroll reveal ---------- */
const revealItems = document.querySelectorAll('.reveal');
const onVisible = (el) => {
  el.classList.add('is-visible');
  if (!reduceMotion) el.querySelectorAll('[data-count]').forEach(countUp);
};
if (hasIO) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        onVisible(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

/* ---------- Scroll progress bar + header shadow ---------- */
const header = document.querySelector('.site-header');
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);

let ticking = false;
const onScroll = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  ticking = false;
};
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- Active section in the nav, with a sliding underline ---------- */
if (nav && hasIO) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const indicator = document.createElement('span');
  indicator.className = 'nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  nav.appendChild(indicator);

  let current = null;
  const moveIndicator = (link) => {
    if (!link) { indicator.classList.remove('is-on'); return; }
    indicator.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth / 100})`;
    indicator.classList.add('is-on');
  };
  const setActive = (id) => {
    const link = links.find(l => l.getAttribute('href') === '#' + id) || null;
    if (link === current) return;
    links.forEach(l => { l.classList.toggle('is-active', l === link); l.removeAttribute('aria-current'); });
    if (link) link.setAttribute('aria-current', 'true');
    current = link;
    moveIndicator(link);
  };
  const sections = links.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
  window.addEventListener('scroll', () => { if (window.scrollY < 200) setActive(null); }, { passive: true });
  window.addEventListener('resize', () => moveIndicator(current));
}

/* ---------- Cursor spotlight on cards ---------- */
if (finePointer) {
  document.querySelectorAll('.project-card, .credential-card, .automation-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ---------- Hero portrait: gentle 3D tilt that follows the cursor (eased toward target) ---------- */
const heroVisual = document.querySelector('.hero-visual');
const portrait = document.querySelector('.portrait-card');
if (heroVisual && portrait && finePointer && !reduceMotion) {
  const cards = [...heroVisual.querySelectorAll('.floating-card')];
  let tx = 0, ty = 0, x = 0, y = 0, raf = null;
  const render = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    portrait.style.transform = `perspective(1100px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) rotate(1.4deg)`;
    cards.forEach((c, i) => {
      const depth = i === 0 ? 14 : -12;
      c.style.transform = `translate3d(${(x * depth).toFixed(1)}px, ${(y * depth * 0.7).toFixed(1)}px, 0)`;
    });
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(render) : null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(render); };
  heroVisual.addEventListener('pointermove', (e) => {
    const r = heroVisual.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    kick();
  });
  heroVisual.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
}

/* ---------- SIPERI demo video: autoplay only when visible and motion is allowed; user can pause ---------- */
const siperiVideo = document.getElementById('siperi-video');
const siperiToggle = document.querySelector('.video-toggle');
if (siperiVideo && siperiToggle) {
  const label = siperiToggle.querySelector('.video-toggle-label');
  let userPaused = reduceMotion;

  const setState = (paused) => {
    siperiToggle.setAttribute('aria-pressed', String(paused));
    label.textContent = paused ? 'Play demo' : 'Pause demo';
  };
  const play = () => { const p = siperiVideo.play(); if (p) p.catch(() => setState(true)); };

  setState(userPaused);
  siperiToggle.addEventListener('click', () => {
    userPaused = !siperiVideo.paused;
    if (userPaused) siperiVideo.pause(); else play();
    setState(userPaused);
  });

  if (hasIO) {
    new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !userPaused) play();
        else if (!entry.isIntersecting) siperiVideo.pause();
      });
    }, { threshold: 0.35 }).observe(siperiVideo);
  } else if (!userPaused) {
    play();
  }
}
