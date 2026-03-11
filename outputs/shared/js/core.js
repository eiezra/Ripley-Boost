/* ============================================
   CORE.JS — Shared functions for all presentations
   ============================================ */

/**
 * Animated counter using GSAP
 * Animates a number from 0 to target value when element enters viewport
 */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  counters.forEach(counter => {
    const target = parseFloat(counter.dataset.counter);
    const prefix = counter.dataset.prefix || '';
    const suffix = counter.dataset.suffix || '';

    gsap.fromTo(counter,
      { innerText: 0 },
      {
        innerText: target,
        duration: 2,
        ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          once: true
        },
        onUpdate: function() {
          counter.textContent = prefix + Math.round(gsap.getProperty(counter, 'innerText')) + suffix;
        },
        onComplete: function() {
          counter.textContent = prefix + target + suffix;
        }
      }
    );
  });
}

/**
 * Progress bar that tracks scroll position
 */
function initProgressBar() {
  const bar = document.querySelector('.progress-bar');
  if (!bar) return;

  gsap.to(bar, {
    width: '100%',
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3
    }
  });
}

/**
 * Video autoplay on viewport enter (for phone/laptop mockups)
 * Uses IntersectionObserver
 */
function initVideoAutoplay() {
  const videos = document.querySelectorAll('.phone-mockup__screen video, .laptop-mockup__screen video');
  if (!videos.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.play().catch(() => {});
      } else {
        entry.target.pause();
      }
    });
  }, { threshold: 0.3 });

  videos.forEach(video => {
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    observer.observe(video);
  });
}

/**
 * Video hover play for cards
 */
function initCardVideoHover() {
  const cards = document.querySelectorAll('[data-video-hover]');
  cards.forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.loop = true;

    card.addEventListener('mouseenter', () => video.play().catch(() => {}));
    card.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  });
}

/**
 * Basic fade-in animation for elements with .fade-in class
 */
function initFadeAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  elements.forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true
      }
    });
  });
}

/**
 * Staggered fade-in for child elements
 */
function initStaggerAnimations() {
  const groups = document.querySelectorAll('[data-stagger]');
  groups.forEach(group => {
    const children = group.children;
    const delay = parseFloat(group.dataset.stagger) || 0.1;

    gsap.fromTo(children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 80%',
          once: true
        }
      }
    );
  });
}

/**
 * Initialize Chart.js chart when element enters viewport
 */
function initChartOnScroll(canvasId, chartConfig) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;

  let chart = null;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !chart) {
        chart = new Chart(canvas, chartConfig);
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(canvas);
  return chart;
}

/**
 * Load JSON data
 */
async function loadData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error loading data:', error);
    return null;
  }
}

/**
 * Debounce utility
 */
function debounce(fn, delay = 100) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Initialize all shared modules
 */
function initCore() {
  initProgressBar();
  initFadeAnimations();
  initStaggerAnimations();
  initCounters();
  initVideoAutoplay();
  initCardVideoHover();
}
