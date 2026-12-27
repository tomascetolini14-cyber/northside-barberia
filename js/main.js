/**
 * NORTHSIDE — Lógica de interfaz e interacciones
 * Sin dependencias externas ni sistemas de reservas simulados.
 * Todas las reservas abren WhatsApp con un mensaje prearmado.
 */

(function () {
  'use strict';

  const config = window.NORTHSIDE_CONFIG;
  if (!config) return;

  function buildWhatsAppUrl(message) {
    const cleanPhone = String(config.whatsappNumber).replace(/\D/g, '');
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  /* 1. Hidratar datos de negocio desde config.js */
  function hydrateBusinessInfo() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText('heroAddress', config.addressShort);
    setText('heroHours', config.hoursSummary);
    setText('mobileAddress', config.addressShort);
    setText('mobileHours', config.hoursSummary);
    setText('footerAddress', `${config.addressLine1}, Mar del Plata`);
    setText('footerHours', config.hoursSummary);
    setText('currentYear', new Date().getFullYear());

    const addressText = document.getElementById('addressText');
    if (addressText) {
      addressText.innerHTML = `${config.addressLine1}<br />${config.addressLine2}`;
    }

    const mapsLink = document.getElementById('mapsLink');
    if (mapsLink) mapsLink.href = config.mapsUrl;

    const phoneLink = document.getElementById('phoneLink');
    if (phoneLink) {
      const telHref = `tel:+${String(config.whatsappNumber).replace(/\D/g, '')}`;
      phoneLink.href = telHref;
      phoneLink.textContent = config.phoneDisplay;
    }

    const instagramLink = document.getElementById('instagramLink');
    if (instagramLink) {
      instagramLink.href = config.instagramUrl;
      instagramLink.textContent = config.instagramHandle;
    }

    const hoursList = document.getElementById('hoursList');
    if (hoursList) {
      hoursList.innerHTML = config.hoursSchedule
        .map(
          (item) =>
            `<li><span class="hours-day">${item.day}</span><span class="hours-time">${item.time}</span></li>`
        )
        .join('');
    }

    // Todos los enlaces directos de WhatsApp declarados en HTML
    document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
      const msg =
        link.getAttribute('data-whatsapp-message') ||
        `Hola ${config.businessName}, quisiera reservar un turno.`;
      link.href = buildWhatsAppUrl(msg);
    });
  }

  /* 2. Renderizar y filtrar servicios */
  function initServices() {
    const listEl = document.getElementById('servicesList');
    const selectEl = document.getElementById('bookingService');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (selectEl) {
      selectEl.innerHTML = config.services
        .map(
          (s) =>
            `<option value="${s.name}">${s.name} — ${s.price} (${s.duration})</option>`
        )
        .join('');
    }

    function renderServices(category) {
      if (!listEl) return;
      const items =
        category === 'todos'
          ? config.services
          : config.services.filter((s) => s.category === category);

      listEl.innerHTML = items
        .map((service) => {
          const msg = `Hola ${config.businessName}, quiero reservar un turno para ${service.name} (${service.price}).`;
          const waUrl = buildWhatsAppUrl(msg);
          return `
            <article class="service-row">
              <div class="service-info">
                <div class="service-top">
                  <h3 class="service-name">${service.name}</h3>
                  <span class="service-duration">${service.duration}</span>
                </div>
                <p class="service-desc">${service.description}</p>
              </div>
              <div class="service-price">${service.price}</div>
              <a
                href="${waUrl}"
                class="service-cta"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reservar ${service.name} por WhatsApp"
              >
                Reservar →
              </a>
            </article>
          `;
        })
        .join('');
    }

    renderServices('todos');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter') || 'todos';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderServices(category);
      });
    });
  }

  /* 3. Selector rápido de mensaje para WhatsApp */
  function initBookingComposer() {
    const selectEl = document.getElementById('bookingService');
    const slotButtons = document.querySelectorAll('.slot-btn');
    const waBtn = document.getElementById('bookingWhatsappBtn');
    if (!selectEl || !waBtn) return;

    let selectedSlot = 'Mañana (10:00 – 13:00)';

    function updateBookingLink() {
      const selectedService = selectEl.value || config.services[0]?.name || 'Corte';
      const message = `Hola ${config.businessName}, quiero reservar un turno para ${selectedService}. Franja preferida: ${selectedSlot}.`;
      waBtn.href = buildWhatsAppUrl(message);
    }

    selectEl.addEventListener('change', updateBookingLink);

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSlot = btn.getAttribute('data-slot') || selectedSlot;
        slotButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-checked', String(active));
        });
        updateBookingLink();
      });
    });

    updateBookingLink();
  }

  /* 4. Header scroll + menú móvil + navegación activa */
  function initNavigation() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.main-nav .nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function onScroll() {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 40);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    function setMenuOpen(open) {
      if (!menuToggle || !mobileMenu) return;
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('no-scroll', open);
    }

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.classList.contains('is-open');
        setMenuOpen(!isOpen);
      });
    }

    document.querySelectorAll('.mobile-link, .mobile-cta').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-45% 0px -45% 0px' }
      );

      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  /* 5. Botón copiar dirección */
  function initCopyAddress() {
    const btn = document.getElementById('copyAddressBtn');
    const feedback = document.getElementById('copyFeedback');
    if (!btn || !feedback) return;

    const fullAddress = `${config.addressLine1}, ${config.addressLine2}`;

    btn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(fullAddress);
        } else {
          const temp = document.createElement('textarea');
          temp.value = fullAddress;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        feedback.textContent = 'Dirección copiada al portapapeles.';
      } catch {
        feedback.textContent = `Dirección: ${fullAddress}`;
      }

      setTimeout(() => {
        feedback.textContent = '';
      }, 3000);
    });
  }

  /* 6. Lightbox de galería */
  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const caption = document.getElementById('lightboxCaption');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const triggers = document.querySelectorAll('.gallery-trigger');

    if (!lightbox || !img || !caption || !triggers.length) return;

    let currentIndex = 0;

    function showSlide(index) {
      const total = config.gallery.length;
      currentIndex = (index + total) % total;
      const item = config.gallery[currentIndex];
      img.src = item.src;
      img.alt = item.caption;
      caption.textContent = `${item.caption} (${currentIndex + 1} / ${total})`;
    }

    function openLightbox(index) {
      showSlide(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
      closeBtn?.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    }

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const index = Number(trigger.getAttribute('data-index')) || 0;
        openLightbox(index);
      });
    });

    closeBtn?.addEventListener('click', closeLightbox);
    prevBtn?.addEventListener('click', () => showSlide(currentIndex - 1));
    nextBtn?.addEventListener('click', () => showSlide(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
    });
  }

  /* 7. Animaciones sutiles al hacer scroll */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  hydrateBusinessInfo();
  initServices();
  initBookingComposer();
  initNavigation();
  initCopyAddress();
  initLightbox();
  initScrollReveal();
})();
