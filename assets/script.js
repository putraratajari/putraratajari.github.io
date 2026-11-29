const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// SIPERI demo video: autoplay only when visible and motion is allowed; user can pause.
const siperiVideo = document.getElementById('siperi-video');
const siperiToggle = document.querySelector('.video-toggle');
if (siperiVideo && siperiToggle) {
  const label = siperiToggle.querySelector('.video-toggle-label');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userPaused = reduceMotion;

  const setState = (paused) => {
    siperiToggle.setAttribute('aria-pressed', String(paused));
    label.textContent = paused ? 'Play demo' : 'Pause demo';
  };
  const play = () => { const p = siperiVideo.play(); if (p) p.catch(() => setState(true)); };

  setState(userPaused);
  siperiToggle.addEventListener('click', () => {
    userPaused = !siperiVideo.paused ? true : false;
    if (userPaused) siperiVideo.pause(); else play();
    setState(userPaused);
  });

  if ('IntersectionObserver' in window) {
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
