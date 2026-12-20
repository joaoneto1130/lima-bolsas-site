/* ====================================================
   LIMA BOLSAS — Premium Interactions
   ====================================================  */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Scroll Reveal ─────────────────────────────────
  const animEls = document.querySelectorAll('[data-anim]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  animEls.forEach(el => observer.observe(el));

  // ─── Header scroll state ──────────────────────────
  const header = document.getElementById('site-header');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ─── Back to top ──────────────────────────────────
  const backTop = document.getElementById('back-top');

  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Mobile drawer ───────────────────────────────
  const menuChk = document.getElementById('menu-chk');
  const drawerLinks = document.querySelectorAll('.drawer-links a');
  const overlayEl = document.querySelector('.overlay');

  drawerLinks.forEach(a => {
    a.addEventListener('click', () => { menuChk.checked = false; });
  });
  if (overlayEl) {
    overlayEl.addEventListener('click', () => { menuChk.checked = false; });
  }

  // ─── Hero parallax (subtle) ──────────────────────
  const heroImg = document.getElementById('hero-img');
  const scrollHint = document.getElementById('scroll-hint');

  if (heroImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroImg.style.transform = `scale(1.02) translateY(${y * 0.12}px)`;
      }
    }, { passive: true });
  }

  // Hide scroll hint on scroll
  if (scrollHint) {
    window.addEventListener('scroll', () => {
      scrollHint.style.opacity = Math.max(0, 1 - window.scrollY / 200);
    }, { passive: true });
  }

  // ─── Product carousel ────────────────────────────
  const track = document.getElementById('products-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (track && prevBtn && nextBtn) {
    const scrollAmt = 296;
    prevBtn.addEventListener('click', () => track.scrollBy({ left: -scrollAmt, behavior: 'smooth' }));
    nextBtn.addEventListener('click', () => track.scrollBy({ left: scrollAmt, behavior: 'smooth' }));
  }

  // ─── Product card tilt ───────────────────────────
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(800px) rotateY(${x * 2.5}deg) rotateX(${-y * 2.5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ─── Size selector ──────────────────────────────
  const sizeSelector = document.getElementById('size-selector');
  if (sizeSelector) {
    sizeSelector.addEventListener('click', e => {
      const btn = e.target.closest('.size-btn');
      if (!btn || btn.classList.contains('disabled')) return;
      sizeSelector.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  }

  // ─── Color selector & Label ──────────────────────
  const colorSelector = document.getElementById('color-selector');
  const colorName = document.getElementById('color-name');
  if (colorSelector && colorName) {
    colorSelector.addEventListener('click', e => {
      const btn = e.target.closest('.color-btn');
      if (!btn) return;
      colorSelector.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      colorName.textContent = btn.dataset.name;
      
      if (btn.dataset.img) {
        const pdpPhoto = document.getElementById('pdp-photo');
        if (pdpPhoto) {
          pdpPhoto.style.opacity = '0.5';
          setTimeout(() => {
            pdpPhoto.src = btn.dataset.img;
            pdpPhoto.style.opacity = '1';
          }, 150);
        }
      }
    });
  }

  // ─── Quantity Selector ───────────────────────────
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const qtyValue = document.getElementById('qty-value');
  
  if (qtyMinus && qtyPlus && qtyValue) {
    let qty = 1;
    qtyMinus.addEventListener('click', () => {
      if (qty > 1) {
        qty--;
        qtyValue.textContent = qty;
      }
    });
    qtyPlus.addEventListener('click', () => {
      qty++;
      qtyValue.textContent = qty;
    });
  }

  // ─── Product Image Gallery ───────────────────────
  const pdpThumbs = document.getElementById('pdp-thumbs');
  const pdpPhoto = document.getElementById('pdp-photo');
  
  if (pdpThumbs && pdpPhoto) {
    pdpThumbs.addEventListener('click', e => {
      const btn = e.target.closest('.pdp-thumb');
      if (!btn) return;
      
      pdpThumbs.querySelectorAll('.pdp-thumb').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      pdpPhoto.style.opacity = '0.5';
      setTimeout(() => {
        pdpPhoto.src = btn.dataset.img;
        pdpPhoto.style.opacity = '1';
      }, 150);
    });
  }

  // ─── Smooth anchor scrolling ─────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const offset = header.offsetHeight + 20;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  });

  // ─── Button ripple effect ────────────────────────
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes btnRipple { to { transform:scale(4); opacity:0 } }
  `;
  document.head.appendChild(rippleStyle);

  document.querySelectorAll('.btn-primary, .btn-outline, .hero-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      Object.assign(ripple.style, {
        position: 'absolute',
        width: size + 'px',
        height: size + 'px',
        left: (e.clientX - rect.left - size / 2) + 'px',
        top: (e.clientY - rect.top - size / 2) + 'px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,.15)',
        transform: 'scale(0)',
        animation: 'btnRipple .6s ease-out',
        pointerEvents: 'none',
        zIndex: '5',
      });
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ─── Newsletter form ─────────────────────────────
  const nlForm = document.getElementById('newsletter-form');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = document.getElementById('newsletter-submit');
      const input = document.getElementById('newsletter-email');
      btn.textContent = '✓ Inscrito!';
      btn.style.background = '#4caf50';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Inscrever-se';
        btn.style.background = '';
      }, 3000);
    });
  }

  // ─── Lazy image fade-in ──────────────────────────
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity .8s ease';
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.addEventListener('load', () => { img.style.opacity = '1'; });
    }
  });

  // ─── FAB subtle bounce on scroll ─────────────────
  const fab = document.getElementById('fab-lis');
  let fabTimer;
  window.addEventListener('scroll', () => {
    if (fab) {
      fab.style.transform = 'scale(0.92)';
      clearTimeout(fabTimer);
      fabTimer = setTimeout(() => { fab.style.transform = ''; }, 120);
    }
  }, { passive: true });

  // ─── Theme toggle ────────────────────────────────
  const themeToggle = document.getElementById('theme-toggle');
  const iconSun = document.querySelector('.icon-sun');
  const iconMoon = document.querySelector('.icon-moon');
  
  if (themeToggle) {
    const savedTheme = localStorage.getItem('lima-theme');
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      if (iconSun && iconMoon) {
        iconSun.style.display = 'none';
        iconMoon.style.display = 'block';
      }
    }
    
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      
      if (iconSun && iconMoon) {
        if (isLight) {
          iconSun.style.display = 'none';
          iconMoon.style.display = 'block';
          localStorage.setItem('lima-theme', 'light');
        } else {
          iconSun.style.display = 'block';
          iconMoon.style.display = 'none';
          localStorage.setItem('lima-theme', 'dark');
        }
      }
    });
  }

});
