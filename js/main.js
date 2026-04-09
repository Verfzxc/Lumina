// =============================================
// LUMINA — Theme System & Interactions
// =============================================

'use strict';

// ── Constants ──────────────────────────────────

const THEMES = ['relax', 'focus', 'party', 'night'];

// Unified transition duration (synced with SCSS $transition-theme: 0.5s)
const THEME_TRANSITION_MS = 600;

const THEME_META = {
  relax: {
    label: 'Релакс',
    icon: 'spa',
    modeLabel: 'Утреннее сияние',
    subtitle: 'Нажмите на лампу, чтобы почувствовать разницу',
    // Safe title rendering — array of parts with optional className
    titleParts: [
      { text: 'Свет, который подстраивается под вас' },
    ],
  },
  focus: {
    label: 'Фокус',
    icon: 'lightbulb',
    modeLabel: 'Текущий режим',
    subtitle: 'Свет, который подстраивается под вас',
    titleParts: [
      { text: 'Фокус' },
    ],
  },
  party: {
    label: 'Вечеринка',
    icon: 'celebration',
    modeLabel: 'Текущая сцена: Вечеринка',
    subtitle: 'Переведите пространство в режим пульса. Яркие неоновые оттенки в ритме вашей музыки.',
    titleParts: [
      { text: 'Свет, который ' },
      { text: 'подстраивается', className: 'hero__title-gradient' },
      { text: ' под вас' },
    ],
  },
  night: {
    label: 'Ночь',
    icon: 'bedtime',
    modeLabel: 'Полуночная бездна',
    subtitle: 'Ночной режим снижает синий спектр, подготавливая ваш разум к глубокому отдыху.',
    titleParts: [
      { text: 'Свет, который подстраивается под вас' },
    ],
  },
};

const LAMP_IMAGES = {
  relax: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBot8vRoVPKmsn49ClvNNGTtw9nyPlNzfNB32pgxhvFt2lt9CjtuR_RX9rtJbRGEr3m15bkGbruxk-KBe5JTP72xDdIotn2dfAkpu__zWsl69CLm7oHV8c6ca3S4oAMVTkIxOOBA8ML3Fw3Ox63Y422oBM9X5wjHBSdNy3bbCLGckbO-avWq16fqy1nEpCW_8sZcOlAJXUx6w_CwYS-L_eY9D1GN9w9FzS3VJmsN6_MUtFHOCQrsWZKF1ZhOxRbloVqG-VEBtSrQPA',
  focus: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChW5sJutVXuPfCph0FULGNWP4CJ5IuQLrDwlE2f8Ft-ihZxsXXb4iOzdozMZsVR9JtGCqUrwcept9oJXD3_gCyDiCYg9BFXX6GV2MI91IAYHUpBVmUwHwbHi0_gaIJBdcqn_YNBjOYipOmieTVaixd8ehrzwI7R2HW26Cx7bazxxxkZZ14h9xRE_3jbJVwQJuPl4YoCwDr_rHrN8BaLgg0rJOd4ro5OUgck6Gp9qDky86DlKdL_1REekfpldPokyY_G6UV9ud_DwA',
  party: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASL7fX_YbNOVMJ9eMe4pmubMiOa9m4NJbWS_q3yYgo8BLBMG5CRctq_y2J_ytKeOHVAepoPlamtXtSaz3Eu2rLs5Vz6UOFBBcCOVzqV3llPaGtF_bvxjv_D5gs9F62gx3r3BLhMJjkj7nV33LGHbbbSZedGEWRisIsbiIK1vMN8JNFNO0BH0fgZ4NfDLZDRNPYYxFvAHbXbhQ1Ih1QEwApqN38Ku9ZdwmN2_Q5UvgUGLslcLPKW65Xxs2SMwxzeOBZSyvpxN0l2pQ',
  night: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMAV_QhH7HnQm2So23CtRvqECRNY0pjzNefTC9A5p_gEwUq_P4qrBgIUI1fR5LlizFVsx5xvn7bwCLYSOf-Y812K9HovuO5TsRcN3AB5lCFnh2dUoGFZzAULfORkadgw39YuCyBHIxfz001ASoE708bFamoZoAXIvRsOs2BkZmlkU1AtaDkWpd7eSvZRu09fznGbKOpnX4gn75SnNjvAEoXya5daTUQ5ZE620onPh2Mrz-XGTKE89-Z2mdlmZz9XAEH7_ivnSsjr8',
};

