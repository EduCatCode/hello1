(() => {
  const canvas = document.querySelector('.particle-canvas');
  const hero = document.querySelector('.hero');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.matchMedia('(max-width: 640px)').matches;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? '打開選單' : '關閉選單');
    nav.classList.toggle('open', !isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '打開選單');
  }));

  document.getElementById('year').textContent = new Date().getFullYear();

  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width = 0;
  let height = 0;
  let particles = [];
  const pointer = { x: -1000, y: -1000 };
  const colors = ['#d7793f', '#e3a266', '#a87e5c', '#f2c879'];

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = isMobile ? 18 : Math.min(58, Math.round(width / 21));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * (isMobile ? 1.8 : 2.4) + .6,
      speed: Math.random() * .22 + .08,
      drift: (Math.random() - .5) * .24,
      alpha: Math.random() * .42 + .18,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      if (!isMobile) {
        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 105 && distance > 0) {
          particle.x += (dx / distance) * .42;
          particle.y += (dy / distance) * .42;
        }
      }
      particle.y -= particle.speed;
      particle.x += particle.drift;
      if (particle.y < -8) { particle.y = height + 8; particle.x = Math.random() * width; }
      if (particle.x < -8) particle.x = width + 8;
      if (particle.x > width + 8) particle.x = -8;
      ctx.globalAlpha = particle.alpha;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    window.requestAnimationFrame(draw);
  }

  if (!isMobile) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; });
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();
  draw();
})();
