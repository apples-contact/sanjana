(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const preloader = document.querySelector('.preloader');
  window.addEventListener('load', () => setTimeout(() => preloader.classList.add('is-hidden'), 450));
  setTimeout(() => preloader.classList.add('is-hidden'), 1800);

  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress');
  const topButton = document.querySelector('.to-top');
  const nav = document.querySelector('.main-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const anchors = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = anchors.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function onScroll() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (scrollable > 0 ? scrollY / scrollable * 100 : 0) + '%';
    header.classList.toggle('scrolled', scrollY > 30);
    topButton.classList.toggle('visible', scrollY > 600);
    let current = '';
    for (const section of sections) if (section.getBoundingClientRect().top < innerHeight * .38) current = section.id;
    anchors.forEach(a => a.classList.toggle('active', a.hash === '#' + current));
  }
  document.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  anchors.forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open');
  }));
  topButton.addEventListener('click', () => window.scrollTo({top:0,behavior:reduceMotion?'instant':'smooth'}));

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }
    }), {threshold:.12, rootMargin:'0px 0px -35px 0px'});
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('in-view'));

  // Gentle pointer parallax gives the portrait a sense of depth without affecting mobile scrolling.
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.hero-visual');
  if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', e => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - .5;
      const y = (e.clientY - rect.top) / rect.height - .5;
      portrait.style.transform = `translate(${x * 8}px, ${8 + y * 8}px)`;
      document.querySelectorAll('.hero-orbit').forEach((el,i) => el.style.transform = `translate(${x * (i+1) * 7}px, ${y * (i+1) * 6}px)`);
    });
    hero.addEventListener('pointerleave', () => { portrait.style.transform = ''; document.querySelectorAll('.hero-orbit').forEach(el => el.style.transform = ''); });
  }

  // Contact form opens a prepared WhatsApp message. This static site does not store or transmit form data.
  const form = document.querySelector('#enquiry-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      'Hello Sanjana Ma’am, I am interested in tuition classes at Sanjana Classes.',
      '', `Parent’s name: ${data.get('parent')}`, `Student’s name: ${data.get('student')}`,
      `Contact number: ${data.get('phone')}`, `Class: ${data.get('class')}`,
      `Subject: ${data.get('subject') || 'Not specified'}`, `Preferred mode: ${data.get('mode')}`,
      `Message: ${data.get('message') || 'Please share the details.'}`
    ];
    const url = 'https://wa.me/917292067531?text=' + encodeURIComponent(lines.join('\n'));
    document.querySelector('#form-note').textContent = 'Your message is ready in WhatsApp. Review it there and press send to contact Sanjana Classes.';
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox.querySelector('img');
  document.querySelectorAll('[data-lightbox]').forEach(button => button.addEventListener('click', () => {
    lightboxImg.src = button.dataset.lightbox;
    lightboxImg.alt = button.querySelector('img').alt;
    lightbox.showModal();
  }));
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('close', () => { lightboxImg.src = ''; });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