// ── State ──────────────────────────────────────

let currentTheme = 'relax';
let previewTheme = null;

// ── DOM References ─────────────────────────────

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ── Safe Title Rendering (no innerHTML / XSS) ──

function setHeroTitle(titleParts) {
  const heroTitle = $('#hero-title');
  if (!heroTitle) return;
  heroTitle.textContent = '';
  titleParts.forEach((part) => {
    if (part.className) {
      const span = document.createElement('span');
      span.className = part.className;
      span.textContent = part.text;
      heroTitle.appendChild(span);
    } else {
      heroTitle.appendChild(document.createTextNode(part.text));
    }
  });
}

// ── Theme Application ──────────────────────────

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);

  // Update hero content
  const meta = THEME_META[theme];
  const heroSubtitle = $('#hero-subtitle');
  const heroModeLabel = $('#hero-mode-label');
  const heroLampImg = $('#hero-lamp-img');

  setHeroTitle(meta.titleParts);
  if (heroSubtitle) heroSubtitle.textContent = meta.subtitle;
  if (heroModeLabel) heroModeLabel.textContent = meta.modeLabel;

  // Update lamp image + alt text
  if (heroLampImg) {
    heroLampImg.src = LAMP_IMAGES[theme];
    heroLampImg.alt = `Лампа LUMINA в режиме ${meta.label}`;
  }

  // Update dots
  $$('.hero__dot').forEach((dot, i) => {
    dot.classList.toggle('hero__dot--active', THEMES[i] === currentTheme);
  });

  // Update CTA group visibility (show only for party) — using CSS class, not inline style
  const ctaGroup = $('#hero-cta-group');
  if (ctaGroup) {
    ctaGroup.classList.toggle('hero__cta-group--hidden', theme !== 'party');
  }

  // Update bottom nav active state
  $$('.bottom-nav__item').forEach((btn) => {
    const btnTheme = btn.dataset.theme;
    btn.classList.toggle('bottom-nav__item--active', btnTheme === currentTheme);

    const icon = btn.querySelector('.material-symbols-outlined');
    if (icon) {
      icon.classList.toggle('filled', btnTheme === currentTheme);
    }
  });

  // Update tech mode chips
  $$('.tech__chip').forEach((chip) => {
    chip.classList.toggle('tech__chip--active', chip.dataset.theme === theme);
  });
}

function triggerRipple() {
  const ripple = $('#light-ripple');
  if (!ripple) return;
  ripple.classList.remove('active');
  // Use double-rAF instead of forced reflow for cleaner animation restart
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ripple.classList.add('active');
    });
  });
}

function enableTransitions() {
  document.documentElement.classList.add('theme-transition');
}

function disableTransitions() {
  document.documentElement.classList.remove('theme-transition');
}

// ── Theme Switching ────────────────────────────

function cycleTheme() {
  const idx = THEMES.indexOf(currentTheme);
  const next = THEMES[(idx + 1) % THEMES.length];
  setTheme(next);
}

function setTheme(name) {
  if (!THEMES.includes(name) || name === currentTheme) return;
  enableTransitions();
  currentTheme = name;
  previewTheme = null;
  applyTheme(name);
  triggerRipple();

  // Animate lamp
  const lampContainer = $('.hero__lamp-container');
  if (lampContainer) {
    lampContainer.classList.add('hero__lamp-container--animating');
    setTimeout(() => lampContainer.classList.remove('hero__lamp-container--animating'), THEME_TRANSITION_MS);
  }

  setTimeout(disableTransitions, THEME_TRANSITION_MS);
}

function startPreview(theme) {
  if (!THEMES.includes(theme)) return;
  enableTransitions();
  previewTheme = theme;
  applyTheme(theme);
}

function endPreview() {
  enableTransitions();
  previewTheme = null;
  applyTheme(currentTheme);
  setTimeout(disableTransitions, THEME_TRANSITION_MS);
}

// ── Initialization ─────────────────────────────

function initYear() {
  const yearEl = $('#footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function initLamp() {
  const lamp = $('.hero__lamp-container');
  if (lamp) {
    lamp.addEventListener('click', cycleTheme);
    lamp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cycleTheme();
      }
    });
  }
}

