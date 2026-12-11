/**
 * CrisDev // Terminal Effects & Navigation Interactions
 * Author: Cristhian Ruiz - Software & Web Engineering
 */

import { CONFIG, getWhatsAppUrl } from './config.js';
import { initSavingsCalculator, initContactIntentSelector } from './modules/savings-calculator.js?v=14.0';

/**
 * Injects dynamic WhatsApp URLs into all designated CTA buttons
 */
function initWhatsAppButtons() {
  const whatsappButtons = document.querySelectorAll('[data-action="whatsapp-direct"]');
  const targetUrl = getWhatsAppUrl();

  whatsappButtons.forEach((btn) => {
    btn.setAttribute('href', targetUrl);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });
}

/**
 * Initializes smooth scrolling with header offset for internal anchor links
 */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      if (targetId === '#hero' || targetId === '#header') {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
        return;
      }

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * Prints a professional system greeting in the browser developer console
 */
function printSystemBanner() {
  const banner = `
%c=============================================================
%c   CrisDev // Software & Web Development
%c   Desarrollador: Cristhian Ruiz
%c   Enfoque: Software & Plataformas Web para Psicoterapeutas y Consulta Privada
%c   Sitio Web: https://cristhianruiz.dev
%c=============================================================
`;
  console.log(
    banner,
    'color: #0077B6; font-weight: bold;',
    'color: #0077B6; font-weight: bold; font-size: 13px;',
    'color: #1A365D; font-weight: bold;',
    'color: #475569;',
    'color: #059669; font-weight: 500;',
    'color: #0077B6; font-weight: bold;'
  );
}

/**
 * Initializes mobile hamburger toggle and drawer navigation
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  const backdrop = document.getElementById('mobileNavBackdrop');
  if (!toggleBtn || !drawer || !backdrop) return;

  const openMenu = () => {
    toggleBtn.classList.add('is-active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-active');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    toggleBtn.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-active');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-active');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = toggleBtn.classList.contains('is-active');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  backdrop.addEventListener('click', closeMenu);

  // Close when clicking any nav link inside mobile drawer
  const mobileLinks = drawer.querySelectorAll('.mobile-nav-link');
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleBtn.classList.contains('is-active')) {
      closeMenu();
    }
  });

  // Close if window resizes to desktop breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && toggleBtn.classList.contains('is-active')) {
      closeMenu();
    }
  });
}

/**
 * Initializes interactive preview switcher tabs in Hero workstation mockup
 */
function initHeroMockupTabs() {
  const tabs = document.querySelectorAll('.hero-mockup-tab');
  const panels = document.querySelectorAll('.hero-view-panel');
  if (!tabs.length || !panels.length) return;

  const activateTab = (tab) => {
    const targetId = tab.getAttribute('aria-controls');
    tabs.forEach(t => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    panels.forEach(p => {
      p.classList.remove('is-active');
    });

    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    const targetPanel = document.getElementById(targetId);
    if (targetPanel) {
      targetPanel.classList.add('is-active');
    }
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % tabs.length
        : (idx - 1 + tabs.length) % tabs.length;
      activateTab(tabs[nextIdx]);
      tabs[nextIdx].focus();
    });
  });
}

/**
 * FAQ category filter. Keeps all items in the DOM (SEO/JSON-LD parity)
 * and only hides them visually.
 */
function initFaqFilters() {
  const filters = [...document.querySelectorAll('.faq-filter-btn')];
  const items = [...document.querySelectorAll('.faq-item')];
  if (!filters.length || !items.length) return;

  const categories = {
    '¿La página web se puede personalizar?': 'web',
    '¿El panel de gestión también se personaliza?': 'plataforma',
    '¿Me ayudan con el aviso de publicidad?': 'legal',
    '¿Hay comisión por cada paciente o consulta?': 'precios',
    '¿Puedo utilizar mi propio dominio?': 'web',
    '¿Qué incluye cada paquete y dónde se aloja mi web?': 'precios',
    '¿Qué no incluye y qué puedo agregar después?': 'precios',
    '¿Puedo contratar únicamente la plataforma clínica si ya tengo mi propia página web o uso redes sociales?': 'plataforma',
    '¿De quién es la propiedad de mi página web y de los expedientes de mis pacientes?': 'legal',
    '¿Es seguro el panel para las notas de evolución y el secreto profesional?': 'plataforma',
    '¿Cómo protegen mi información y cómo puedo exportar los expedientes de mis pacientes?': 'plataforma',
    '¿Puedo atender sesiones por videollamada para pacientes online?': 'plataforma',
    '¿Qué sucede si necesito una función que no existe en el sistema o cambios grandes en mi web?': 'precios',
    '¿Puedo probar el sistema antes de contratar?': 'soporte',
    '¿Me ayudan a aprender a utilizarlo?': 'soporte',
    '¿Qué sucede si un día no estás disponible de inmediato o hay un imprevisto?': 'soporte',
    '¿Cuál es la diferencia entre CrisDev y plataformas como Doctoralia?': 'legal'
  };

  items.forEach((item) => {
    const question = item.querySelector('.faq-title')?.textContent.trim();
    item.dataset.faqCategory = categories[question] || 'otros';
  });

  const applyFilter = (filter) => {
    filters.forEach((btn) => {
      const active = btn.dataset.faqFilter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    items.forEach((item) => {
      const match = filter === 'all' || item.dataset.faqCategory === filter;
      item.hidden = !match;
    });

    window.dispatchEvent(new CustomEvent('crisdev:faq-filter', { detail: { filter } }));
  };

  filters.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.faqFilter || 'all'));
  });
}

/**
 * Lightweight analytics bridge. It is a no-op unless Umami or Plausible
 * is loaded by the site; see docs/analytics-plan.md.
 */
function initAnalytics() {
  const send = (name, props = {}) => {
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        window.umami.track(name, props);
      } else if (typeof window.plausible === 'function') {
        window.plausible(name, { props });
      }
    } catch (_) {
      // Analytics must never break the page.
    }
  };

  window.addEventListener('crisdev:calculator', (event) => {
    const detail = event.detail || {};
    send(detail.name || 'calculator_event', detail);
  });

  window.addEventListener('crisdev:faq-filter', (event) => {
    send('faq_filter', event.detail || {});
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => {
      send('whatsapp_click', { href: link.href.slice(0, 80) });
    });
  });

  document.querySelectorAll('a[href*="demo.cristhianruiz.dev"]').forEach((link) => {
    link.addEventListener('click', () => {
      send('demo_click', { href: link.href });
    });
  });
}

function initApp() {
  initWhatsAppButtons();
  initSmoothScroll();
  initMobileMenu();
  initHeroMockupTabs();
  initSavingsCalculator();
  initContactIntentSelector();
  initFaqFilters();
  initAnalytics();
  printSystemBanner();
}

// Initialize on DOM Ready or immediately if document is already loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}




