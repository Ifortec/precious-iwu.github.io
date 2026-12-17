document.documentElement.classList.add('js');

(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header, navigation and scroll state ---------- */
  const header = $('.site-header');
  const menuToggle = $('.menu-toggle');
  const mobileNav = $('#mobile-nav');
  const backToTop = $('.back-to-top');

  const updateScrollState = () => {
    const hasScrolled = window.scrollY > 24;
    header?.classList.toggle('scrolled', hasScrolled);
    if (backToTop) backToTop.hidden = window.scrollY < 700;
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });

  const closeMenu = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mobileNav.hidden = true;
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    mobileNav.hidden = isOpen;
  });

  $$('#mobile-nav a').forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 920) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  const observedSections = ['about', 'expertise', 'work', 'experience', 'credentials']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$('.desktop-nav a').forEach(link => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    observedSections.forEach(section => navObserver.observe(section));
  }

  /* ---------- Gentle content reveals with a no-motion fallback ---------- */
  const revealItems = $$('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('reveal-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -45px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  }

  /* ---------- Accessible experience tabs ---------- */
  const tabs = $$('.experience-tabs [role="tab"]');
  const panels = $$('.timeline-panel[role="tabpanel"]');

  const activateTab = (tab, setFocus = false) => {
    const target = tab.dataset.tab;
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.panel !== target; });
    if (setFocus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  /* ---------- Detailed project case studies ---------- */
  const caseStudies = {
    lms: {
      category: 'Learning technology · FUTO',
      title: 'Web-Based Learning Management System for Project & Thesis Writing',
      summary: 'A Moodle-based learning environment developed to support project and thesis writing through a customised frontend, organised learning content and a more usable presentation.',
      objective: 'Create a clearer web-based learning environment where project and thesis-writing resources could be presented in a structured, accessible and consistent way.',
      role: 'Frontend development and Moodle learning-environment customisation.',
      contributions: [
        'Developed the frontend for the web-based learning platform.',
        'Customised the Moodle environment to suit the learning purpose.',
        'Organised learning content to support clearer navigation and use.',
        'Improved the platform’s presentation and overall usability.'
      ],
      capabilities: 'Learning management systems, frontend implementation, content organisation, user-focused presentation and educational technology.',
      tools: ['Moodle', 'HTML', 'CSS', 'JavaScript', 'Visual Studio Code'],
      link: 'http://lms.project.futo.edu.ng',
      linkLabel: 'Visit the LMS project'
    },
    hub: {
      category: 'Entrepreneurship · Student technology',
      title: 'Tech Aesthetic Hub',
      summary: 'A student-focused technology essentials initiative combining business concept development with product communication, customer support and order coordination.',
      objective: 'Shape a clear, student-relevant technology essentials offering and connect product information with responsive customer communication.',
      role: 'Business concept contribution, technology product promotion, customer communication and order coordination.',
      contributions: [
        'Contributed to development of the student-focused business concept.',
        'Promoted technology products and prepared clear product information.',
        'Communicated with potential customers about their product needs.',
        'Coordinated orders and supported follow-through with customers.'
      ],
      capabilities: 'Business communication, product positioning, customer support, information gathering and practical order administration.',
      tools: ['Business concept', 'Product information', 'Customer communication', 'Order coordination']
    },
    active: {
      category: 'Digital products · AI resources',
      title: 'Active Concept',
      summary: 'A digital-product initiative focused on practical AI prompt resources, from product development and packaging to promotion and online customer communication.',
      objective: 'Turn digital knowledge and AI prompt resources into clearly packaged products that could be communicated and marketed online.',
      role: 'Digital product development, AI prompt guide creation, packaging, promotion and online marketing.',
      contributions: [
        'Developed digital products and practical AI prompt guides.',
        'Packaged resources for clear digital presentation and delivery.',
        'Prepared promotional messaging and digital communication.',
        'Supported online marketing of the finished products.'
      ],
      capabilities: 'Digital product thinking, educational content development, AI prompt resource creation, copywriting and online promotion.',
      tools: ['AI prompt guides', 'Digital products', 'Content writing', 'Online marketing']
    }
  };

  const caseDialog = $('#case-dialog');
  const caseContent = $('#case-dialog-content');

  const syncDialogState = () => {
    document.body.classList.toggle('dialog-open', Boolean($('dialog[open]')));
  };

  const openCaseStudy = key => {
    const project = caseStudies[key];
    if (!project || !caseDialog || !caseContent) return;

    const contributions = project.contributions.map(item => `<li>${item}</li>`).join('');
    const tools = project.tools.map(item => `<span>${item}</span>`).join('');
    const projectLink = project.link
      ? `<a class="inline-link" href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkLabel}<svg class="icon"><use href="#i-external"/></svg></a>`
      : '';

    caseContent.innerHTML = `
      <div class="case-dialog-hero">
        <div class="project-meta"><span>${project.category}</span></div>
        <h2 id="case-dialog-title">${project.title}</h2>
      </div>
      <div class="case-dialog-body">
        <p class="case-summary">${project.summary}</p>
        <div class="case-detail-grid"><h3>Project focus</h3><p>${project.objective}</p></div>
        <div class="case-detail-grid"><h3>My role</h3><p>${project.role}</p></div>
        <div class="case-detail-grid"><h3>Contribution</h3><ul>${contributions}</ul></div>
        <div class="case-detail-grid"><h3>Capabilities</h3><p>${project.capabilities}</p></div>
        <div class="case-dialog-footer"><div class="tag-list">${tools}</div>${projectLink}</div>
      </div>`;

    caseDialog.showModal();
    syncDialogState();
  };

  $$('.case-button').forEach(button => {
    button.addEventListener('click', () => openCaseStudy(button.dataset.case));
  });
  $('[data-close-dialog]')?.addEventListener('click', () => caseDialog.close());
  caseDialog?.addEventListener('click', event => {
    if (event.target === caseDialog) caseDialog.close();
  });
  caseDialog?.addEventListener('close', syncDialogState);

  /* ---------- Credential filters ---------- */
  const filterButtons = $$('.credential-filters button');
  const credentialCards = $$('.credential-card');
  const credentialStatus = $('#credential-status');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;
      credentialCards.forEach(card => {
        const visible = filter === 'all' || card.dataset.category === filter;
        card.hidden = !visible;
        if (visible) {
          visibleCount += 1;
          card.classList.add('reveal-visible');
        }
      });

      const filterName = filter === 'all' ? 'all' : button.childNodes[0].textContent.trim().toLowerCase();
      if (credentialStatus) {
        credentialStatus.textContent = filter === 'all'
          ? `Showing all ${visibleCount} credentials`
          : `Showing ${visibleCount} ${filterName} credential${visibleCount === 1 ? '' : 's'}`;
      }
    });
  });

  /* ---------- Reusable, keyboard-accessible image viewer ---------- */
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightbox-image');
  const lightboxTitle = $('#lightbox-title');
  const lightboxMeta = $('#lightbox-meta');
  const lightboxCount = $('#lightbox-count');
  let lightboxItems = [];
  let lightboxIndex = 0;

  const updateLightbox = () => {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    const title = item.dataset.title || 'Portfolio image';
    const meta = item.dataset.meta || '';
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = `${title}${meta ? ` — ${meta}` : ''}`;
    lightboxTitle.textContent = title;
    lightboxMeta.textContent = meta;
    lightboxCount.textContent = `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(lightboxItems.length).padStart(2, '0')}`;
    const multiple = lightboxItems.length > 1;
    $('#lightbox-prev').hidden = !multiple;
    $('#lightbox-next').hidden = !multiple;
  };

  const moveLightbox = direction => {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + direction + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  };

  const openLightbox = trigger => {
    const group = trigger.dataset.gallery;
    lightboxItems = $$(`[data-gallery="${group}"]`).filter(item => !item.hidden && item.offsetParent !== null);
    if (!lightboxItems.length) lightboxItems = [trigger];
    lightboxIndex = Math.max(0, lightboxItems.indexOf(trigger));
    updateLightbox();
    lightbox.showModal();
    syncDialogState();
  };

  $$('[data-gallery]').forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
  });
  $('[data-close-lightbox]')?.addEventListener('click', () => lightbox.close());
  $('#lightbox-prev')?.addEventListener('click', () => moveLightbox(-1));
  $('#lightbox-next')?.addEventListener('click', () => moveLightbox(1));
  lightbox?.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveLightbox(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveLightbox(1);
    }
  });
  lightbox?.addEventListener('close', () => {
    if (lightboxImage) lightboxImage.src = '';
    syncDialogState();
  });

  /* ---------- Toast and clipboard utilities ---------- */
  const toast = $('#toast');
  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    clearTimeout(toastTimer);
    $('span', toast).textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3600);
  };

  const copyText = async text => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const successful = document.execCommand('copy');
    textarea.remove();
    if (!successful) throw new Error('Copy was not available');
  };

  $$('[data-copy-email]').forEach(button => {
    button.addEventListener('click', async () => {
      try {
        await copyText('iwuprecious317@gmail.com');
        showToast('Email address copied to your clipboard.');
      } catch {
        showToast('Copy unavailable. Email: iwuprecious317@gmail.com');
      }
    });
  });

  /* ---------- Contact enquiry: local draft, no data collection ---------- */
  const contactForm = $('#contact-form');
  const messageField = $('#sender-message');
  const characterCount = $('#character-count');
  const draftReady = $('#draft-ready');
  const draftLink = $('#email-draft-link');
  let enquiryText = '';

  messageField?.addEventListener('input', () => {
    characterCount.textContent = String(messageField.value.length);
  });

  contactForm?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const organisation = String(data.get('organisation')).trim();
    const interest = String(data.get('interest')).trim();
    const message = String(data.get('message')).trim();

    const subject = `${interest} enquiry from ${name}${organisation ? ` — ${organisation}` : ''}`;
    enquiryText = [
      'Hello Precious,',
      '',
      message,
      '',
      `Service / opportunity: ${interest}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Organisation: ${organisation || 'Not specified'}`,
      '',
      'Prepared via your professional portfolio.'
    ].join('\n');

    const mailto = `mailto:iwuprecious317@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText)}`;
    draftLink.href = mailto;
    draftReady.hidden = false;
    showToast('Your email enquiry has been prepared.');
    draftReady.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  });

  $('#copy-enquiry')?.addEventListener('click', async () => {
    try {
      await copyText(enquiryText);
      showToast('Enquiry copied. You can paste it into any email app.');
    } catch {
      showToast('Copy unavailable. Please use “Open email app” instead.');
    }
  });

  /* ---------- ATS-friendly résumé print / PDF workflow ---------- */
  $$('[data-print-resume]').forEach(button => {
    button.addEventListener('click', () => {
      closeMenu();
      document.body.classList.add('resume-print');
      const removePrintState = () => document.body.classList.remove('resume-print');
      window.addEventListener('afterprint', removePrintState, { once: true });
      showToast('Tip: choose “Save as PDF” in the print dialog to download your résumé.');
      setTimeout(() => window.print(), 120);
    });
  });

  /* ---------- Small finishing details ---------- */
  const currentYear = $('#current-year');
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
})();
