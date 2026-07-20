/**
 * HavenBuild Construction LLC — Main JavaScript
 * Shared header/footer + menus, dropdowns, animations, forms
 */

(function () {
  'use strict';

  const DESKTOP_BP = 1200;

  const HEADER_HTML = `
  <header class="site-header">
    <div class="header-inner">
      <a href="index.html" class="logo-link" aria-label="HavenBuild Construction LLC Home">
        <img src="images/logo.png" alt="HavenBuild Construction LLC" class="logo-img" width="56" height="70">
      </a>
      <nav class="nav-desktop" aria-label="Main navigation">
        <a href="index.html" class="nav-link">Home</a>
        <a href="about.html" class="nav-link">About</a>
        <div class="nav-dropdown">
          <button type="button" class="nav-link nav-dropdown-toggle" aria-expanded="false" aria-haspopup="true">
            Services
            <svg class="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="nav-dropdown-menu" role="menu">
            <a href="services.html" role="menuitem">All Services</a>
            <a href="kitchen-renovations.html" role="menuitem">Kitchen Renovations</a>
            <a href="bathroom-renovations.html" role="menuitem">Bathroom Renovations</a>
            <a href="basement-finishing.html" role="menuitem">Basement Finishing</a>
            <a href="home-additions.html" role="menuitem">Home Additions</a>
            <a href="decks-patios.html" role="menuitem">Decks &amp; Patios</a>
            <a href="pavers.html" role="menuitem">Pavers</a>
          </div>
        </div>
        <a href="process.html" class="nav-link">Process</a>
        <a href="portfolio.html" class="nav-link">Portfolio</a>
        <a href="why-us.html" class="nav-link">Why Us</a>
        <a href="testimonials.html" class="nav-link">Reviews</a>
        <a href="contact.html" class="nav-link">Contact</a>
      </nav>
      <div class="header-actions">
        <a href="tel:7326162666" class="header-phone" aria-label="Call HavenBuild">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          732-616-2666
        </a>
        <a href="free-estimate.html" class="btn btn-gold btn-sm header-cta"><span class="cta-full">Free Estimate</span><span class="cta-short">Estimate</span></a>
        <button class="mobile-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>
  <nav id="mobile-menu" class="mobile-menu" aria-label="Mobile navigation" hidden>
    <a href="index.html">Home</a>
    <a href="about.html">About</a>
    <div class="mobile-accordion">
      <button type="button" class="mobile-accordion-toggle" aria-expanded="false">
        Services
        <svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="mobile-accordion-panel">
        <a href="services.html">All Services</a>
        <a href="kitchen-renovations.html">Kitchen Renovations</a>
        <a href="bathroom-renovations.html">Bathroom Renovations</a>
        <a href="basement-finishing.html">Basement Finishing</a>
        <a href="home-additions.html">Home Additions</a>
        <a href="decks-patios.html">Decks &amp; Patios</a>
        <a href="pavers.html">Pavers</a>
      </div>
    </div>
    <a href="process.html">Our Process</a>
    <a href="portfolio.html">Portfolio</a>
    <a href="why-us.html">Why Choose Us</a>
    <a href="testimonials.html">Testimonials</a>
    <a href="financing.html">Financing</a>
    <a href="free-estimate.html">Free Estimate</a>
    <a href="faq.html">FAQ</a>
    <a href="service-areas.html">Service Areas</a>
    <a href="contact.html">Contact</a>
    <div class="mobile-menu-cta">
      <a href="tel:7326162666" class="btn btn-outline">732-616-2666</a>
      <a href="free-estimate.html" class="btn btn-gold">Get a Free Estimate</a>
    </div>
  </nav>
  <a href="tel:7326162666" class="float-call" aria-label="Call HavenBuild now">
    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
  </a>`;

  const FOOTER_HTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo-link" style="margin-bottom:0.5rem;">
            <img src="images/logo.png" alt="HavenBuild Construction LLC" class="logo-img-sm" width="48" height="60">
          </a>
          <p>Expert home renovations across Monmouth County and all of New Jersey. Transforming Spaces. Enhancing Lives.</p>
          <p style="font-size:0.85rem;color:rgba(255,255,255,0.55);">Quality You Can See. Service You Can Trust.</p>
          <div class="social-links">
            <a href="https://www.instagram.com/HavenBuildConstruction" target="_blank" rel="noopener noreferrer" aria-label="Instagram @HavenBuildConstruction">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="mailto:havenbuildnj@gmail.com" aria-label="Email">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
            <a href="tel:7326162666" aria-label="Phone">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="kitchen-renovations.html">Kitchen Renovations</a></li>
            <li><a href="bathroom-renovations.html">Bathroom Renovations</a></li>
            <li><a href="basement-finishing.html">Basement Finishing</a></li>
            <li><a href="home-additions.html">Home Additions</a></li>
            <li><a href="decks-patios.html">Decks &amp; Patios</a></li>
            <li><a href="pavers.html">Pavers</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="why-us.html">Why Choose Us</a></li>
            <li><a href="process.html">Our Process</a></li>
            <li><a href="portfolio.html">Portfolio</a></li>
            <li><a href="testimonials.html">Testimonials</a></li>
            <li><a href="financing.html">Financing</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="service-areas.html">Service Areas</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Get In Touch</h4>
          <div class="footer-contact-item">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            <a href="tel:7326162666">732-616-2666</a>
          </div>
          <div class="footer-contact-item">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <a href="mailto:havenbuildnj@gmail.com">havenbuildnj@gmail.com</a>
          </div>
          <div class="footer-contact-item">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>Monmouth County &amp; All of New Jersey</span>
          </div>
          <div class="footer-contact-item">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            <a href="https://www.instagram.com/HavenBuildConstruction" target="_blank" rel="noopener noreferrer">@HavenBuildConstruction</a>
          </div>
          <p style="font-size:0.85rem;margin:0.75rem 0 1rem;"><a href="https://www.havenbuild.com" style="color:var(--gold);text-decoration:none;">www.havenbuild.com</a></p>
          <a href="free-estimate.html" class="btn btn-gold btn-sm">Free Estimate</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 HavenBuild Construction LLC. All rights reserved. Owned by Prabhakar Baluguri.</p>
        <div class="footer-legal">
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms.html">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>`;

  function injectChrome() {
    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');
    if (headerMount) headerMount.innerHTML = HEADER_HTML;
    if (footerMount) footerMount.innerHTML = FOOTER_HTML;
  }

  /** Soften AOS: convert horizontal fades to fade-up to avoid jank/overflow */
  function normalizeAOSAttributes() {
    document.querySelectorAll('[data-aos="fade-left"], [data-aos="fade-right"]').forEach((el) => {
      el.setAttribute('data-aos', 'fade-up');
    });
  }

  function initAOS() {
    if (typeof AOS === 'undefined') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    normalizeAOSAttributes();

    AOS.init({
      duration: isMobile ? 500 : 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: isMobile ? 40 : 80,
      delay: 0,
      disable: reduceMotion,
    });

    // Recalculate after fonts/images settle so scroll triggers feel correct
    window.addEventListener('load', () => {
      AOS.refresh();
    });
  }

  function initHeader() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initDesktopDropdown() {
    const dropdown = document.querySelector('.nav-dropdown');
    if (!dropdown) return;

    const toggle = dropdown.querySelector('.nav-dropdown-toggle');
    const menu = dropdown.querySelector('.nav-dropdown-menu');
    if (!toggle || !menu) return;

    const close = () => {
      dropdown.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    const open = () => {
      dropdown.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    };

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (dropdown.classList.contains('is-open')) close();
      else open();
    });

    // Hover support on fine pointers (desktop)
    dropdown.addEventListener('mouseenter', () => {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) open();
    });
    dropdown.addEventListener('mouseleave', () => {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) close();
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', close);
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.mobile-menu');
    const floatCall = document.querySelector('.float-call');
    if (!toggle || !menu) return;

    // Start closed (remove hidden after mount so CSS transitions work)
    menu.hidden = false;

    const closeMenu = () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      if (floatCall) floatCall.classList.remove('is-hidden');
    };

    const openMenu = () => {
      toggle.classList.add('open');
      menu.classList.add('open');
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      if (floatCall) floatCall.classList.add('is-hidden');
      // Reset accordion each open for a clean state
      menu.querySelectorAll('.mobile-accordion').forEach((acc) => {
        acc.classList.remove('is-open');
        const btn = acc.querySelector('.mobile-accordion-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menu.classList.contains('open')) closeMenu();
      else openMenu();
    });

    // Accordion for Services
    menu.querySelectorAll('.mobile-accordion').forEach((acc) => {
      const btn = acc.querySelector('.mobile-accordion-toggle');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const willOpen = !acc.classList.contains('is-open');
        menu.querySelectorAll('.mobile-accordion').forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.mobile-accordion-toggle');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          acc.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= DESKTOP_BP) closeMenu();
    });
  }

  function initFAQ() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach((other) => {
          other.classList.remove('open');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function setActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const current = path === '' ? 'index.html' : path;

    const servicePages = [
      'services.html',
      'kitchen-renovations.html',
      'bathroom-renovations.html',
      'basement-finishing.html',
      'home-additions.html',
      'decks-patios.html',
      'pavers.html',
    ];

    document.querySelectorAll('.nav-link, .mobile-menu a').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const linkPage = href.split('/').pop().split('#')[0];
      if (linkPage === current) link.classList.add('active');
    });

    // Highlight Services parent when on any service page
    if (servicePages.includes(current)) {
      const servicesToggle = document.querySelector('.nav-dropdown-toggle');
      if (servicesToggle) servicesToggle.classList.add('active');
      const mobileServices = document.querySelector('.mobile-accordion-toggle');
      if (mobileServices) mobileServices.classList.add('active');
    }
  }

  function initForms() {
    const thankYouUrl = new URL('thank-you.html', window.location.href).href;
    document.querySelectorAll('form').forEach((form) => {
      const action = (form.getAttribute('action') || '').toLowerCase();
      if (!action.includes('formspree')) return;

      let next = form.querySelector('input[name="_next"]');
      if (!next) {
        next = document.createElement('input');
        next.type = 'hidden';
        next.name = '_next';
        form.appendChild(next);
      }
      next.value = thankYouUrl;
    });
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerH = document.querySelector('.site-header')?.offsetHeight || 92;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    injectChrome();
    initHeader();
    initDesktopDropdown();
    initMobileMenu();
    initFAQ();
    setActiveNav();
    initForms();
    initSmoothAnchors();
    initAOS();
  });
})();
