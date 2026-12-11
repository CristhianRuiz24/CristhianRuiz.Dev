/**
 * ==========================================================================
 * SAVINGS CALCULATOR MODULE — CrisDev
 * Pure calculation logic and interactive DOM handler for the 3-year
 * cost-of-ownership comparison.
 * ==========================================================================
 */

import { PRICING, getThreeYearCostGross, getAnnualGross, getSetupGross } from '../config/pricing.js?v=14.0';

/**
 * Calculates 3-year subscription costs, CrisDev investment, and net savings.
 *
 * @param {number} monthlyExpense - Monthly fee paid to traditional SaaS or directories (MXN)
 * @param {'pkg1' | 'pkg2' | 'pkg3'} packageType - CrisDev package id
 * @returns {object} Calculation breakdown
 */
export function calculateSavings(monthlyExpense, packageType = 'pkg3') {
  const pkg = PRICING[packageType] || PRICING.pkg3;
  const expense = Math.max(0, Number(monthlyExpense) || 0);
  const saasTotal = expense * 36;
  const crisdevTotal = getThreeYearCostGross(pkg.id);
  const netSavings = saasTotal - crisdevTotal;
  const monthlyRecurring = getAnnualGross(pkg.id) / 12;
  const setupGross = getSetupGross(pkg.id);
  const hasSavings = netSavings > 0;

  let roiMonths = 0;
  if (hasSavings && expense > monthlyRecurring) {
    roiMonths = Math.ceil(setupGross / (expense - monthlyRecurring));
  }

  return {
    monthlyExpense: expense,
    packageType: pkg.id,
    packageLabel: pkg.label,
    saasTotal,
    crisdevTotal,
    netSavings,
    roiMonths,
    monthlyRecurring,
    hasSavings,
    // Backward-compatible alias for the commercial guardrail documented in AGENTS.md.
    isConsultative: !hasSavings
  };
}

/**
 * Formats a number into clean Mexican Pesos string ($XX,XXX MXN).
 * Correctly positions the negative sign before currency symbol (-$X,XXX MXN).
 *
 * @param {number} amount
 * @param {boolean} includeSign
 * @returns {string} Formatted currency string
 */
export function formatCurrencyMXN(amount, includeSign = false) {
  const num = Math.round(Number(amount) || 0);
  if (num < 0) {
    const formattedAbs = Math.abs(num).toLocaleString('es-MX');
    return `-$${formattedAbs} MXN`;
  }
  const formatted = num.toLocaleString('es-MX');
  if (includeSign && num > 0) {
    return `+$${formatted} MXN`;
  }
  return `$${formatted} MXN`;
}

/**
 * Builds encoded WhatsApp CTA URL with dynamic savings payload or consultative message.
 *
 * @param {number} netSavings
 * @param {number} monthlyExpense
 * @param {'pkg1' | 'pkg2' | 'pkg3'} packageType
 * @returns {string} Full WhatsApp URL
 */
export function buildWhatsappUrl(netSavings, monthlyExpense, packageType = 'pkg3') {
  if (netSavings <= 0) {
    const consultText = 'Hola Cristhian, estuve usando la calculadora de tu sitio y me gustaría que me asesores sobre qué paquete me conviene más para mi consultorio.';
    return `https://wa.me/528130938884?text=${encodeURIComponent(consultText)}`;
  }

  const pkg = PRICING[packageType] || PRICING.pkg3;
  const savingsStr = formatCurrencyMXN(netSavings, true);
  const expenseStr = formatCurrencyMXN(monthlyExpense);
  const pkgStr = `Paquete ${pkg.id.replace('pkg', '0')} (${pkg.label})`;
  const text = `Hola Cristhian, calculé en tu sitio un ahorro estimado de ${savingsStr} a 3 años frente a pagar ${expenseStr}/mes en plataformas de renta. Me interesa cotizar mi ${pkgStr}.`;
  return `https://wa.me/528130938884?text=${encodeURIComponent(text)}`;
}

/**
 * Lightweight, dependency-free analytics hook.
 * Dispatches a DOM event and forwards to Plausible if it is present.
 * @param {string} name
 * @param {object} detail
 */
function trackEvent(name, detail = {}) {
  try {
    window.dispatchEvent(new CustomEvent('crisdev:calculator', { detail: { name, ...detail } }));
    if (typeof window.plausible === 'function') {
      window.plausible(name, { props: detail });
    }
  } catch (_) {
    // Analytics must never break the calculator.
  }
}

/**
 * Initializes DOM listeners and interactive reactivity for the calculator.
 */
