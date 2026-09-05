/* ==========================================================================
   JORNADA DA LIBERTAÇÃO EMOCIONAL - INTERACTION SCRIPTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. FAQ Accordion Interaction
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all accordions
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherHeader = otherItem.querySelector('.faq-header');
        if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
      });
      
      // Toggle current accordion if it was not active
      if (!isActive) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // 4. Cookie Consent Banner & Privacy Policy Trigger
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAcceptBtn = document.getElementById('cookieAcceptBtn');
  const cookiePolicyBtn = document.getElementById('cookiePolicyBtn');
  const privacyModal = document.getElementById('privacyModal');
  const privacyCloseBtns = document.querySelectorAll('.js-privacy-close');
  const COOKIE_CONSENT_KEY = 'raquel_vieira_cookie_consent';

  if (cookieBanner) {
    const isConsentGiven = localStorage.getItem(COOKIE_CONSENT_KEY);

    if (!isConsentGiven) {
      setTimeout(() => {
        cookieBanner.classList.add('active');
      }, 600);
    }

    if (cookieAcceptBtn) {
      cookieAcceptBtn.addEventListener('click', () => {
        localStorage.setItem(COOKIE_CONSENT_KEY, 'true');
        cookieBanner.classList.remove('active');
      });
    }

    if (cookiePolicyBtn && privacyModal) {
      cookiePolicyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        privacyModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    }

    privacyCloseBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (privacyModal) {
          privacyModal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    });

    if (privacyModal) {
      privacyModal.addEventListener('click', (e) => {
        if (e.target === privacyModal) {
          privacyModal.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }
  }
});