function initBottomNav() {
  const nav = $('.bottom-nav');
  if (!nav) return;

  // IntersectionObserver instead of scroll listener — better performance
  const sentinel = document.createElement('div');
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.style.cssText = 'position:absolute;top:150px;width:1px;height:1px;pointer-events:none;';
  document.body.prepend(sentinel);

  const observer = new IntersectionObserver(([entry]) => {
    nav.classList.toggle('bottom-nav--visible', !entry.isIntersecting);
  });
  observer.observe(sentinel);

  $$('.bottom-nav__item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      if (theme) setTheme(theme);
    });
  });
}

function initScenarios() {
  $$('.scenarios__card').forEach((card) => {
    const theme = card.dataset.theme;
    if (!theme) return;

    // Mouse events
    card.addEventListener('mouseenter', () => startPreview(theme));
    card.addEventListener('mouseleave', endPreview);

    // Keyboard/touch accessibility — focus/blur events
    card.addEventListener('focus', () => startPreview(theme));
    card.addEventListener('blur', endPreview);
  });
}

function initTechChips() {
  $$('.tech__chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const theme = chip.dataset.theme;
      if (theme) setTheme(theme);
    });
  });
}

function initBrightnessSlider() {
  const slider = $('#brightness-slider');
  if (!slider) return;

  const updateSliderProgress = () => {
    const val = parseFloat(slider.value);
    const min = parseFloat(slider.min);
    const max = parseFloat(slider.max);
    const percentage = ((val - min) / (max - min)) * 100;
    slider.style.setProperty('--slider-progress', `${percentage}%`);
  };

  slider.addEventListener('input', (e) => {
    const brightness = e.target.value;
    document.documentElement.style.setProperty('--site-brightness', brightness);
    updateSliderProgress();
  });

  // Init positions
  updateSliderProgress();
}

// ── Toast Notification ─────────────────────────

function showToast(message, duration = 3000) {
  const toast = $('#toast');
  const msgEl = toast ? toast.querySelector('.toast__message') : null;
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add('toast--visible');

  setTimeout(() => {
    toast.classList.remove('toast--visible');
  }, duration);
}

// ── Modal Form ─────────────────────────────────

function initModal() {
  const modal = $('#order-modal');
  const openBtns = $$('[data-open-modal]');
  const closeBtns = $$('[data-close-modal]');
  const form = $('#order-form');

  if (!modal) return;

  let lastFocusedElement = null;

  // Focus trap — keeps Tab inside modal
  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    const focusables = modal.querySelectorAll(
      'input, button, textarea, select, a[href], [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function handleEscape(e) {
    if (e.key === 'Escape') closeModal();
  }

  const openModal = () => {
    lastFocusedElement = document.activeElement;
    modal.classList.add('modal--active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Move focus into modal
    const firstInput = modal.querySelector('input, button:not(.modal__close)');
    if (firstInput) {
      requestAnimationFrame(() => firstInput.focus());
    }

    // Attach listeners only when modal is open
    document.addEventListener('keydown', handleEscape);
    modal.addEventListener('keydown', trapFocus);
  };

  const closeModal = () => {
    modal.classList.remove('modal--active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Remove listeners when modal is closed
    document.removeEventListener('keydown', handleEscape);
    modal.removeEventListener('keydown', trapFocus);

    // Return focus to trigger element
    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  openBtns.forEach((btn) => btn.addEventListener('click', openModal));
  closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#user-name').value.trim();
      const phone = $('#user-phone').value.trim();

      if (name && phone) {
        form.reset();
        closeModal();
        // Toast instead of alert()
        showToast(`Спасибо, ${name}! Ваша заявка принята.`);
      }
    });
  }
}

// ── Mobile Menu ────────────────────────────────

function initMobileMenu() {
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  if (!menuToggle || !mobileMenu) return;

  const closeMenuBtns = $$('[data-close-menu]', mobileMenu);

  const openMenu = () => {
    mobileMenu.classList.add('mobile-menu--active');
    mobileMenu.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

    // Change icon to close
    const icon = menuToggle.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = 'close';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('mobile-menu--active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    // Restore icon
    const icon = menuToggle.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = 'menu';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.contains('mobile-menu--active');
    isOpen ? closeMenu() : openMenu();
  });

  closeMenuBtns.forEach((btn) => {
    btn.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('mobile-menu--active')) {
      closeMenu();
    }
  });
}

// ── Boot ────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Set initial theme
  applyTheme(currentTheme);

  // Init all interactions
  initYear();
  initLamp();
  initBottomNav();
  initScenarios();
  initTechChips();
  initBrightnessSlider();
  initModal();
  initMobileMenu();
});
