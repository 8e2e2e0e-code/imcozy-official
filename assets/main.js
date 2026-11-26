/* ═══════════════════════════════════════════════════════════════
   IMCOZY — interactions
   header · menu · reveal · accordion · parallax · starfield
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── header state + progress ─────────────────────── */
  var head = document.getElementById('siteHead');
  var bar = document.getElementById('progressBar');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (head) head.classList.toggle('is-stuck', y > 24);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── mobile menu ─────────────────────────────────── */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');

  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('is-locked', open);
  }
  if (burger) burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  if (menu) menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  /* ── scroll reveal ───────────────────────────────── */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ── active nav ──────────────────────────────────── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = ['orbiters', 'universe', 'about', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var ioNav = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { ioNav.observe(s); });
  }

  /* ── FAQ accordion ───────────────────────────────── */
  var faq = document.getElementById('faq');
  if (faq) {
    var buttons = Array.prototype.slice.call(faq.querySelectorAll('.faq-q'));

    function close(item) {
      var btn = item.querySelector('.faq-q');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      panel.style.height = panel.scrollHeight + 'px'; // lock current height
      requestAnimationFrame(function () {
        panel.style.height = '0px';
      });
      var hide = function (e) {
        if (e.propertyName !== 'height') return;
        panel.setAttribute('hidden', '');
        panel.removeEventListener('transitionend', hide);
      };
      panel.addEventListener('transitionend', hide);
    }

    function open(item) {
      var btn = item.querySelector('.faq-q');
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      panel.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
      panel.style.height = panel.scrollHeight + 'px';
      var done = function () {
        panel.style.height = 'auto';
        panel.removeEventListener('transitionend', done);
      };
      panel.addEventListener('transitionend', done);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        buttons.forEach(function (other) {
          var oItem = other.closest('.faq-item');
          if (oItem !== item && other.getAttribute('aria-expanded') === 'true') close(oItem);
        });
        if (isOpen) close(item); else open(item);
      });
    });

    // initialise: first panel open, height auto
    buttons.forEach(function (btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      if (btn.getAttribute('aria-expanded') === 'true') {
        panel.classList.add('is-open');
        panel.removeAttribute('hidden');
        panel.style.height = 'auto';
      } else {
        panel.style.height = '0px';
      }
    });

    if (reduce) {
      faq.querySelectorAll('.faq-a').forEach(function (p) { p.style.height = 'auto'; });
    }
  }

  /* ── copy email ──────────────────────────────────── */
  var copyBtn = document.getElementById('copyMail');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var mail = copyBtn.getAttribute('data-mail');
      var done = function () {
        copyBtn.textContent = 'COPIED';
        copyBtn.classList.add('is-done');
        setTimeout(function () {
          copyBtn.textContent = 'COPY';
          copyBtn.classList.remove('is-done');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mail).then(done).catch(done);
      } else {
        var t = document.createElement('textarea');
        t.value = mail; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(t);
        done();
      }
    });
  }

  /* ── hero parallax (pointer) ─────────────────────── */
  var heroVisual = document.getElementById('heroVisual');
  var heroSection = document.getElementById('hero');
  var mainFrame = document.querySelector('.frame-main');
  var ghostFrame = document.querySelector('.frame-ghost');

  if (fine && !reduce && heroSection) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

    function loop() {
      cx += (tx - cx) * 0.075;
      cy += (ty - cy) * 0.075;
      if (mainFrame) mainFrame.style.transform = 'rotate(-1.1deg) translate3d(' + (cx * 16).toFixed(2) + 'px,' + (cy * 12).toFixed(2) + 'px,0)';
      if (ghostFrame) ghostFrame.style.transform = 'rotate(4.5deg) translate3d(' + (cx * -26).toFixed(2) + 'px,' + (cy * -18).toFixed(2) + 'px,0)';
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop);
      else raf = null;
    }

    heroSection.addEventListener('mousemove', function (e) {
      var w = window.innerWidth, h = window.innerHeight;
      tx = (e.clientX / w - 0.5) * 2;
      ty = (e.clientY / h - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    heroSection.addEventListener('mouseleave', function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ── story hover preview ─────────────────────────── */
  var preview = document.getElementById('cursorPreview');
  var stories = document.querySelectorAll('.story[data-preview]');
  if (preview && fine && !reduce && stories.length) {
    var img = preview.querySelector('img');
    var px = 0, py = 0, mx = 0, my = 0, active = false, raf2 = null;

    function follow() {
      px += (mx - px) * 0.12;
      py += (my - py) * 0.12;
      preview.style.left = px + 'px';
      preview.style.top = py + 'px';
      if (Math.abs(mx - px) > 0.4 || Math.abs(my - py) > 0.4) raf2 = requestAnimationFrame(follow);
      else raf2 = null;
    }

    stories.forEach(function (el) {
      el.addEventListener('mouseenter', function (e) {
        img.src = el.getAttribute('data-preview');
        preview.classList.add('is-on');
        active = true;
        mx = px = e.clientX; my = py = e.clientY;
        if (!raf2) raf2 = requestAnimationFrame(follow);
      });
      el.addEventListener('mousemove', function (e) {
        mx = e.clientX; my = e.clientY;
        if (active && !raf2) raf2 = requestAnimationFrame(follow);
      });
      el.addEventListener('mouseleave', function () {
        preview.classList.remove('is-on');
        active = false;
      });
    });
  }

  /* ── starfield ───────────────────────────────────── */
  var canvas = document.getElementById('stars');
  if (canvas && !reduce) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, stars = [], t = 0, running = true;

    function size() {
      var r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(150, Math.round((W * H) / 12000));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.25 + 0.25,
          a: Math.random() * 0.55 + 0.12,
          s: Math.random() * 0.012 + 0.003,
          p: Math.random() * Math.PI * 2,
          warm: Math.random() > 0.72
        });
      }
    }

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        st.p += st.s;
        var tw = st.a * (0.62 + 0.38 * Math.sin(st.p * 2.1));
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = st.warm ? 'rgba(231,205,170,' + tw + ')' : 'rgba(226,228,240,' + tw + ')';
        ctx.fill();
      }
      t++;
      if (t % 2 === 0) {
        for (var j = 0; j < stars.length; j++) {
          stars[j].y -= 0.045 + stars[j].r * 0.03;
          if (stars[j].y < -4) { stars[j].y = H + 4; stars[j].x = Math.random() * W; }
        }
      }
      requestAnimationFrame(draw);
    }

    size();
    draw();
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(size, 180);
    });
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      if (running) draw();
    });
  }

  /* ── smooth anchor offset for fixed header ───────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - (id === '#top' ? 0 : 68);
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