export function initSavingsCalculator() {
  const slider = document.getElementById('monthlyExpenseSlider');
  const sliderDisplay = document.getElementById('sliderValueDisplay');
  const presetBtns = document.querySelectorAll('.preset-btn');
  const packageBtns = document.querySelectorAll('.package-pill-btn');
  const pkg1Link = document.getElementById('pkg1Link');
  const saasDisplay = document.getElementById('saasTotalDisplay');
  const crisdevDisplay = document.getElementById('crisdevTotalDisplay');
  const crisdevPeriod = document.getElementById('crisdevPeriodDisplay');
  const netSavingsCard = document.getElementById('netSavingsCard');
  const savingsCardHeader = document.getElementById('savingsCardHeader');
  const netSavingsDisplay = document.getElementById('netSavingsDisplay');
  const savingsCardPeriod = document.getElementById('savingsCardPeriod');
  const roiBadgeDisplay = document.getElementById('roiBadgeDisplay');
  const recoveryBannerText = document.getElementById('recoveryBannerText');
  const calcCtaSubtext = document.getElementById('calcCtaSubtext');
  const whatsappCta = document.getElementById('calcWhatsappCta');

  if (!slider || !saasDisplay || !netSavingsDisplay) return;

  let currentPackage = 'pkg3';
  let hasTrackedInitial = false;

  function setPackage(pkg) {
    currentPackage = pkg;
    packageBtns.forEach(b => {
      const isActive = b.getAttribute('data-package') === currentPackage;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-checked', isActive ? 'true' : 'false');
    });
    if (pkg1Link) {
      const isPkg1 = currentPackage === 'pkg1';
      pkg1Link.classList.toggle('is-active', isPkg1);
      pkg1Link.setAttribute('aria-pressed', isPkg1 ? 'true' : 'false');
    }
    updateView();
  }

  function updateView() {
    const expense = Number(slider.value) || 2018.4;
    const result = calculateSavings(expense, currentPackage);

    if (sliderDisplay) {
      sliderDisplay.textContent = `${formatCurrencyMXN(expense)}/mes`;
    }

    saasDisplay.textContent = formatCurrencyMXN(result.saasTotal);
    crisdevDisplay.textContent = formatCurrencyMXN(result.crisdevTotal);

    if (crisdevPeriod) {
      if (currentPackage === 'pkg2') {
        crisdevPeriod.textContent = 'Incluye $2,900 de inicio + 3 anualidades de $5,990 (plan anual, ahorras 2 meses al año).';
      } else if (currentPackage === 'pkg3') {
        crisdevPeriod.textContent = 'Incluye $7,900 de inicio + 3 anualidades de $6,990 (plan anual, dominio .com incluido el 1er año).';
      } else {
        crisdevPeriod.textContent = 'Incluye $5,900 de inicio + 2 renovaciones de hosting de $1,200 (años 2 y 3). Solo renuevas tu dominio (~$300–$500/año).';
      }
    }

    if (recoveryBannerText) {
      if (currentPackage === 'pkg1') {
        recoveryBannerText.innerHTML = '<strong>El valor de tu web propia:</strong> con 1 o 2 pacientes nuevos al año recuperas la inversión; el sitio es tuyo y no pagas comisión por consulta.';
      } else if (currentPackage === 'pkg2') {
        recoveryBannerText.innerHTML = '<strong>El valor del orden y la privacidad:</strong> centralizas agenda, expedientes y notas sin depender de un directorio; tu base de datos es privada y exportable.';
      } else {
        recoveryBannerText.innerHTML = '<strong>El valor de no perder pacientes:</strong> si recuperas 2 citas al mes (~$1,600), el software se paga solo; además CrisDev no cobra comisiones por paciente.';
      }
    }

    if (result.hasSavings) {
      if (netSavingsCard) {
        netSavingsCard.classList.add('card-featured');
        netSavingsCard.classList.remove('card-negative');
      }
      if (savingsCardHeader) {
        savingsCardHeader.textContent = 'Tu ahorro neto a 3 años';
      }
      netSavingsDisplay.textContent = formatCurrencyMXN(result.netSavings, true);

      if (savingsCardPeriod) {
        savingsCardPeriod.textContent = 'Dinero que se queda en tu consultorio comparado con Doctoralia + IVA, en vez de pagar comisiones y rentas.';
      }

      if (roiBadgeDisplay) {
        roiBadgeDisplay.style.display = 'inline-flex';
        roiBadgeDisplay.className = 'metric-badge-roi';
        const months = result.roiMonths;
        roiBadgeDisplay.innerHTML = `
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Recuperas el enganche en ~${months} ${months === 1 ? 'mes' : 'meses'}</span>
        `;
      }

      if (calcCtaSubtext) {
        calcCtaSubtext.textContent = '¿Listo para dejar de pagar rentas mensuales y tener tu plataforma propia?';
      }

      if (whatsappCta) {
        whatsappCta.href = buildWhatsappUrl(result.netSavings, expense, currentPackage);
        const ctaSpan = whatsappCta.querySelector('span');
        if (ctaSpan) ctaSpan.textContent = 'Quiero este ahorro con mi plataforma propia';
      }
    } else {
      if (netSavingsCard) {
        netSavingsCard.classList.remove('card-featured');
        netSavingsCard.classList.add('card-negative');
      }
      if (savingsCardHeader) {
        savingsCardHeader.textContent = 'Diferencia de inversión';
      }
      netSavingsDisplay.textContent = formatCurrencyMXN(result.netSavings, true);

      if (savingsCardPeriod) {
        savingsCardPeriod.textContent = 'Tu gasto actual es menor que el paquete seleccionado. Si necesitas expedientes y agenda, el costo se justifica por la operación; si solo buscas precio, el Paquete 01 es la opción.';
      }

      if (roiBadgeDisplay) {
        roiBadgeDisplay.style.display = 'none';
      }

      if (calcCtaSubtext) {
        calcCtaSubtext.textContent = '¿Quieres que veamos tu caso y el paquete que sí te conviene?';
      }

      if (whatsappCta) {
        whatsappCta.href = buildWhatsappUrl(result.netSavings, expense, currentPackage);
        const ctaSpan = whatsappCta.querySelector('span');
        if (ctaSpan) ctaSpan.textContent = 'Solicitar asesoría para elegir mi paquete';
      }
    }

    if (!hasTrackedInitial) {
      hasTrackedInitial = true;
      trackEvent('calculator_view', { package: currentPackage, expense });
    }
  }

  // Slider input event
  slider.addEventListener('input', () => {
    presetBtns.forEach(btn => {
      const val = Number(btn.getAttribute('data-preset-value'));
      btn.classList.toggle('is-active', val === Number(slider.value));
    });
    updateView();
  });

  // Preset buttons click events
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = Number(btn.getAttribute('data-preset-value'));
      if (!val) return;
      slider.value = val;
      presetBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const suggestedPkg = btn.getAttribute('data-suggested-package');
      if (suggestedPkg && PRICING[suggestedPkg]) {
        setPackage(suggestedPkg);
      } else {
        updateView();
      }

      trackEvent('calculator_preset', { value: val, package: currentPackage });
    });
  });

  // Package toggle click & keyboard arrow events
  packageBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-package');
      if (!pkg || pkg === currentPackage) return;
      setPackage(pkg);
      trackEvent('calculator_package', { package: pkg });
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % packageBtns.length
        : (idx - 1 + packageBtns.length) % packageBtns.length;
      const nextBtn = packageBtns[nextIdx];
      const pkg = nextBtn.getAttribute('data-package');
      if (pkg) setPackage(pkg);
      nextBtn.focus();
    });
  });

  if (pkg1Link) {
    pkg1Link.addEventListener('click', () => {
      setPackage('pkg1');
      trackEvent('calculator_package', { package: 'pkg1' });
    });
  }

  if (whatsappCta) {
    whatsappCta.addEventListener('click', () => {
      trackEvent('calculator_cta', { package: currentPackage, expense: Number(slider.value) || 2018.4 });
    });
  }

  // Initial trigger
  updateView();
}

