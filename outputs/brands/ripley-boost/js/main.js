/* ============================================
   MAIN.JS — Ripley Boost presentation logic
   ============================================ */

(async function() {
  'use strict';

  // --- Register ScrollTrigger ---
  gsap.registerPlugin(ScrollTrigger);

  // --- Load Data ---
  const data = await loadData('/data/ripley-boost.json');
  if (!data) {
    console.error('Failed to load Ripley Boost data');
    return;
  }

  // --- Init Core ---
  initCore();

  // --- Hero Animations ---
  function initHero() {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.from('.hero__label', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' })
      .from('.hero__title', { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .from('.hero__subtitle', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.4')
      .from('.hero__description', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=0.3')
      .from('.hero__scroll-indicator', { opacity: 0, duration: 0.8 }, '-=0.2');
  }

  // --- Pilares pinned section ---
  function initPilares() {
    const section = document.querySelector('#pilares');
    if (!section) return;

    const cards = section.querySelectorAll('.pilar-card');

    cards.forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          once: true
        }
      });
    });
  }

  // --- Funnel Timeline Animation ---
  function initFunnel() {
    const steps = document.querySelectorAll('.funnel__step');

    steps.forEach((step, i) => {
      gsap.from(step, {
        opacity: 0,
        x: -40,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: step,
          start: 'top 80%',
          once: true
        }
      });

      const dot = step.querySelector('.funnel__dot');
      if (dot) {
        gsap.from(dot, {
          scale: 0,
          duration: 0.5,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            once: true
          }
        });
      }
    });

    // Animate the funnel line
    const line = document.querySelector('.funnel__line');
    if (line) {
      gsap.from(line, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.funnel__track',
          start: 'top 70%',
          once: true
        }
      });
    }
  }

  // --- Assessment bars animation ---
  function initAssessment() {
    const bars = document.querySelectorAll('.assessment-bar__fill');
    bars.forEach(bar => {
      const targetWidth = bar.dataset.width || '80%';
      ScrollTrigger.create({
        trigger: bar,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          bar.style.width = targetWidth;
        }
      });
    });
  }

  // --- Development Route Animation ---
  function initDevRoute() {
    const stages = document.querySelectorAll('.dev-route__stage');
    stages.forEach((stage, i) => {
      gsap.from(stage, {
        opacity: 0,
        x: -30,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: stage,
          start: 'top 85%',
          once: true
        }
      });
    });
  }

  // --- Hub & Spoke (Gerencia HOME) ---
  function initHub() {
    const tabBtns = document.querySelectorAll('.hub-tab');
    const hubCenter = document.querySelector('.hub__center-text');
    const nodesContainer = document.querySelector('.hub__nodes');
    const linesContainer = document.querySelector('.hub__lines');

    if (!tabBtns.length || !data.gerenciaHome) return;

    function updateHub(index) {
      const config = data.gerenciaHome.configuraciones[index];
      if (!config) return;

      // Update active tab
      tabBtns.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
      });

      // Update center text
      if (hubCenter) {
        gsap.to(hubCenter, {
          opacity: 0,
          duration: 0.2,
          onComplete: () => {
            hubCenter.textContent = config.nombre;
            gsap.to(hubCenter, { opacity: 1, duration: 0.3 });
          }
        });
      }

      // Update nodes
      if (nodesContainer) {
        const nodes = nodesContainer.querySelectorAll('.hub__node');
        const conexiones = config.conexiones;
        const total = conexiones.length;

        nodes.forEach((node, i) => {
          if (i < total) {
            const angle = (i / total) * 2 * Math.PI - Math.PI / 2;
            const radius = 42; // percentage
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);

            node.style.display = 'flex';
            node.querySelector('.hub__node-text').textContent = conexiones[i];

            gsap.to(node, {
              left: `${x}%`,
              top: `${y}%`,
              opacity: 1,
              duration: 0.5,
              ease: 'power2.out',
              delay: i * 0.05
            });
          } else {
            gsap.to(node, {
              opacity: 0,
              duration: 0.3,
              onComplete: () => { node.style.display = 'none'; }
            });
          }
        });
      }

      // Update lines
      if (linesContainer) {
        const lines = linesContainer.querySelectorAll('.hub__line');
        const total = config.conexiones.length;

        lines.forEach((line, i) => {
          if (i < total) {
            const angle = (i / total) * 360 - 90;
            line.style.display = 'block';
            line.style.width = '38%';
            line.style.transform = `rotate(${angle}deg)`;
            gsap.to(line, { opacity: 0.2, duration: 0.4, delay: i * 0.03 });
          } else {
            gsap.to(line, { opacity: 0, duration: 0.2 });
          }
        });
      }
    }

    tabBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => updateHub(i));
    });

    // Initialize with first config
    updateHub(0);

    // Entrance animation
    gsap.from('.hub', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.hub',
        start: 'top 75%',
        once: true
      }
    });
  }

  // --- Rol del Líder Pinned Tabs ---
  function initRolLider() {
    const section = document.querySelector('#rol-lider');
    if (!section) return;

    const tabs = section.querySelectorAll('.rol-tab');
    const panels = section.querySelectorAll('.rol-panel');

    // ScrollTrigger-based tab switching
    if (window.innerWidth > 768) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${window.innerHeight * 3}`,
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          let activeIndex = 0;
          if (progress > 0.66) activeIndex = 2;
          else if (progress > 0.33) activeIndex = 1;

          tabs.forEach((tab, i) => tab.classList.toggle('active', i === activeIndex));
          panels.forEach((panel, i) => panel.classList.toggle('active', i === activeIndex));
        }
      });
    }

    // Click-based switching (fallback & mobile)
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        panels[i].classList.add('active');
      });
    });
  }

  // --- Charts ---
  function initCharts() {
    // Funnel Chart
    const funnelConfig = {
      type: 'bar',
      data: {
        labels: data.funnel.etapas.map(e => e.nombre),
        datasets: [{
          data: data.funnel.etapas.map(e => e.cantidad),
          backgroundColor: [
            'rgba(217, 70, 168, 0.8)',
            'rgba(200, 65, 165, 0.7)',
            'rgba(168, 85, 247, 0.7)',
            'rgba(140, 60, 230, 0.6)',
            'rgba(124, 58, 237, 0.7)'
          ],
          borderColor: [
            'rgba(217, 70, 168, 1)',
            'rgba(200, 65, 165, 1)',
            'rgba(168, 85, 247, 1)',
            'rgba(140, 60, 230, 1)',
            'rgba(124, 58, 237, 1)'
          ],
          borderWidth: 1,
          borderRadius: 6,
          barPercentage: 0.7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(18, 18, 30, 0.95)',
            titleColor: '#f2f0f8',
            bodyColor: '#a8a0be',
            borderColor: 'rgba(217, 70, 168, 0.3)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            callbacks: {
              label: (ctx) => `${ctx.raw} candidatos`
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#5e5878', font: { size: 11 } }
          },
          y: {
            grid: { display: false },
            ticks: { color: '#a8a0be', font: { size: 12, weight: '500' } }
          }
        },
        animation: {
          duration: 1500,
          easing: 'easeOutQuart'
        }
      }
    };

    initChartOnScroll('funnelChart', funnelConfig);

    // Development Route Chart
    const devLabels = data.desarrollo.etapas.map(e => e.nombre);
    const devData = data.desarrollo.etapas.map(e => e.meses);
    const devColors = [
      'rgba(217, 70, 168, 0.85)',
      'rgba(200, 80, 190, 0.75)',
      'rgba(168, 85, 247, 0.75)',
      'rgba(148, 70, 240, 0.7)',
      'rgba(124, 58, 237, 0.8)'
    ];

    const devConfig = {
      type: 'bar',
      data: {
        labels: devLabels,
        datasets: [{
          data: devData,
          backgroundColor: devColors,
          borderColor: devColors.map(c => c.replace(/[\d.]+\)$/, '1)')),
          borderWidth: 1,
          borderRadius: 6,
          barPercentage: 0.6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(18, 18, 30, 0.95)',
            titleColor: '#f2f0f8',
            bodyColor: '#a8a0be',
            borderColor: 'rgba(217, 70, 168, 0.3)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 12,
            callbacks: {
              label: (ctx) => `${ctx.raw} meses`
            }
          }
        },
        scales: {
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#5e5878', font: { size: 11 }, callback: (v) => v + ' m' }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#a8a0be', font: { size: 10 }, maxRotation: 45 }
          }
        },
        animation: {
          duration: 1500,
          easing: 'easeOutQuart'
        }
      }
    };

    initChartOnScroll('devChart', devConfig);
  }

  // --- Cierre pinned ---
  function initCierre() {
    const section = document.querySelector('#cierre');
    if (!section) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: `+=${window.innerHeight * 1.5}`,
        pin: true,
        scrub: 1
      }
    });

    tl.from('.cierre__main', { opacity: 0, y: 60, duration: 1 })
      .from('.cierre__accent', { opacity: 0, y: 40, duration: 1 }, '-=0.5')
      .from('.cierre__bajada', { opacity: 0, y: 30, duration: 1 }, '-=0.5')
      .from('.cierre__logo', { opacity: 0, scale: 0.9, duration: 1.5 }, '-=0.8');
  }

  // --- Section header animations ---
  function initSectionHeaders() {
    document.querySelectorAll('.section__header').forEach(header => {
      gsap.from(header.children, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 80%',
          once: true
        }
      });
    });
  }

  // --- Initialize everything ---
  initHero();
  initPilares();
  initFunnel();
  initAssessment();
  initDevRoute();
  initHub();
  initRolLider();
  initCharts();
  initCierre();
  initSectionHeaders();

  // Refresh ScrollTrigger after all content is loaded
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });

})();
