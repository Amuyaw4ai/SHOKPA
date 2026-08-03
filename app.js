/* SHKOPA Landing Page Logic */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initModalLogic();
  initWaitlistForms();
  initHowItWorksTabs();
  initDeliveryCalculator();
  initMobileMenu();
});

/* Theme Toggle (Light / Dark Mode) */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  
  // Default is dark mode
  const savedTheme = localStorage.getItem('shkopa-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('shkopa-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

/* Modal Open / Close Logic */
function initModalLogic() {
  const modal = document.getElementById('waitlistModal');
  const modalClose = document.getElementById('modalCloseBtn');
  const triggerBtns = document.querySelectorAll('.open-waitlist-btn');

  const tabShopper = document.getElementById('tabShopper');
  const tabVendor = document.getElementById('tabVendor');
  const formShopper = document.getElementById('formShopper');
  const formVendor = document.getElementById('formVendor');

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = btn.getAttribute('data-tab') || 'shopper';
      openModal(targetTab);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function openModal(tab) {
    if (!modal) return;
    modal.classList.add('active');
    switchModalTab(tab);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
  }

  if (tabShopper && tabVendor) {
    tabShopper.addEventListener('click', () => switchModalTab('shopper'));
    tabVendor.addEventListener('click', () => switchModalTab('vendor'));
  }

  function switchModalTab(tab) {
    if (tab === 'shopper') {
      tabShopper.classList.add('active');
      tabVendor.classList.remove('active');
      formShopper.style.display = 'block';
      formVendor.style.display = 'none';
    } else {
      tabVendor.classList.add('active');
      tabShopper.classList.remove('active');
      formShopper.style.display = 'none';
      formVendor.style.display = 'block';
    }
  }
}

/* Form Submission & Storage */
function initWaitlistForms() {
  const heroQuickForm = document.getElementById('heroQuickForm');
  const modalShopperForm = document.getElementById('modalShopperForm');
  const modalVendorForm = document.getElementById('modalVendorForm');

  if (heroQuickForm) {
    heroQuickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = heroQuickForm.querySelector('input');
      if (input && input.value.trim()) {
        saveWaitlistEntry({ type: 'shopper', contact: input.value.trim(), source: 'hero' });
        showToast('🎉 You are on the VIP waitlist! We will notify you at launch.');
        input.value = '';
      }
    });
  }

  if (modalShopperForm) {
    modalShopperForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('shopperName').value;
      const contact = document.getElementById('shopperContact').value;
      const area = document.getElementById('shopperArea').value;

      saveWaitlistEntry({ type: 'shopper', name, contact, area });
      showToast('🚀 VIP Early Access confirmed! Welcome to SHKOPA.');
      closeModal();
      modalShopperForm.reset();
    });
  }

  if (modalVendorForm) {
    modalVendorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const storeName = document.getElementById('vendorStoreName').value;
      const contact = document.getElementById('vendorContact').value;
      const city = document.getElementById('vendorCity').value;

      saveWaitlistEntry({ type: 'vendor', storeName, contact, city });
      showToast('🤝 Vendor partner application received! Our team will contact you shortly.');
      closeModal();
      modalVendorForm.reset();
    });
  }

  function closeModal() {
    const modal = document.getElementById('waitlistModal');
    if (modal) modal.classList.remove('active');
  }

  function saveWaitlistEntry(entry) {
    const existing = JSON.parse(localStorage.getItem('shkopa_waitlist') || '[]');
    existing.push({ ...entry, timestamp: new Date().toISOString() });
    localStorage.setItem('shkopa_waitlist', JSON.stringify(existing));
  }
}

/* How It Works Interactive Tabs */
function initHowItWorksTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const stepNumber = document.getElementById('stepNumberText');
  const stepTitle = document.getElementById('stepTitleText');
  const stepDesc = document.getElementById('stepDescText');
  const stepIcon = document.getElementById('stepIconVisual');

  const stepsData = {
    1: {
      number: 'STEP 01 / BROWSE',
      title: 'Select Packaged Goods from Local Dukas',
      desc: 'Open SHKOPA and pick your essential FMCG items—cereals, snacks, instant noodles, or cold beverages—from top provision stores in your neighborhood.',
      icon: '🛒'
    },
    2: {
      number: 'STEP 02 / INSTANT PACKING',
      title: 'Vendor Alert & Pre-Packing',
      desc: 'The nearest partner store receives an instant alert via our lightweight Vendor App and pre-packs your items immediately so there is zero rider wait time.',
      icon: '⚡'
    },
    3: {
      number: 'STEP 03 / FAST DOORSTEP HANDOFF',
      title: 'Under 20-Min Doorstep Delivery',
      desc: 'A local neighborhood rider picks up your pre-packed parcel and delivers it directly to your home, office, or dorm room. Pay via Mobile Money (M-Pesa / Tigo Pesa) or Cash on Delivery.',
      icon: '🛵'
    }
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const step = btn.getAttribute('data-step');
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (stepsData[step]) {
        stepNumber.textContent = stepsData[step].number;
        stepTitle.textContent = stepsData[step].title;
        stepDesc.textContent = stepsData[step].desc;
        stepIcon.textContent = stepsData[step].icon;
      }
    });
  });
}

/* Delivery Estimator Widget */
function initDeliveryCalculator() {
  const calcArea = document.getElementById('calcArea');
  const calcBundle = document.getElementById('calcBundle');
  const estTimeVal = document.getElementById('estTimeVal');
  const estFeeVal = document.getElementById('estFeeVal');

  if (!calcArea || !calcBundle) return;

  function updateEstimate() {
    const areaMultiplier = parseFloat(calcArea.value) || 1;
    const bundleSize = parseInt(calcBundle.value) || 1;

    // Delivery time calculation in mins
    const baseMins = 12;
    const totalTime = Math.round(baseMins * areaMultiplier + bundleSize * 1.5);

    // Delivery fee in Tanzanian Shillings (TZS)
    const baseFeeTZS = 2000;
    const totalFeeTZS = Math.round(baseFeeTZS * areaMultiplier);

    if (estTimeVal) estTimeVal.textContent = `${totalTime} Mins`;
    if (estFeeVal) estFeeVal.textContent = `TZS ${totalFeeTZS.toLocaleString()}`;
  }

  calcArea.addEventListener('change', updateEstimate);
  calcBundle.addEventListener('change', updateEstimate);

  updateEstimate();
}

/* Toast System */
function showToast(message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}

/* Mobile Navigation */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'var(--bg-card)';
        navLinks.style.padding = '1.5rem';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
      }
    });
  }
}
