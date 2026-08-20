/**
 * ============================================================================
 * HUGO FRAGUELA PORTFOLIO - MAIN INTERACTIVITY
 * Navigation Controller, Keyboard Menu Navigation, Modals & SFX Triggers
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Configuração do Botão SFX (Audio Toggle)
  initSfxButton();

  // 2. Vinculação dos Efeitos Sonoros a Links e Botões
  bindAudioTriggers();

  // 3. Controle de Navegação e Menu Ativo no Scroll
  initNavigation();

  // 4. Navegação por Teclado Estilo Menu de Videogame (Setas & Enter & Esc)
  initKeyboardNavigation();

  // 5. Menu Mobile
  initMobileMenu();

  // 6. Modal de Download do Currículo
  initCvModal();

  // 7. Copiar Email para Área de Transferência
  initCopyEmail();
});

/**
 * Gerencia o Botão de Ativação de Efeitos Sonoros no HUD
 */
function initSfxButton() {
  const sfxBtn = document.getElementById('sfx-toggle');
  if (!sfxBtn) return;

  function updateUi(enabled) {
    sfxBtn.innerHTML = `<span>🔊</span> SFX: [${enabled ? 'ON' : 'OFF'}]`;
    sfxBtn.setAttribute('aria-pressed', enabled);
    if (enabled) {
      sfxBtn.style.color = 'var(--accent-yellow)';
      sfxBtn.style.borderColor = 'var(--accent-amber)';
    } else {
      sfxBtn.style.color = 'var(--text-muted)';
      sfxBtn.style.borderColor = 'var(--border-hud)';
    }
  }

  updateUi(window.RetroAudio.enabled);

  sfxBtn.addEventListener('click', () => {
    const newState = window.RetroAudio.toggle();
    updateUi(newState);
  });
}

/**
 * Conecta o Sintetizador de Áudio a todos os elementos interativos
 */
function bindAudioTriggers() {
  // Hover SFX nos itens de menu, cards e badges
  const hoverTargets = document.querySelectorAll(
    '.nav-link, .nav-cta-btn, .btn-hud-primary, .btn-hud-secondary, .skill-tag, .cert-hud-card, .metric-hud-card, .contact-channel-item, .edu-hud-card, .sfx-toggle-btn'
  );

  hoverTargets.forEach((target) => {
    target.addEventListener('mouseenter', () => {
      window.RetroAudio.playHover();
    });
  });

  // Click / Select SFX em botões e links
  const selectTargets = document.querySelectorAll(
    'a, button, .btn-hud-primary, .btn-hud-secondary, .nav-link, .nav-cta-btn, .contact-channel-item'
  );

  selectTargets.forEach((target) => {
    target.addEventListener('click', () => {
      window.RetroAudio.playSelect();
    });
  });
}

/**
 * Navegação por Teclado Estilo PS2 (Setas Cima/Baixo/Esquerda/Direita para navegar, Enter para escolher)
 */
function initKeyboardNavigation() {
  const navLinks = Array.from(document.querySelectorAll('.pause-menu-list .nav-link'));
  if (!navLinks.length) return;

  let focusedIndex = -1;

  document.addEventListener('keydown', (e) => {
    // Se um modal estiver aberto, deixa o modal controlar
    const modal = document.getElementById('cv-modal');
    if (modal && modal.classList.contains('active')) {
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      focusedIndex = (focusedIndex + 1) % navLinks.length;
      navLinks[focusedIndex].focus();
      window.RetroAudio.playHover();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      focusedIndex = (focusedIndex - 1 + navLinks.length) % navLinks.length;
      navLinks[focusedIndex].focus();
      window.RetroAudio.playHover();
    }
  });
}

/**
 * Atualiza o Header e a classe .active do menu conforme a rolagem da página
 */
function initNavigation() {
  const header = document.querySelector('.header-nav');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.pause-menu-list .nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Adiciona classe scrolled no header
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Identifica qual seção está em foco
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Atualiza o estado ativo no menu de navegação
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * Gerenciador do Menu Mobile Responsivo
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle-btn');
  const menuList = document.querySelector('.pause-menu-list');
  const navLinks = document.querySelectorAll('.pause-menu-list .nav-link');

  if (!toggleBtn || !menuList) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = menuList.classList.toggle('open');
    toggleBtn.innerHTML = isOpen ? '✕' : '☰';
    toggleBtn.setAttribute('aria-expanded', isOpen);
    window.RetroAudio.playSelect();
  });

  // Fecha o menu mobile ao clicar em um link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuList.classList.remove('open');
      toggleBtn.innerHTML = '☰';
      toggleBtn.setAttribute('aria-expanded', false);
    });
  });
}

/**
 * Modal de Download e Impressão do Currículo
 */
function initCvModal() {
  const openButtons = document.querySelectorAll('[data-open-modal="cv-modal"]');
  const modal = document.getElementById('cv-modal');
  const closeBtn = document.getElementById('cv-modal-close');
  const printBtn = document.getElementById('cv-print-btn');

  if (!modal) return;

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    window.RetroAudio.playSelect();
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    window.RetroAudio.playCancel();
  }

  openButtons.forEach((btn) => btn.addEventListener('click', openModal));

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      closeModal();
      window.print();
    });
  }
}

/**
 * Copiar Email com Feedback Visual e Sonoro
 */
function initCopyEmail() {
  const copyBtns = document.querySelectorAll('[data-copy-email]');
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-copy-email') || 'hugoqueiroz98@hotmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>✓</span> EMAIL COPIADO!';
        btn.style.color = 'var(--accent-hood-green)';
        btn.style.borderColor = 'var(--accent-hood-green)';
        window.RetroAudio.playSelect();

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2200);
      });
    });
  });
}
