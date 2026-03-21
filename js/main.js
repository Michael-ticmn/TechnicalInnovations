/* main.js — Marketing page interactions */
'use strict';

  /* ─── Particle Canvas ─── */
  (function() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    const particleCount = 60;
    const connectionDistance = 150;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            this.x -= dx * 0.005;
            this.y -= dy * 0.005;
          }
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79, 163, 224, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(45, 125, 210, ${0.1 * (1 - dist / connectionDistance)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  })();

  /* ─── Animated Counters ─── */
  function animateCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
      if (counter.dataset.animated) return;
      const target = parseInt(counter.dataset.target);
      if (target === 0) { counter.textContent = '0'; counter.dataset.animated = true; return; }
      const duration = 1500;
      const start = performance.now();
      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      }
      counter.dataset.animated = true;
      requestAnimationFrame(tick);
    });
  }

  /* ─── Service tab switching ─── */
  function switchTab(e, panel) {
    document.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.service-panel').forEach(p => p.classList.remove('active'));
    e.target.classList.add('active');
    const panelEl = document.getElementById('panel-' + panel);
    panelEl.classList.add('active');
    // Re-trigger reveal for new panel cards
    panelEl.querySelectorAll('.reveal').forEach(el => {
      el.classList.remove('visible');
      setTimeout(() => el.classList.add('visible'), 50);
    });
  }

  /* ─── Form submit ─── */
  function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('.form-submit');
    btn.textContent = 'Sent! We\'ll be in touch shortly.';
    btn.style.background = '#2a9d5c';
    btn.style.boxShadow = '0 8px 25px rgba(42,157,92,0.3)';
    btn.disabled = true;
  }

  /* ─── FAQ toggle ─── */
  function toggleFaq(btn) {
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    // Open clicked (if wasn't active)
    if (!isActive) item.classList.add('active');
  }

  /* ─── Testimonial carousel ─── */
  let currentSlide = 0;
  const totalSlides = 2;
  function goToSlide(index) {
    currentSlide = index;
    const track = document.getElementById('testimonialsTrack');
    track.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.testimonial-dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  }
  // Auto-advance
  setInterval(() => {
    goToSlide((currentSlide + 1) % totalSlides);
  }, 6000);

  /* ─── Mobile nav drawer ─── */
  function toggleNav() {
    const drawer = document.getElementById('navDrawer');
    const toggle = document.getElementById('navToggle');
    const backdrop = document.getElementById('navBackdrop');
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      closeNav();
    } else {
      drawer.classList.add('open');
      toggle.classList.add('active');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }
  function closeNav() {
    document.getElementById('navDrawer').classList.remove('open');
    document.getElementById('navToggle').classList.remove('active');
    document.getElementById('navBackdrop').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ─── Nav scroll effect ─── */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 20
      ? '0 4px 32px rgba(0,0,0,0.4)'
      : 'none';
  });

  /* ─── Scroll progress bar ─── */
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('scrollProgress').style.width = progress + '%';
  });

  /* ─── Scroll reveal (IntersectionObserver) ─── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Trigger counter animation if counters are present
        if (entry.target.querySelectorAll('.counter').length > 0) {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .stat-card, .service-card, .plan-card, .blog-card').forEach(el => {
    revealObserver.observe(el);
  });

  /* ─── Parallax on hero glow elements ─── */
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const glow1 = document.querySelector('.hero-glow');
    const glow2 = document.querySelector('.hero-glow-2');
    if (glow1) glow1.style.transform = `translate(0, ${scrollY * 0.15}px) scale(${1 + scrollY * 0.0003})`;
    if (glow2) glow2.style.transform = `translate(0, ${scrollY * 0.1}px)`;
  });

  /* ─── Active nav link highlight ─── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--white)';
      }
    });
  });

  /* ─── Trigger counter animation on hero stat cards ─── */
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) animateCounters();
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.stat-card').forEach(el => statObserver.observe(el));
