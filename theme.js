/* theme.js - Final cleaned file with utilities and toggleDetails */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

/* THEME HANDLING */
const toggleCheckbox = document.getElementById("theme-toggle");

function systemPrefersLight() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
}

function setTheme(mode, persist = true) {
  if (mode === "light") {
    document.body.classList.add("light-mode");
    if (toggleCheckbox) toggleCheckbox.checked = true;
  } else {
    document.body.classList.remove("light-mode");
    if (toggleCheckbox) toggleCheckbox.checked = false;
  }
  if (persist) localStorage.setItem("theme", mode);
}

let stored = localStorage.getItem("theme");
let initial = stored ? stored : (systemPrefersLight() ? "light" : "dark");
setTheme(initial, false);

if (window.matchMedia) {
  try {
    window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", e => {
      const next = e.matches ? "light" : "dark";
      if (!localStorage.getItem("theme")) setTheme(next);
    });
  } catch (err) {
    try {
      window.matchMedia("(prefers-color-scheme: light)").addListener(e => {
        const next = e.matches ? "light" : "dark";
        if (!localStorage.getItem("theme")) setTheme(next);
      });
    } catch (e) {}
  }
}

if (toggleCheckbox) {
  toggleCheckbox.addEventListener("change", () => {
    const chosen = toggleCheckbox.checked ? "light" : "dark";
    setTheme(chosen);
  });
}

/* PAGE TRANSITION */
(function pageTransition(){
  const links = Array.from(document.querySelectorAll("a[href]")).filter(a => a.target !== "_blank" && !a.href.startsWith("mailto:") && !a.href.startsWith("tel:"));
  links.forEach(a => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("http")) return;
      e.preventDefault();
      document.body.style.pointerEvents = "none";
      document.body.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 350, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'forwards' });
      setTimeout(() => window.location.href = href, 360);
    });
  });
})();

/* TYPING EFFECT (home) */
(function typingEffect(){
  const el = document.getElementById("typing");
  if (!el) return;
  const lines = [
    "Frontend Developer • React • HTML/CSS",
    "Java Backend • JSP/Servlets • MySQL",
    "Machine Learning • Python • TensorFlow"
  ];
  let lineIndex = 0, charIndex = 0, direction = 1;
  let pause = 1200;

  function type() {
    const current = lines[lineIndex];
    el.textContent = current.slice(0, charIndex);
    if (direction === 1) {
      charIndex++;
      if (charIndex > current.length) {
        direction = -1;
        setTimeout(type, pause);
        return;
      }
    } else {
      charIndex--;
      if (charIndex < 0) {
        direction = 1;
        lineIndex = (lineIndex + 1) % lines.length;
      }
    }
    setTimeout(type, direction === 1 ? 60 : 30);
  }
  type();
})();

/* PARALLAX */
(function parallax() {
  const bg = document.querySelector('.parallax-bg');
  const img = document.querySelector('.image img');
  if (!bg && !img) return;

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    if (bg) bg.style.transform = `translate3d(${x * 20}px, ${y * 12}px, 0)`;
    if (img) img.style.transform = `translate3d(${x * 8}px, ${y * 8}px, 0)`;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const st = window.scrollY;
    if (bg) bg.style.opacity = Math.max(0.45, 1 - st/900);
    if (img) img.style.transform = `translateY(${Math.min(0, -st * 0.03)}px)`;
  }, { passive: true });
})();

/* REVEAL ON SCROLL */
(function revealOnScroll(){
  const items = Array.from(document.querySelectorAll('.reveal-up'));
  if (!items.length || !('IntersectionObserver' in window)) {
    items.forEach(i => i.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  items.forEach(it => io.observe(it));
})();

/* CARD TILT */
(function cardTilt(){
  const cards = Array.from(document.querySelectorAll('.card'));
  if (!cards.length) return;
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      const rotX = (dy * 8);
      const rotY = (dx * -12);
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(8px)`;
      card.style.boxShadow = "0 30px 70px rgba(0,0,0,0.28)";
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
})();

/* toggleDetails utility for "Show More" buttons */
function toggleDetails(btn, targetId) {
  try {
    const details = document.getElementById(targetId);
    if (!details) return;
    if (details.style.display === "none" || getComputedStyle(details).display === "none") {
      details.style.display = "block";
      btn.textContent = "Show Less";
      btn.setAttribute('aria-expanded','true');
    } else {
      details.style.display = "none";
      btn.textContent = "Show More";
      btn.setAttribute('aria-expanded','false');
    }
  } catch (e) {
    console.error(e);
  }
}

/* respect reduced motion */
(function respectPrefersReducedMotion(){
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mq && mq.matches) {
    $$('.floating').forEach(el => el.style.animation = 'none');
    $$('.parallax-bg').forEach(el => el.style.transition = 'none');
    $$('.reveal-up').forEach(el => { el.classList.add('visible'); el.style.transition = 'none'; });
  }
})();