/**
 * Initializes the 15-minute live demo vs general chat intent selector in #contact.
 */
export function initContactIntentSelector() {
  const intentBtns = document.querySelectorAll('.intent-pill-btn');
  const mainWhatsappBtn = document.querySelector('#contact .cta-whatsapp');
  if (!intentBtns.length || !mainWhatsappBtn) return;

  const btnSpan = mainWhatsappBtn.querySelector('span');

  const URL_CHAT = 'https://wa.me/528130938884?text=Hola%20Cristhian,%20vi%20tu%20sitio%20y%20me%20interesa%20modernizar%20mi%20consulta';
  const URL_DEMO = 'https://wa.me/528130938884?text=Hola%20Cristhian,%20me%20gustar%C3%ADa%20agendar%20una%20demostraci%C3%B3n%20en%20vivo%20de%2015%20minutos%20en%20pantalla%20compartida%20de%20tu%20plataforma%20cl%C3%ADnica.';

  const selectIntent = (btn) => {
    const intent = btn.getAttribute('data-intent');
    intentBtns.forEach(b => {
      b.classList.remove('is-active');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-checked', 'true');

    if (intent === 'demo') {
      mainWhatsappBtn.href = URL_DEMO;
      if (btnSpan) btnSpan.textContent = 'Agendar Demo de 15 Min por WhatsApp';
    } else {
      mainWhatsappBtn.href = URL_CHAT;
      if (btnSpan) btnSpan.textContent = 'Hablar con Cristhian por WhatsApp';
    }
  };

  intentBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectIntent(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % intentBtns.length
        : (idx - 1 + intentBtns.length) % intentBtns.length;
      const nextBtn = intentBtns[nextIdx];
      selectIntent(nextBtn);
      nextBtn.focus();
    });
  });
}
