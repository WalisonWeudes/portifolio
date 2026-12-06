/* ==========================================================================
   SOTAM — Fiquei o Tempo que Precisei
   Interactive Site Script · GSAP 3.12 + ScrollTrigger + Flip + Lenis
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Dados editáveis (Faixas do EP, Turnê e Galeria)
     ------------------------------------------------------------------------ */

  // Edite este array para atualizar a agenda da turnê.
  // Se estiver vazio ([]), a seção exibirá "Novas datas em breve".
  const TOUR_DATES = [
    {
      date: '12 DEZ',
      city: 'São Paulo',
      state: 'SP',
      venue: 'Casa de show a confirmar',
      photo: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=600&q=75'
    },
    {
      date: '19 DEZ',
      city: 'Rio de Janeiro',
      state: 'RJ',
      venue: 'Casa de show a confirmar',
      photo: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=75'
    },
    {
      date: '09 JAN',
      city: 'Belo Horizonte',
      state: 'MG',
      venue: 'Casa de show a confirmar',
      photo: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=600&q=75'
    },
    {
      date: '16 JAN',
      city: 'Curitiba',
      state: 'PR',
      venue: 'Casa de show a confirmar',
      photo: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=75'
    }
  ];

  const GALLERY_PHOTOS = [
    {
      src: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1400&q=75',
      alt: 'Show sob iluminação amarela intensa com público de braços erguidos',
      caption: 'Palco dourado · Turnê Bloco dos Apaixonados'
    },
    {
      src: 'https://images.unsplash.com/photo-1494274782939-268883e8903f?auto=format&fit=crop&w=1400&q=75',
      alt: 'Pessoa carregando mala em trânsito simbolizando mudança e recomeço',
      caption: 'Partida e bagagem · Universo Fiquei o Tempo que Precisei'
    },
    {
      src: 'https://images.unsplash.com/photo-1515622472995-1a06094d2224?auto=format&fit=crop&w=1400&q=75',
      alt: 'Mala aberta ao lado de câmera fotográfica em luz quente de fim de tarde',
      caption: 'Bastidores analógicos · Clipe em plano-sequência'
    },
    {
      src: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=75',
      alt: 'Plateia lotada iluminada pelo palco cantando em coro',
      caption: 'Bloco dos Apaixonados · Plateia em coro'
    },
    {
      src: 'https://images.unsplash.com/photo-1531651008558-ed1740375b39?auto=format&fit=crop&w=1400&q=75',
      alt: 'Close de microfone condensador em estúdio de gravação em preto e branco',
      caption: 'Sessão de estúdio · KZN Records'
    },
    {
      src: 'https://images.unsplash.com/photo-1716126221482-1ab3a301ca29?auto=format&fit=crop&w=1400&q=75',
      alt: 'Horizonte urbano de São Paulo banhado por pôr do sol alaranjado',
      caption: 'São Paulo · Céu Laranja'
    }
  ];

  /* ------------------------------------------------------------------------
     Estado compartilhado e detecção de recursos
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  const hasFlip = typeof window.Flip !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  const canAnimate = hasGSAP && !prefersReducedMotion;
  let lenisInstance = null;

  if (hasGSAP) {
    if (hasScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    if (hasFlip) window.gsap.registerPlugin(window.Flip);
  }

  /* ------------------------------------------------------------------------
     Utilitários
     ------------------------------------------------------------------------ */

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);
  }

  function createFocusTrap(container, onEscape) {
    function handleKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (onEscape) onEscape();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = getFocusableElements(container);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    container.addEventListener('keydown', handleKeydown);
    return function release() {
      container.removeEventListener('keydown', handleKeydown);
    };
  }

  function setScrollLock(locked) {
    document.body.classList.toggle('is-locked', locked);
    if (lenisInstance) {
      if (locked) lenisInstance.stop();
      else lenisInstance.start();
    }
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.start();
      lenisInstance.scrollTo(target, { offset: -64, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  /* ------------------------------------------------------------------------
     1. LENIS + SCROLLTRIGGER
     ------------------------------------------------------------------------ */
  function initLenis() {
    if (!hasLenis || prefersReducedMotion) return;

    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    window.lenis = lenisInstance; // usado pela trajetória para pular entre capítulos

    lenisInstance.on('scroll', (e) => {
      if (hasScrollTrigger) {
        window.ScrollTrigger.update();
      }
    });

    if (hasGSAP) {
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // Interceptar links âncora para rolagem suave pelo Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        scrollToTarget(href);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. PRELOADER + ENTRADA DO HERO
     ------------------------------------------------------------------------ */
  function playHeroIntro() {
    if (!canAnimate) return;
    const gsap = window.gsap;

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__kicker', { y: 20, opacity: 0, duration: 0.65 })
      .from('.hero__char', { yPercent: 115, duration: 1.05, stagger: 0.07 }, '-=0.45')
      .from('.hero__media', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath,opacity' }, '-=0.85')
      .from('.hero__flor', { scale: 0.4, opacity: 0, rotate: -40, stagger: 0.09, duration: 1, ease: 'back.out(1.6)' }, '-=0.8')
      .from('.hero__quote', { opacity: 0, clipPath: 'inset(0 100% 0 0)', duration: 1.1, ease: 'power2.inOut', clearProps: 'clipPath' }, '-=0.7')
      .from('.hero__lead, .hero__ctas, .hero__meta > div', { y: 22, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out' }, '-=0.6');

    // Rede de segurança: se a aba ficar sem requestAnimationFrame (aba em segundo plano,
    // economia de energia), o hero nunca fica invisível — completa a entrada na marra.
    window.setTimeout(() => {
      if (tl.progress() < 1) tl.progress(1);
    }, 4500);
  }

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const counterEl = document.getElementById('preloader-counter');
    if (!preloader) return;

    if (!canAnimate) {
      preloader.classList.add('is-done');
      preloader.setAttribute('aria-hidden', 'true');
      return;
    }

    // a abertura completa toca em toda visita e recarga

    const gsap = window.gsap;
    const state = { val: 0 };
    setScrollLock(true);

    const tl = gsap.timeline({
      onComplete: () => {
        preloader.classList.add('is-done');
        preloader.setAttribute('aria-hidden', 'true');
        if (logo) gsap.set(logo, { opacity: 1 });
        setScrollLock(false);
        if (hasScrollTrigger) window.ScrollTrigger.refresh();
      }
    });

    const traco = preloader.querySelector('.preloader__traco');
    const assinatura = preloader.querySelector('.preloader__assinatura');
    const logo = document.querySelector('.site-logo');
    if (logo) gsap.set(logo, { opacity: 0 });
    if (assinatura) gsap.set(assinatura, { transformOrigin: '0 0' });

    // onde a assinatura precisa chegar para coincidir com o logo "Sotam" da barra
    let destino = null;
    function destinoLogo() {
      if (destino) return destino;
      const vb = assinatura.viewBox.baseVal;
      const sr = assinatura.getBoundingClientRect();
      const lr = logo ? logo.getBoundingClientRect() : { left: 24, top: 20, width: 110, height: 42 };
      const k = sr.width / vb.width;                 // px por unidade do svg
      const glW = (vb.width - 40) * k;               // contorno sem o respiro de 20 de cada lado
      const glH = (vb.height - 40) * k;
      const s = (lr.width * 0.92) / glW;
      const gx = sr.left + 20 * k;
      const gy = sr.top + 20 * k;
      destino = {
        s,
        x: lr.left + (lr.width - glW * s) / 2 - (sr.left + (gx - sr.left) * s),
        y: lr.top + lr.height * 0.56 - glH * s / 2 - (sr.top + (gy - sr.top) * s)
      };
      return destino;
    }
    const comp = traco && traco.getTotalLength ? Math.ceil(traco.getTotalLength()) : 0;
    if (traco) gsap.set(traco, { strokeDasharray: comp, strokeDashoffset: comp });

    tl.from('.preloader__sol', { scale: 0.6, opacity: 0, rotate: -60, duration: 1.4, ease: 'expo.out' })
      .from('.preloader__kicker', { y: 14, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.15)
      // "Sotam" escrito à mão: o traço percorre o contorno e depois a tinta preenche
      .to(traco, { strokeDashoffset: 0, duration: 1.7, ease: 'power1.inOut' }, 0.25)
      .to(traco, { fillOpacity: 1, strokeWidth: 0.6, duration: 0.55, ease: 'power2.out' }, '-=0.35')
      .from('.preloader__frase', { y: 12, opacity: 0, letterSpacing: '0.6em', duration: 0.8, ease: 'power3.out' }, '-=0.45')
      .to(state, {
        val: 100,
        duration: 2.4,
        ease: 'power1.inOut',
        onUpdate: () => {
          if (counterEl) counterEl.textContent = String(Math.round(state.val));
        }
      }, 0.1)
      .to('.preloader__barra', { scaleX: 1, duration: 2.4, ease: 'power1.inOut' }, 0.1)
      // saída fluida: o fundo se dissolve revelando o hero e a assinatura voa até virar o logo da barra
      .addLabel('sai', '+=0.35')
      .to(['.preloader__kicker', '.preloader__frase', '.preloader__rodape'], { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in', stagger: 0.05 }, 'sai')
      .to('.preloader__sol', { scale: 1.9, rotate: '+=40', opacity: 0, duration: 1.4, ease: 'power2.inOut' }, 'sai')
      .to('.preloader__fundo', { opacity: 0, duration: 1.2, ease: 'power2.inOut', onStart: () => playHeroIntro() }, 'sai+=0.2')
      .to('.preloader__grao', { opacity: 0, duration: 1.2, ease: 'power1.inOut' }, 'sai+=0.35')
      .to(assinatura, {
        x: () => destinoLogo().x,
        y: () => destinoLogo().y,
        scale: () => destinoLogo().s,
        duration: 1.25,
        ease: 'expo.inOut'
      }, 'sai+=0.15')
      .to(traco, { fill: '#2A1A0E', stroke: '#2A1A0E', strokeWidth: 0, duration: 0.9, ease: 'power2.inOut' }, 'sai+=0.45')
      .set(logo, { opacity: 1 })
      .to(assinatura, { opacity: 0, duration: 0.25 });

    // clique, toque ou tecla pulam direto para a saída
    const pular = () => {
      if (tl.progress() < 1 && tl.time() < tl.labels.sai) tl.seek('sai');
      window.removeEventListener('pointerdown', pular);
      window.removeEventListener('keydown', pular);
    };
    window.addEventListener('pointerdown', pular);
    window.addEventListener('keydown', pular);

    // Mesma rede de segurança do hero: nunca prender o visitante atrás do preloader.
    window.setTimeout(() => {
      if (tl.progress() < 1) tl.progress(1);
    }, 6500);
  }

  /* ------------------------------------------------------------------------
     3. NAV FIXA + MENU MOBILE
     ------------------------------------------------------------------------ */
  function initNav() {
    const header = document.getElementById('site-header');
    const hero = document.getElementById('hero');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-menu-close');
    const navLinks = document.querySelectorAll('[data-nav-link]');

    let lastScrollY = window.scrollY;

    function updateHeader() {
      const currentY = window.scrollY;
      const heroBottom = hero ? hero.offsetHeight - 100 : 420;
      const isPastHero = currentY > Math.max(120, heroBottom);

      if (header) {
        header.classList.toggle('is-scrolled', isPastHero);

        if (currentY > 140 && currentY > lastScrollY + 6) {
          header.classList.add('is-hidden');
        } else if (currentY < lastScrollY - 4 || currentY <= 80) {
          header.classList.remove('is-hidden');
        }
      }
      lastScrollY = currentY;
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // Indicador da seção ativa
    const sectionIds = ['lancamento', 'sobre', 'trajetoria', 'discografia', 'turne', 'contato'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              navLinks.forEach((link) => {
                const match = link.getAttribute('data-nav-link') === activeId;
                link.classList.toggle('is-active', match);
                if (match) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
              });
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    // Menu Mobile Fullscreen
    if (!menuToggle || !mobileMenu) return;

    let releaseTrap = null;
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__footer a');

    function openMenu() {
      mobileMenu.hidden = false;
      mobileMenu.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      setScrollLock(true);

      requestAnimationFrame(() => {
        mobileMenu.classList.add('is-open');
        if (canAnimate) {
          window.gsap.fromTo(
            mobileLinks,
            { y: 36, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.055, duration: 0.55, ease: 'power3.out' }
          );
        }
        if (mobileClose) mobileClose.focus();
      });

      releaseTrap = createFocusTrap(mobileMenu, closeMenu);
    }

    function closeMenu() {
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      setScrollLock(false);

      if (releaseTrap) {
        releaseTrap();
        releaseTrap = null;
      }

      window.setTimeout(() => {
        if (!mobileMenu.classList.contains('is-open')) {
          mobileMenu.hidden = true;
        }
      }, prefersReducedMotion ? 0 : 320);

      menuToggle.focus();
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeMenu();
      else openMenu();
    });

    if (mobileClose) {
      mobileClose.addEventListener('click', closeMenu);
    }

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. HERO (PARALLAX MOUSE/SCROLL)
     ------------------------------------------------------------------------ */
  function initHero() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    // Parallax no mouse + scroll para malas/etiquetas/foto
    if (canAnimate) {
      const gsap = window.gsap;

      if (isFinePointer) {
        const mouseEls = Array.from(hero.querySelectorAll('[data-parallax-mouse]'));
        const quickHandlers = mouseEls.map((el) => ({
          strength: Number(el.getAttribute('data-parallax-mouse')) || 16,
          xTo: gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' })
        }));

        hero.addEventListener('mousemove', (event) => {
          const rect = hero.getBoundingClientRect();
          const relX = (event.clientX - rect.left) / rect.width - 0.5;
          const relY = (event.clientY - rect.top) / rect.height - 0.5;

          quickHandlers.forEach((item) => {
            item.xTo(relX * item.strength * 2);
            item.yTo(relY * item.strength * 2);
          });
        });

        hero.addEventListener('mouseleave', () => {
          quickHandlers.forEach((item) => {
            item.xTo(0);
            item.yTo(0);
          });
        });
      }

      if (hasScrollTrigger) {
        hero.querySelectorAll('[data-parallax-scroll]').forEach((el) => {
          const distance = Number(el.getAttribute('data-parallax-scroll')) || -50;
          gsap.to(el, {
            yPercent: distance * 0.45,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: true
            }
          });
        });
      }

    }
  }

  /* ------------------------------------------------------------------------
     6. SOBRE (REVELAÇÃO LINHA A LINHA NO SCROLL)
     ------------------------------------------------------------------------ */
  // polaroid do Sobre: clique (ou Enter/Espaço) vira a foto e mostra o recado no verso
  function initPolaroid() {
    const btn = document.getElementById('sobre-virar');
    if (!btn) return;
    const verso = btn.querySelector('.sobre__verso');
    const frente = btn.querySelector('.sobre__frente');
    const aviso = document.getElementById('sobre-verso-aviso');
    btn.addEventListener('click', () => {
      const virada = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', virada ? 'true' : 'false');
      btn.setAttribute('aria-label', virada ? 'Desvirar a foto' : 'Virar a foto para ler o verso');
      verso.setAttribute('aria-hidden', virada ? 'false' : 'true');
      frente.setAttribute('aria-hidden', virada ? 'true' : 'false');
      if (aviso) aviso.textContent = virada ? 'Verso da foto: ' + btn.querySelector('.sobre__verso-texto').textContent + ' De um fã.' : 'Frente da foto.';
    });
  }

  function initAboutReveal() {
    if (!canAnimate || !hasScrollTrigger) return;
    const lines = document.querySelectorAll('#sobre-bio .sobre__line');
    if (!lines.length) return;

    // colagem: polaroid "cai" na mesa, rabiscos são desenhados, girassóis brotam
    const colagem = document.querySelector('.sobre__colagem');
    if (colagem) {
      const tracos = colagem.querySelectorAll('.sobre__rabisco path, .sobre__xx path, .sobre__sublinha path');
      tracos.forEach((p) => {
        const L = p.getTotalLength();
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L;
      });
      window.gsap.timeline({ scrollTrigger: { trigger: colagem, start: 'top 75%', once: true } })
        .from('.sobre__polaroid', { y: -80, rotate: -16, opacity: 0, duration: 0.9, ease: 'back.out(1.4)' })
        .from('.sobre__sol', { scale: 0, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.8)', clearProps: 'scale,opacity' }, '-=0.5')
        .from('.sobre__rotulo, .sobre__estrela', { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(2)' }, '-=0.6')
        .to(tracos, { strokeDashoffset: 0, duration: 1.3, stagger: 0.15, ease: 'power2.inOut' }, '-=0.5')
        .from('.sobre__nome', { yPercent: 40, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.2);
    }

    window.gsap.fromTo(
      lines,
      { y: 32, opacity: 0.16 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#sobre-bio',
          start: 'top 80%',
          once: true
        }
      }
    );
  }

  /* ------------------------------------------------------------------------
     7. EM NÚMEROS (4 CONTADORES ANIMADOS)
     ------------------------------------------------------------------------ */
  function initCounters() {
    if (!canAnimate || !hasScrollTrigger) return;
    const counters = document.querySelectorAll('#stats-grid .counter');
    if (!counters.length) return;

    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-target')) || 0;
      const decimals = Number(el.getAttribute('data-decimals')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';

      window.ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => {
          const obj = { value: 0 };
          window.gsap.to(obj, {
            value: target,
            duration: 1.5,
            ease: 'power3.out',
            onUpdate: () => {
              const formatted = decimals > 0
                ? obj.value.toFixed(decimals).replace('.', ',')
                : String(Math.round(obj.value));
              el.textContent = formatted + suffix;
            }
          });
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. TRAJETÓRIA (PIN HORIZONTAL NO DESKTOP + BALANÇO DAS ETIQUETAS)
     ------------------------------------------------------------------------ */
  function initTimeline() {
    if (!canAnimate || !hasScrollTrigger) return;
    const pinEl = document.getElementById('trajetoria-pin');
    const rail = document.getElementById('trajetoria-rail');
    const progressBar = document.getElementById('trajetoria-progress');
    if (!pinEl || !rail) return;

    const tags = rail.querySelectorAll('.luggage-tag');
    const mm = window.gsap.matchMedia();

    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () => {
        const diff = rail.scrollWidth - window.innerWidth;
        return Math.max(0, diff);
      };

      let settleTimer = null;

      const tween = window.gsap.to(rail, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => '+=' + (getScrollAmount() + 260),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBar) {
              progressBar.style.transform = 'scaleX(' + self.progress.toFixed(4) + ')';
            }

            const rawVel = self.getVelocity() / 420;
            const swing = Math.max(-7, Math.min(7, rawVel));

            window.gsap.to(tags, {
              rotation: swing,
              duration: 0.25,
              ease: 'power2.out',
              overwrite: 'auto'
            });

            if (settleTimer) window.clearTimeout(settleTimer);
            settleTimer = window.setTimeout(() => {
              window.gsap.to(tags, {
                rotation: 0,
                duration: 0.75,
                ease: 'power3.out',
                overwrite: 'auto'
              });
            }, 110);
          }
        }
      });

      return () => {
        if (settleTimer) window.clearTimeout(settleTimer);
        tween.kill();
        window.gsap.set(rail, { clearProps: 'transform' });
        window.gsap.set(tags, { clearProps: 'transform' });
        if (progressBar) progressBar.style.transform = 'scaleX(0)';
      };
    });
  }

  /* ------------------------------------------------------------------------
     9. DISCOGRAFIA (FILTROS NO VARAL COM ANIMAÇÃO SUAVE)
     ------------------------------------------------------------------------ */
  function initDiscography() {
    const secaoDisco = document.getElementById('discografia');
    const chips = Array.from(document.querySelectorAll('.filter-chip'));
    const cards = Array.from(document.querySelectorAll('#disco-grid .disco-card'));
    if (!chips.length || !cards.length) return;

    let filtroSeq = 0;

    function finalizarLayout(animarBalanco) {
      if (window.sotamVaral && typeof window.sotamVaral.atualizar === 'function') {
        window.sotamVaral.atualizar(animarBalanco);
      }
      if (lenisInstance && typeof lenisInstance.resize === 'function') {
        lenisInstance.resize();
      }
      if (hasScrollTrigger) window.ScrollTrigger.refresh();
    }

    function applyFilter(filter) {
      const seq = ++filtroSeq;
      const gsap = canAnimate ? window.gsap : null;
      if (gsap) {
        gsap.killTweensOf(cards);
        if (secaoDisco) gsap.killTweensOf(secaoDisco, 'height');
      }

      if (window.__sotamFiltroVentania) window.__sotamFiltroVentania(true);

      // Se o usuário já tinha rolado um pouco para baixo na Discografia antes de filtrar,
      // reajusta suavemente a rolagem para manter o cabeçalho e o varal filtrado enquadrados
      if (secaoDisco) {
        const topoAtual = secaoDisco.getBoundingClientRect().top;
        if (topoAtual < 24 && topoAtual > -secaoDisco.offsetHeight) {
          if (lenisInstance) {
            lenisInstance.scrollTo(secaoDisco, { offset: -56, duration: 0.55 });
          } else {
            window.scrollTo({
              top: Math.max(0, window.scrollY + topoAtual - 56),
              behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
          }
        }
      }

      const alturaAntes = secaoDisco ? secaoDisco.offsetHeight : 0;

      const saindo = [];
      const entrando = [];

      cards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'todos' || category === filter;
        const estavaOculto = card.classList.contains('is-hidden');
        if (!show && !estavaOculto) saindo.push(card);
        if (show && estavaOculto) entrando.push(card);
      });

      const concluirFiltro = () => {
        if (seq !== filtroSeq) return;
        if (secaoDisco) secaoDisco.style.height = '';
        if (lenisInstance && typeof lenisInstance.resize === 'function') {
          lenisInstance.resize();
        }
        if (window.__sotamFiltroVentania) window.__sotamFiltroVentania(false);
        if (hasScrollTrigger) window.ScrollTrigger.refresh();
      };

      const aplicarTroca = () => {
        if (seq !== filtroSeq) return;
        const useFlip = canAnimate && hasFlip;
        const visiveisAntes = cards.filter((c) => !c.classList.contains('is-hidden'));
        const state = useFlip ? window.Flip.getState(visiveisAntes) : null;

        if (secaoDisco) secaoDisco.style.height = '';

        cards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const show = filter === 'todos' || category === filter;
          card.classList.toggle('is-hidden', !show);
          if (gsap) gsap.set(card, { clearProps: 'opacity,y,scale' });
        });

        finalizarLayout(true);

        const alturaDepois = secaoDisco ? secaoDisco.offsetHeight : 0;
        const animarAltura = gsap && secaoDisco && Math.abs(alturaDepois - alturaAntes) > 8;

        if (animarAltura) {
          gsap.fromTo(
            secaoDisco,
            { height: alturaAntes },
            {
              height: alturaDepois,
              duration: 0.48,
              ease: 'power3.out',
              onUpdate: () => {
                if (lenisInstance && typeof lenisInstance.resize === 'function') {
                  lenisInstance.resize();
                }
              },
              onComplete: concluirFiltro
            }
          );
        }

        if (useFlip && state) {
          window.Flip.from(state, {
            duration: 0.48,
            ease: 'power3.out',
            stagger: 0.03,
            simple: true,
            onComplete: () => {
              if (!animarAltura) concluirFiltro();
            }
          });
        } else if (!animarAltura) {
          concluirFiltro();
        }

        if (gsap && entrando.length) {
          gsap.fromTo(
            entrando,
            { opacity: 0, y: -26, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.42,
              stagger: 0.045,
              ease: 'power3.out',
              clearProps: 'opacity,y,scale'
            }
          );
        }
      };

      if (gsap && saindo.length) {
        gsap.to(saindo, {
          opacity: 0,
          y: -18,
          scale: 0.92,
          duration: 0.22,
          stagger: 0.02,
          ease: 'power2.in',
          onComplete: aplicarTroca
        });
      } else {
        aplicarTroca();
      }
    }

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.getAttribute('data-filter') || 'todos';
        chips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        applyFilter(filter);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. TURNÊ "BLOCO DOS APAIXONADOS" (CARTAZ: DATAS EMPILHADAS NAS LATERAIS)
     ------------------------------------------------------------------------ */
  function initTour() {
    const listEl = document.getElementById('tour-list');
    if (!listEl) return;

    listEl.innerHTML = '';

    if (!TOUR_DATES.length) {
      listEl.classList.add('tour-list--empty');
      listEl.innerHTML = '<li class="tour-empty">Novas datas em breve</li>';
      return;
    }

    listEl.classList.remove('tour-list--empty');

    const half = Math.ceil(TOUR_DATES.length / 2);
    const fragment = document.createDocumentFragment();

    TOUR_DATES.forEach((show, idx) => {
      const parts = String(show.date || '').trim().split(/\s+/);
      const day = parts[0] || '';
      const month = parts.slice(1).join(' ');
      const isLeft = idx < half;
      const rowNum = isLeft ? idx + 1 : idx - half + 1;

      const item = document.createElement('li');
      item.className = 'tour-item ' + (isLeft ? 'tour-item--esq' : 'tour-item--dir');
      item.style.setProperty('--tour-row', String(rowNum));
      item.setAttribute('data-tour-index', String(idx));
      item.setAttribute('data-reveal', '');

      const cityEl = document.createElement('h3');
      cityEl.className = 'tour-item__city';
      cityEl.textContent = show.city;

      const ufEl = document.createElement('span');
      ufEl.className = 'tour-item__uf';
      ufEl.textContent = show.state;

      const dayEl = document.createElement('span');
      dayEl.className = 'tour-item__day';
      dayEl.textContent = day;

      const monthEl = document.createElement('span');
      monthEl.className = 'tour-item__month';
      monthEl.textContent = month;

      item.appendChild(cityEl);
      item.appendChild(ufEl);
      item.appendChild(dayEl);
      item.appendChild(monthEl);
      fragment.appendChild(item);
    });

    listEl.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     11. CONTATO (VALIDAÇÃO INLINE ACESSÍVEL + ESTADO DE SUCESSO)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('booking-form');
    const successBox = document.getElementById('booking-success');
    const resetBtn = document.getElementById('booking-reset');
    if (!form || !successBox) return;

    const validators = {
      nome: (v) => (v.trim().length >= 2 ? '' : 'Informe seu nome ou o nome da produtora.'),
      email: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Digite um e-mail válido para retorno.',
      cidade: (v) => (v.trim().length >= 2 ? '' : 'Informe a cidade e o estado do evento.'),
      data: (v) => (v.trim() !== '' ? '' : 'Selecione uma data prevista.'),
      mensagem: (v) =>
        v.trim().length >= 10 ? '' : 'Escreva pelo menos 10 caracteres com detalhes da proposta.'
    };

    function validateField(input) {
      const name = input.name;
      const errorEl = document.getElementById('erro-' + name);
      const check = validators[name];
      if (!check || !errorEl) return true;

      const msg = check(input.value);
      errorEl.textContent = msg;
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        return false;
      }
      input.removeAttribute('aria-invalid');
      return true;
    }

    const inputs = Array.from(form.querySelectorAll('input, textarea'));
    inputs.forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let firstInvalid = null;

      inputs.forEach((input) => {
        const ok = validateField(input);
        if (!ok && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      form.hidden = true;
      successBox.hidden = false;

      if (canAnimate) {
        window.gsap.fromTo(
          successBox,
          { y: 24, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'power3.out' }
        );
      }

      const heading = successBox.querySelector('h3');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        inputs.forEach((input) => {
          input.removeAttribute('aria-invalid');
          const err = document.getElementById('erro-' + input.name);
          if (err) err.textContent = '';
        });
        const hintEl = document.getElementById('form-prefill-hint');
        if (hintEl) hintEl.textContent = '';

        successBox.hidden = true;
        form.hidden = false;
        const firstInput = form.querySelector('input');
        if (firstInput) firstInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     13. REVEAL PADRÃO ([data-reveal] + [data-reveal-group])
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    if (!canAnimate || !hasScrollTrigger) return;
    const gsap = window.gsap;

    const groups = document.querySelectorAll('[data-reveal-group]');
    groups.forEach((group) => {
      const targets = group.querySelectorAll('[data-reveal]');
      if (!targets.length) return;

      gsap.from(targets, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true
        }
      });
    });

    const singles = Array.from(document.querySelectorAll('[data-reveal]')).filter(
      (el) => !el.closest('[data-reveal-group]')
    );

    singles.forEach((el) => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     14. CURSOR CUSTOMIZADO + BOTÕES MAGNÉTICOS
     ------------------------------------------------------------------------ */
  function initCursorAndMagnetic() {
    if (!isFinePointer || prefersReducedMotion) return;

    const cursor = document.getElementById('custom-cursor');
    const cursorLabel = document.getElementById('cursor-label');

    if (cursor) {
      cursor.classList.add('is-enabled');

      const xTo = hasGSAP ? window.gsap.quickTo(cursor, 'left', { duration: 0.22, ease: 'power3.out' }) : null;
      const yTo = hasGSAP ? window.gsap.quickTo(cursor, 'top', { duration: 0.22, ease: 'power3.out' }) : null;

      window.addEventListener('mousemove', (event) => {
        cursor.classList.add('is-visible');
        if (xTo && yTo) {
          xTo(event.clientX);
          yTo(event.clientY);
        } else {
          cursor.style.left = event.clientX + 'px';
          cursor.style.top = event.clientY + 'px';
        }
      });

      document.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-visible');
      });

      document.addEventListener('mouseover', (event) => {
        const labelTarget = event.target.closest('[data-cursor]');
        const interactiveTarget = event.target.closest('a, button, input, textarea, [role="slider"]');

        if (labelTarget) {
          const text = labelTarget.getAttribute('data-cursor') || '';
          if (cursorLabel) cursorLabel.textContent = text;
          cursor.classList.add('has-label');
          cursor.classList.remove('is-hovering');
        } else if (interactiveTarget) {
          if (cursorLabel) cursorLabel.textContent = '';
          cursor.classList.remove('has-label');
          cursor.classList.add('is-hovering');
        } else {
          if (cursorLabel) cursorLabel.textContent = '';
          cursor.classList.remove('has-label', 'is-hovering');
        }
      });
    }

    // Efeito magnético leve nos botões [data-magnetic]
    const magnetics = document.querySelectorAll('[data-magnetic]');
    magnetics.forEach((btn) => {
      btn.addEventListener('mousemove', (event) => {
        const rect = btn.getBoundingClientRect();
        const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
        const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
        const clampedX = Math.max(-10, Math.min(10, offsetX));
        const clampedY = Math.max(-8, Math.min(8, offsetY));

        if (hasGSAP) {
          window.gsap.to(btn, { x: clampedX, y: clampedY, duration: 0.3, ease: 'power2.out' });
        } else {
          btn.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
        }
      });

      btn.addEventListener('mouseleave', () => {
        if (hasGSAP) {
          window.gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'power3.out' });
        } else {
          btn.style.transform = '';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Inicialização geral no DOMContentLoaded
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initLenis();
    initNav();
    initHero();
    initPolaroid();
    initAboutReveal();
    initCounters();
    initTimeline();
    initDiscography();
    initTour();
    initContactForm();
    initScrollReveals();
    initCursorAndMagnetic();
    initPreloader();
  });
})();
