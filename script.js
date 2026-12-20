const PRODUCTS = {
  orbent: {
    title: 'Orbent',
    desc: 'ReddLeads revamped, launching soon. AI-powered social listening monitoring Reddit, X, and LinkedIn 24/7 to surface active buyers with purchase intent.',
    image: 'assets/orbent-og.png',
    alt: 'Orbent social listening platform interface',
    primaryLabel: 'Visit orbent.tech',
    primaryUrl: 'https://orbent.tech',
    secondaryLabel: 'View repository',
    secondaryUrl: 'https://github.com/SohamXYZDev/orbent-web',
  },
  cashauth: {
    title: 'CashAuth',
    desc: '1-paste BYOS Stripe to Discord role provisioning. Community owners keep 100% direct Stripe custody while automating subscriptions, grace periods, and revocations.',
    image: 'assets/cashauth-og.png',
    alt: 'CashAuth Stripe and Discord monetization platform',
    primaryLabel: 'Visit cashauth.com',
    primaryUrl: 'https://cashauth.com',
    secondaryLabel: 'View repository',
    secondaryUrl: 'https://github.com/SohamXYZDev/cashauth',
  },
  openboard: {
    title: 'OpenBoard',
    desc: 'Open-source, hardware-agnostic digital examination engine with embedded Desmos. Engineered to load in under 100ms on legacy 2013 Pentium hardware.',
    image: 'assets/openboard-og.png?v=2',
    alt: 'OpenBoard digital examination interface',
    primaryLabel: 'Open live app',
    primaryUrl: 'https://sohamxyz.com/openboard',
    secondaryLabel: 'View repository',
    secondaryUrl: 'https://github.com/SohamXYZDev/openboard',
  },
};

function initShowcaseTabs() {
  const showcaseSection = document.getElementById('showcase');
  const tabs = Array.from(document.querySelectorAll('.showcase-tab'));
  const img = document.getElementById('showcase-img');
  const title = document.getElementById('showcase-title');
  const desc = document.getElementById('showcase-desc');
  const primary = document.getElementById('showcase-primary');
  const secondary = document.getElementById('showcase-secondary');

  if (!tabs.length || !img || !title || !desc || !primary || !secondary) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.product;
      const item = PRODUCTS[key];
      if (!item) return;

      if (showcaseSection) {
        showcaseSection.dataset.active = key;
      }

      tabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      img.style.opacity = '0.35';
      requestAnimationFrame(() => {
        img.src = item.image;
        img.alt = item.alt;
        title.textContent = item.title;
        desc.textContent = item.desc;
        primary.textContent = item.primaryLabel;
        primary.href = item.primaryUrl;
        secondary.textContent = item.secondaryLabel;
        secondary.href = item.secondaryUrl;
        img.style.opacity = '1';
      });
    });
  });
}

function initScrollWordmarks() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const heroWord = document.querySelector('.hero-monument');
  const footerWord = document.querySelector('.footer-wordmark');
  const footer = document.querySelector('.site-footer');

  let ticking = false;

  function update() {
    ticking = false;
    const vh = window.innerHeight || 900;
    const y = window.scrollY || 0;

    if (heroWord) {
      const progress = Math.min(Math.max(y / vh, 0), 1);
      const scale = 1 - progress * 0.06;
      heroWord.style.transform = `scale(${scale.toFixed(4)})`;
    }

    if (footerWord && footer) {
      const rect = footer.getBoundingClientRect();
      const visible = Math.min(Math.max((vh - rect.top) / vh, 0), 1);
      const scale = 0.94 + visible * 0.06;
      footerWord.style.transform = `scale(${scale.toFixed(4)})`;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );

  update();
}

function initSectionEntrances() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(
    document.querySelectorAll(
      '.work-paragraph, .work-meta, .showcase-left, .showcase-right, .spread-quote, .spread-attribution, .about-row, .contact-row'
    )
  );

  if (prefersReduced || !('IntersectionObserver' in window)) return;

  targets.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      el.classList.add('reveal-target', 'will-reveal');
      el.style.transitionDelay = `${(idx % 3) * 65}ms`;
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('will-reveal');
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => {
    if (el.classList.contains('will-reveal')) {
      observer.observe(el);
    }
  });
}

initShowcaseTabs();
initScrollWordmarks();
initSectionEntrances();
