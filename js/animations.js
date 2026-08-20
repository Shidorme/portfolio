/**
 * ============================================================================
 * HUGO FRAGUELA PORTFOLIO - ANIMATIONS & HUD DYNAMICS
 * Intersection Observer, Contadores Numéricos e Relógio HUD
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Relógio HUD em Tempo Real (São Paulo / Horário de Brasília)
  initHudClock();

  // 2. Animação dos Barrômetros do Hero HUD
  initHeroSkillBars();

  // 3. Revelação de Elementos ao Rolar a Página (Scroll Reveal)
  initScrollReveal();

  // 4. Contadores Animados de Métricas e Destaques
  initMetricCounters();
});

/**
 * Atualiza o Relógio Digital no HUD Superior
 */
function initHudClock() {
  const clockElement = document.getElementById('hud-live-clock');
  if (!clockElement) return;

  function update() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `SP [${hours}:${minutes}:${seconds}]`;
  }

  update();
  setInterval(update, 1000);
}

/**
 * Anima as barras de progresso do card de personagem / HUD Hero
 */
function initHeroSkillBars() {
  setTimeout(() => {
    const meterFills = document.querySelectorAll('.hud-meter-fill');
    meterFills.forEach((fill) => {
      const targetWidth = fill.getAttribute('data-target-width') || '85%';
      fill.style.width = targetWidth;
    });
  }, 400);
}

/**
 * Configuração do IntersectionObserver para efeito de scan / reveal
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-item');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Animação de Contagem Numérica para os Cards de Destaques
 */
function initMetricCounters() {
  const counterElements = document.querySelectorAll('.counter-number');
  if (!counterElements.length) return;

  let hasAnimated = false;
  const metricsSection = document.getElementById('destaques');
  if (!metricsSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          counterElements.forEach((counter) => animateValue(counter));
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(metricsSection);
}

function animateValue(obj) {
  const target = parseInt(obj.getAttribute('data-target'), 10);
  const prefix = obj.getAttribute('data-prefix') || '';
  const suffix = obj.getAttribute('data-suffix') || '';
  const duration = 1400; // ms
  let startTimestamp = null;

  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    // Easing Out Quad
    const easeProgress = 1 - (1 - progress) * (1 - progress);
    const currentVal = Math.floor(easeProgress * target);

    obj.textContent = `${prefix}${currentVal}${suffix}`;

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.textContent = `${prefix}${target}${suffix}`;
    }
  };

  window.requestAnimationFrame(step);
}
