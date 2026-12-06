/* ==========================================================================
   DECORAÇÃO SOTAM — Guirlandas de girassol, pétalas/sementes e Discografia no varal
   GSAP + ScrollTrigger (respeita prefers-reduced-motion)
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     CONFIGURAÇÃO ÚNICA DE ASSETS FINAIS
     Quando gerar as imagens em img/deco/:
     - Para pétalas/sementes: troque `src: null` pelo caminho no array DECO
       (ou altere USAR_IMAGENS_FINAIS para true para trocar todas de uma vez).
     - Para o pregador: defina PREGADOR_SRC = 'img/deco/pregador.webp'
       (também ativado automaticamente com USAR_IMAGENS_FINAIS = true).
     ------------------------------------------------------------------------ */
  const USAR_IMAGENS_FINAIS = false;
  const PREGADOR_SRC = USAR_IMAGENS_FINAIS ? 'img/deco/pregador.webp' : null;

  const DECO = [
    // #hero (fundo creme — 4 peças nos cantos livres; 2 no celular)
    { secao: '#hero', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-1.webp',  x: '3%',  y: '52%', tam: 42, rot: -28, gira: true,  mobile: true  },
    { secao: '#hero', tipo: 'semente', src: 'img/deco/semente-1.webp', imgFinal: 'img/deco/semente-1.webp', x: '36%', y: '62%', tam: 32, rot: 42,  gira: false, mobile: false },
    { secao: '#hero', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-2.webp',  x: '91%', y: '24%', tam: 36, rot: 54,  gira: false, mobile: true  },
    { secao: '#hero', tipo: 'semente', src: 'img/deco/semente-2.webp', imgFinal: 'img/deco/semente-2.webp', x: '88%', y: '32%', tam: 29, rot: -18, gira: false, mobile: false },

    // #lancamento (fundo creme — 6 peças fora das áreas de texto; 3 no celular)
    { secao: '#lancamento', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-3.webp',         x: '82%', y: '7%',  tam: 64, rot: -34, gira: true,  mobile: false },
    { secao: '#lancamento', tipo: 'semente', src: 'img/deco/semente-3.webp', imgFinal: 'img/deco/semente-3.webp',        x: '89%', y: '24%', tam: 38, rot: 25,  gira: false, mobile: false },
    { secao: '#lancamento', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-4.webp',         x: '2%',  y: '40%', tam: 48, rot: 62,  gira: false, mobile: false },
    { secao: '#lancamento', tipo: 'semente', src: 'img/deco/semente-4.webp', imgFinal: 'img/deco/semente-4.webp',        x: '95%', y: '56%', tam: 42, rot: -48, gira: false, mobile: false },
    { secao: '#lancamento', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-5.webp',         x: '5%',  y: '91%', tam: 34, rot: 112, gira: false, mobile: true  },
    { secao: '#lancamento', tipo: 'semente', src: 'img/deco/semente-6.webp', imgFinal: 'img/deco/semente-6.webp', x: '90%', y: '93%', tam: 46, rot: 14,  gira: false, mobile: false },

    // #discografia (fundo creme — 7 peças nas margens e base; 4 no celular)
    { secao: '#discografia', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-6.webp',  x: '2.5%', y: '14%', tam: 58, rot: -42, gira: true,  mobile: false },
    { secao: '#discografia', tipo: 'semente', src: 'img/deco/semente-5.webp', imgFinal: 'img/deco/semente-5.webp', x: '94%', y: '18%', tam: 34, rot: 35,  gira: false, mobile: false },
    { secao: '#discografia', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-7.webp',  x: '94%',  y: '50%', tam: 68, rot: 76,  gira: false, mobile: true  },
    { secao: '#discografia', tipo: 'semente', src: 'img/deco/semente-6.webp', imgFinal: 'img/deco/semente-6.webp', x: '3.5%', y: '55%', tam: 40, rot: -60, gira: false, mobile: false },
    { secao: '#discografia', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-8.webp',  x: '18%',  y: '91%', tam: 44, rot: 18,  gira: false, mobile: true  },
    { secao: '#discografia', tipo: 'semente', src: 'img/deco/semente-1.webp', imgFinal: 'img/deco/semente-1.webp', x: '52%', y: '94%', tam: 27, rot: 82,  gira: false, mobile: true  },
    { secao: '#discografia', tipo: 'petala',  src: null, imgFinal: 'img/deco/petala-2.webp',  x: '83%',  y: '90%', tam: 30, rot: -120,gira: false, mobile: false }
  ];

  /* ------------------------------------------------------------------------
     SVGs INLINE PROVISÓRIOS (pétala, semente, pregador)
     ------------------------------------------------------------------------ */
  function svgPetala(idx) {
    const gid = 'sotam-petala-g-' + idx;
    return (
      '<svg viewBox="0 0 60 120" fill="none" focusable="false" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + gid + '" x1="30" y1="4" x2="30" y2="116" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#F2B52E"/>' +
            '<stop offset="68%" stop-color="#E69A2C"/>' +
            '<stop offset="100%" stop-color="#D9822B"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<path d="M30 4 C44 22, 54 52, 48 82 C44 101, 36 112, 30 116 C24 112, 16 101, 12 82 C6 52, 16 22, 30 4 Z" fill="url(#' + gid + ')"/>' +
        '<path d="M30 14 C31 46, 30 78, 30 110" stroke="#B76419" stroke-opacity="0.48" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M23 30 C20 58, 22 84, 26 106" stroke="#C5701F" stroke-opacity="0.34" stroke-width="1" stroke-linecap="round"/>' +
        '<path d="M37 30 C40 58, 38 84, 34 106" stroke="#C5701F" stroke-opacity="0.34" stroke-width="1" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function svgSemente() {
    return (
      '<svg viewBox="0 0 36 72" fill="none" focusable="false" aria-hidden="true">' +
        '<path d="M18 3 C24 14, 33 34, 31 52 C29.5 63, 24.5 69, 18 69 C11.5 69, 6.5 63, 5 52 C3 34, 12 14, 18 3 Z" fill="#1E1A17"/>' +
        '<path d="M18 9 C18.5 28, 18.5 48, 18 65" stroke="#CFC7BC" stroke-opacity="0.72" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M12.5 20 C10 35, 10.5 50, 13.5 63" stroke="#B9B0A4" stroke-opacity="0.58" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M23.5 20 C26 35, 25.5 50, 22.5 63" stroke="#B9B0A4" stroke-opacity="0.58" stroke-width="1.3" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function svgPregador(idx) {
    const gid = 'sotam-mad-g-' + idx;
    return (
      '<svg viewBox="0 0 48 96" fill="none" focusable="false" aria-hidden="true">' +
        '<defs>' +
          '<linearGradient id="' + gid + '" x1="8" y1="0" x2="40" y2="96" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#E5C693"/>' +
            '<stop offset="55%" stop-color="#D4AE74"/>' +
            '<stop offset="100%" stop-color="#BA9055"/>' +
          '</linearGradient>' +
        '</defs>' +
        // Corpo de madeira clara com ponta levemente afunilada
        '<path d="M14 5 C14 2.5, 16 1, 18.5 1 H29.5 C32 1, 34 2.5, 34 5 L36.5 89 C36.5 92.5, 34 95, 30.5 95 H17.5 C14 95, 11.5 92.5, 11.5 89 Z" fill="url(#' + gid + ')" stroke="#8B6638" stroke-width="1.4"/>' +
        // Fenda central entre as duas pernas
        '<line x1="24" y1="2" x2="24" y2="94" stroke="#7A572E" stroke-width="1.3" stroke-opacity="0.65"/>' +
        // Veios sutis da madeira
        '<path d="M17 12 L16.5 84 M31 14 L31.5 82" stroke="#9F7744" stroke-opacity="0.32" stroke-width="1"/>' +
        // Mola metálica central
        '<rect x="9.5" y="40" width="29" height="9" rx="3" fill="#8C867E" stroke="#534E48" stroke-width="1.2"/>' +
        '<line x1="11" y1="43" x2="37" y2="43" stroke="#D8D2C9" stroke-width="1.2"/>' +
        '<circle cx="11.5" cy="44.5" r="2.2" fill="#6B655E"/>' +
        '<circle cx="36.5" cy="44.5" r="2.2" fill="#6B655E"/>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     1. GUIRLANDAS E RAMOS DE CANTO (parallax suave no scroll)
     ------------------------------------------------------------------------ */
  function initGuirlandas(canAnimate) {
    if (!canAnimate) return;
    const gsap = window.gsap;

    document.querySelectorAll('[data-guirlanda]').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'top top',
            scrub: true
          }
        }
      );
    });

    document.querySelectorAll('[data-ramo]').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });
  }

  /* ------------------------------------------------------------------------
     2. PÉTALAS E SEMENTES ESPALHADAS (seções claras)
     ------------------------------------------------------------------------ */
  function initPetalasESementes(canAnimate) {
    const camadas = new Map();

    DECO.forEach((item, idx) => {
      const secao = document.querySelector(item.secao);
      if (!secao) return;

      let camada = camadas.get(secao);
      if (!camada) {
        camada = document.createElement('div');
        camada.className = 'deco-camada';
        camada.setAttribute('aria-hidden', 'true');
        secao.insertBefore(camada, secao.firstChild);
        camadas.set(secao, camada);
      }

      const el = document.createElement('span');
      el.className =
        'deco-item deco-item--' +
        item.tipo +
        (item.mobile ? '' : ' deco-item--desktop');
      el.style.left = item.x;
      el.style.top = item.y;
      el.style.width = item.tam + 'px';
      el.style.transform = 'rotate(' + item.rot + 'deg)';

      const fonte = item.src || (USAR_IMAGENS_FINAIS ? item.imgFinal : null);
      if (fonte) {
        const img = document.createElement('img');
        img.src = fonte;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        el.appendChild(img);
      } else {
        el.innerHTML = item.tipo === 'semente' ? svgSemente() : svgPetala(idx);
      }

      camada.appendChild(el);

      if (canAnimate) {
        // Maiores se movem mais rápido no parallax; 2-3 pétalas fazem giro lento
        const deslocamento = Math.round(item.tam * 1.45);
        const giroExtra = item.gira ? (idx % 2 === 0 ? 48 : -48) : 0;

        window.gsap.fromTo(
          el,
          { y: -deslocamento * 0.45, rotation: item.rot },
          {
            y: deslocamento * 0.55,
            rotation: item.rot + giroExtra,
            ease: 'none',
            scrollTrigger: {
              trigger: secao,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. DISCOGRAFIA NO VARAL (catenária, pregadores, entrada e pêndulo)
     ------------------------------------------------------------------------ */
  function catenariaY(u, sag) {
    // Curva de catenária normalizada para u em [-1, 1]: 0 nas pontas, `sag` no centro
    const a = 1.25;
    const ca = Math.cosh(a);
    return sag * ((ca - Math.cosh(a * u)) / (ca - 1));
  }

  function gerarPathCatenaria(sag, yBase) {
    const passos = 24;
    const pontos = [];
    for (let i = 0; i <= passos; i++) {
      const t = i / passos;
      const u = t * 2 - 1;
      const x = (t * 1000).toFixed(1);
      const y = (yBase + catenariaY(u, sag)).toFixed(1);
      pontos.push((i === 0 ? 'M ' : 'L ') + x + ' ' + y);
    }
    return pontos.join(' ');
  }

  function gerarPathOnduladoMobile(amplitude, ondas, yBase) {
    const passos = 36;
    const pontos = [];
    for (let i = 0; i <= passos; i++) {
      const t = i / passos;
      const x = (t * 1000).toFixed(1);
      const y = (yBase + amplitude * 0.5 * (1 - Math.cos(t * Math.PI * 2 * ondas))).toFixed(1);
      pontos.push((i === 0 ? 'M ' : 'L ') + x + ' ' + y);
    }
    return pontos.join(' ');
  }

  function aplicarPathsFio(svgEl, dPrincipal, dSombra) {
    if (!svgEl) return;
    const sombra = svgEl.querySelector('.varal__fio-sombra');
    const base = svgEl.querySelector('.varal__fio-base');
    const trama = svgEl.querySelector('.varal__fio-trama');
    if (sombra) sombra.setAttribute('d', dSombra);
    if (base) base.setAttribute('d', dPrincipal);
    if (trama) trama.setAttribute('d', dPrincipal);
  }

  function lerTiltBase(item) {
    const raw = item.style.getPropertyValue('--tilt') || '0deg';
    const num = parseFloat(raw);
    return Number.isFinite(num) ? num : 0;
  }

  function initVaral(canAnimate, prefersReducedMotion) {
    const secao = document.getElementById('discografia');
    const palco = document.getElementById('varal-palco');
    const lista = document.getElementById('disco-grid');
    const fio1 = document.getElementById('varal-fio-1');
    const fio2 = document.getElementById('varal-fio-2');
    if (!secao || !palco || !lista) return;

    const itens = Array.from(lista.querySelectorAll('.varal__item'));

    // Preenche os pregadores (SVG inline ou img/deco/pregador.webp)
    itens.forEach((item, idx) => {
      const slot = item.querySelector('[data-pregador]');
      if (!slot) return;
      if (PREGADOR_SRC) {
        slot.innerHTML =
          '<img src="' +
          PREGADOR_SRC +
          '" alt="" width="240" height="520" loading="lazy" decoding="async">';
      } else {
        slot.innerHTML = svgPregador(idx);
      }
    });

    // Animação de pêndulo amortecido (~1.2s) com transform-origin no pregador
    function balancarPolaroid(item, intensidade) {
      if (!canAnimate || prefersReducedMotion) return;
      const polaroid = item.querySelector('.varal__polaroid');
      if (!polaroid) return;

      const gsap = window.gsap;
      const base = lerTiltBase(item);
      const amp = (intensidade || 1) * 5.8;
      const dir = base >= 0 ? 1 : -1;

      gsap.killTweensOf(polaroid, 'rotation');
      gsap
        .timeline({ overwrite: 'auto' })
        .to(polaroid, { rotation: base + dir * amp, duration: 0.18, ease: 'power2.out' })
        .to(polaroid, { rotation: base - dir * amp * 0.65, duration: 0.25, ease: 'sine.inOut' })
        .to(polaroid, { rotation: base + dir * amp * 0.38, duration: 0.25, ease: 'sine.inOut' })
        .to(polaroid, { rotation: base - dir * amp * 0.16, duration: 0.24, ease: 'sine.inOut' })
        .to(polaroid, { rotation: base, duration: 0.28, ease: 'sine.out' });
    }

    // Hover e foco disparam o balanço de pêndulo
    itens.forEach((item) => {
      item.addEventListener('mouseenter', () => balancarPolaroid(item, 1));
      item.addEventListener('focusin', () => balancarPolaroid(item, 0.85));
    });

    // Recalcula a curva catenária dos fios e o deslocamento vertical de cada foto
    function atualizarLayout(animarBalanco) {
      const visiveis = itens.filter((el) => !el.classList.contains('is-hidden'));
      const desktop = window.matchMedia('(min-width: 700px)').matches;

      if (!visiveis.length) {
        if (fio1) fio1.classList.add('is-hidden');
        if (fio2) fio2.classList.add('is-hidden');
        return;
      }

      if (fio1) fio1.classList.remove('is-hidden');

      if (!desktop) {
        // Celular (< 700px): um único varal com rolagem horizontal
        lista.classList.remove('is-linha-unica');
        if (fio2) fio2.classList.add('is-hidden');

        const amp = 14;
        const ondas = Math.max(1, visiveis.length / 2.2);
        aplicarPathsFio(
          fio1,
          gerarPathOnduladoMobile(amp, ondas, 12),
          gerarPathOnduladoMobile(amp, ondas, 14)
        );

        const baseY = lista.offsetTop + visiveis[0].offsetTop;
        if (fio1) fio1.style.top = Math.round(baseY - 24) + 'px';

        // No mobile, .varal__fio ocupa 100% de .varal__palco (left: 0)
        const fioW = palco.clientWidth || 1;
        visiveis.forEach((item) => {
          const cx = lista.offsetLeft + item.offsetLeft + item.offsetWidth / 2;
          const t = Math.max(0, Math.min(1, cx / fioW));
          const sag = amp * 0.5 * (1 - Math.cos(t * Math.PI * 2 * ondas));
          item.style.setProperty('--varal-y-mob', sag.toFixed(1) + 'px');
        });
        return;
      }

      // Desktop (>= 700px): 5 + 5 (ou linha única centralizada quando filtrado com < 5)
      const linhaUnica = visiveis.length < 5;
      lista.classList.toggle('is-linha-unica', linhaUnica);

      const temSegundaLinha = visiveis.length > 5;
      if (fio2) fio2.classList.toggle('is-hidden', !temSegundaLinha);

      const sagMax = visiveis.length <= 2 ? 26 : visiveis.length <= 3 ? 34 : 44;
      const dCatenaria = gerarPathCatenaria(sagMax, 12);
      const dSombra = gerarPathCatenaria(sagMax, 14.5);
      aplicarPathsFio(fio1, dCatenaria, dSombra);
      if (temSegundaLinha) aplicarPathsFio(fio2, dCatenaria, dSombra);

      const linha1 = visiveis.slice(0, 5);
      const linha2 = visiveis.slice(5);

      // No desktop, .varal__fio tem left: -2% e width: 104% de .varal__palco
      const palcoW = palco.clientWidth || 1;
      const fioLeft = -0.02 * palcoW;
      const fioW = 1.04 * palcoW;

      // Posiciona fio 1 e ajusta --varal-y da linha 1 (offset* é imune a transforms/Flip)
      const base1 = lista.offsetTop + linha1[0].offsetTop;
      if (fio1) fio1.style.top = Math.round(base1 - 24) + 'px';

      linha1.forEach((item) => {
        const cx = lista.offsetLeft + item.offsetLeft + item.offsetWidth / 2;
        const t = (cx - fioLeft) / fioW;
        const u = Math.max(-1, Math.min(1, t * 2 - 1));
        item.style.setProperty('--varal-y', catenariaY(u, sagMax).toFixed(1) + 'px');
      });

      // Posiciona fio 2 (após a linha 1 assentar) e ajusta --varal-y da linha 2
      if (temSegundaLinha && linha2.length) {
        const base2 = lista.offsetTop + linha2[0].offsetTop;
        if (fio2) fio2.style.top = Math.round(base2 - 24) + 'px';

        linha2.forEach((item) => {
          const cx = lista.offsetLeft + item.offsetLeft + item.offsetWidth / 2;
          const t = (cx - fioLeft) / fioW;
          const u = Math.max(-1, Math.min(1, t * 2 - 1));
          item.style.setProperty('--varal-y', catenariaY(u, sagMax).toFixed(1) + 'px');
        });
      }

      if (animarBalanco && canAnimate && !prefersReducedMotion) {
        visiveis.forEach((item, idx) => {
          window.setTimeout(() => balancarPolaroid(item, 0.72), idx * 45);
        });
      }
    }

    /* --- Galho de madeira na emenda e cordões verticais com as fotos --- */
    // Centro do tronco (0 = topo da imagem, 1 = base) em 41 pontos ao longo do galho
    const PERFIL_GALHO = [0.99, 0.759, 0.702, 0.639, 0.573, 0.522, 0.375, 0.363, 0.343, 0.361, 0.488, 0.476, 0.438, 0.535, 0.563, 0.538, 0.545, 0.562, 0.594, 0.573, 0.574, 0.597, 0.597, 0.604, 0.65, 0.691, 0.72, 0.729, 0.698, 0.668, 0.599, 0.545, 0.493, 0.425, 0.361, 0.342, 0.389, 0.369, 0.645, 0.647, 0.647];
    const galho = document.getElementById('varal-galho');
    const cordas = document.getElementById('varal-cordas');
    const DESCE = [0, 0.62, 0.18, 0.8, 0.34]; // desencontro das colunas (em fração da altura da foto)

    function centroGalho(fx) {
      const p = Math.max(0, Math.min(1, fx)) * 40;
      const i = Math.floor(p);
      const a = PERFIL_GALHO[i];
      const b = PERFIL_GALHO[Math.min(40, i + 1)];
      return a + (b - a) * (p - i);
    }

    function colunasVaral(qtd) {
      const w = window.innerWidth;
      const max = w < 700 ? 2 : 5;
      return Math.max(1, Math.min(max, qtd));
    }

    function layoutCordoes() {
      const visiveis = itens.filter((el) => !el.classList.contains('is-hidden'));
      const cols = colunasVaral(visiveis.length);
      lista.style.setProperty('--cols', cols);

      itens.forEach((el) => el.style.removeProperty('--desce'));
      const alturaFoto = visiveis[0] ? visiveis[0].querySelector('.varal__polaroid').offsetHeight : 300;
      visiveis.forEach((el, i) => {
        const c = i % cols;
        const desce = cols > 1 ? DESCE[c % DESCE.length] * alturaFoto * 0.55 : 0;
        el.style.setProperty('--desce', desce.toFixed(1) + 'px');
      });

      if (!cordas || !galho) return;
      const rs = secao.getBoundingClientRect();
      const rg = galho.getBoundingClientRect();
      const colunas = [];
      visiveis.forEach((el, i) => {
        const c = i % cols;
        const pol = el.querySelector('.varal__polaroid');
        const r = el.getBoundingClientRect();
        const x = r.left + r.width / 2 - rs.left;
        const fundo = r.top - rs.top + pol.offsetTop + pol.offsetHeight;
        if (!colunas[c]) colunas[c] = { x, fundo };
        else colunas[c].fundo = Math.max(colunas[c].fundo, fundo);
      });

      cordas.innerHTML = colunas
        .map((col, c) => {
          const fx = (col.x + rs.left - rg.left) / (rg.width || 1);
          const topo = rg.top - rs.top + centroGalho(fx) * rg.height;
          const fim = col.fundo + 34 + (c % 2) * 18;
          return (
            '<span class="varal-cordao" style="left:' + col.x.toFixed(1) + 'px;top:' + topo.toFixed(1) +
            'px;height:' + Math.max(40, fim - topo).toFixed(1) + 'px"><span class="varal-cordao__ponta"></span></span>'
          );
        })
        .join('');
    }

    let atualizarFasesBrisa = null;

    atualizarLayout = function (animarBalanco) {
      layoutCordoes();
      if (atualizarFasesBrisa) atualizarFasesBrisa();
      if (window.__sotamRecalcularVentania) window.__sotamRecalcularVentania();
      if (animarBalanco && canAnimate && !prefersReducedMotion) {
        itens
          .filter((el) => !el.classList.contains('is-hidden'))
          .forEach((item, idx) => window.setTimeout(() => balancarPolaroid(item, 0.72), idx * 45));
      }
    };
    const imgGalho = galho && galho.querySelector('img');
    if (imgGalho && !imgGalho.complete) imgGalho.addEventListener('load', () => layoutCordoes(), { once: true });
    document.querySelectorAll('#disco-grid img').forEach((im) => {
      if (!im.complete) im.addEventListener('load', () => layoutCordoes(), { once: true });
    });


    /* --- Puxar a foto: estica no pregador, solta, cai e volta para o varal --- */
    if (canAnimate && !prefersReducedMotion) {
      const gsap = window.gsap;
      const LIMIAR_ARRASTO = 6;
      const LIMIAR_SOLTAR = 95;

      itens.forEach((item) => {
        const pol = item.querySelector('.varal__polaroid');
        if (!pol) return;

        let ini = null; // { x, y, t, id, tipo }
        let arrastando = false;
        let solta = null; // { clone, x0, y0, rot }
        let segurou = false;
        let timerSegura = null;
        let ultimo = { x: 0, y: 0, t: 0 };
        let vel = { x: 0, y: 0 };
        let bloquearClique = false;

        item.addEventListener(
          'click',
          (e) => {
            if (bloquearClique) {
              e.preventDefault();
              e.stopPropagation();
              bloquearClique = false;
            }
          },
          true
        );

        // No toque: só pega a foto depois de segurar um instante (deixa a rolagem livre)
        item.addEventListener(
          'touchmove',
          (e) => {
            if (segurou && e.cancelable) e.preventDefault();
          },
          { passive: false }
        );

        pol.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 || item.classList.contains('is-solta')) return;
          ini = { x: e.clientX, y: e.clientY, id: e.pointerId, tipo: e.pointerType };
          ultimo = { x: e.clientX, y: e.clientY, t: performance.now() };
          vel = { x: 0, y: 0 };
          arrastando = false;
          segurou = e.pointerType === 'mouse' || e.pointerType === 'pen';
          if (!segurou) {
            timerSegura = window.setTimeout(() => {
              segurou = true;
              item.classList.add('is-segurando');
              if (navigator.vibrate) navigator.vibrate(12);
            }, 260);
          }
        });

        let ultimoEvento = null;
        function mover(e) {
          if (!ini || e.pointerId !== ini.id || e === ultimoEvento) return;
          ultimoEvento = e;
          const dx = e.clientX - ini.x;
          const dy = e.clientY - ini.y;
          const agora = performance.now();
          const dt = Math.max(8, agora - ultimo.t);
          vel = {
            x: vel.x * 0.6 + ((e.clientX - ultimo.x) / dt) * 16 * 0.4,
            y: vel.y * 0.6 + ((e.clientY - ultimo.y) / dt) * 16 * 0.4
          };
          ultimo = { x: e.clientX, y: e.clientY, t: agora };

          if (!segurou) {
            if (Math.hypot(dx, dy) > 10) cancelarSegura();
            return;
          }

          if (!arrastando) {
            if (Math.hypot(dx, dy) < LIMIAR_ARRASTO) return;
            arrastando = true;
            bloquearClique = true;
            item.classList.add('is-puxando');
            try {
              pol.setPointerCapture(ini.id);
            } catch (err) {
              /* sem captura, segue pelo window */
            }
            gsap.killTweensOf(pol);
          }

          const base = lerTiltBase(item);
          if (!solta) {
            // Ainda presa no pregador: gira em volta dele e estica um pouco
            const dist = Math.hypot(dx, dy);
            gsap.set(pol, {
              x: dx * 0.22,
              y: Math.max(-6, dy * 0.3),
              rotation: base + Math.max(-28, Math.min(28, dx * 0.16))
            });
            if (dist > LIMIAR_SOLTAR) soltar(dx, dy);
          } else {
            const alvoRot = solta.rot + Math.max(-26, Math.min(26, vel.x * 1.6));
            solta.rotAtual += (alvoRot - solta.rotAtual) * 0.25;
            gsap.set(solta.clone, { x: dx, y: dy, rotation: solta.rotAtual });
          }
        }

        function soltar(dx, dy) {
          const r = item.getBoundingClientRect();
          const rotAtual = Number(gsap.getProperty(pol, 'rotation')) || 0;
          const esquerda = r.left + pol.offsetLeft;
          const topo = r.top + pol.offsetTop;

          const camada = document.createElement('div');
          camada.className = 'varal varal-voo';
          camada.setAttribute('aria-hidden', 'true');
          const clone = pol.cloneNode(true);
          clone.querySelectorAll('[data-pregador], button, [tabindex]').forEach((el) => {
            if (el.hasAttribute('data-pregador')) el.remove();
            else el.setAttribute('tabindex', '-1');
          });
          clone.removeAttribute('style');
          clone.style.cssText =
            'position:absolute;left:' + esquerda + 'px;top:' + topo + 'px;width:' + pol.offsetWidth + 'px;';
          camada.appendChild(clone);
          document.body.appendChild(camada);

          // O pregador fica no varal; a foto some de lá
          item.classList.add('is-solta');
          gsap.set(pol, { x: 0, y: 0, rotation: lerTiltBase(item) });
          const preg = item.querySelector('[data-pregador] > *');
          if (preg) {
            gsap.fromTo(preg, { rotation: dx > 0 ? 16 : -16 }, { rotation: 0, duration: 0.9, ease: 'elastic.out(1, 0.3)' });
          }

          gsap.set(clone, { x: dx * 0.22, y: dy * 0.3, rotation: rotAtual, transformOrigin: '50% 12%' });
          // "estalo" ao sair do pregador
          gsap.to(clone, { x: dx, y: dy, duration: 0.12, ease: 'power2.out' });
          solta = { clone, camada, rot: rotAtual, rotAtual };
        }

        function cancelarSegura() {
          if (timerSegura) window.clearTimeout(timerSegura);
          timerSegura = null;
          segurou = false;
          item.classList.remove('is-segurando');
        }

        function soltarPonteiro(e) {
          if (!ini || (e && e.pointerId !== ini.id)) return;
          cancelarSegura();
          item.classList.remove('is-puxando');
          ini = null;

          if (solta) {
            cair(solta);
            solta = null;
          } else if (arrastando) {
            gsap.to(pol, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)' });
            balancarPolaroid(item, 0.9);
          }
          arrastando = false;
          window.setTimeout(() => {
            bloquearClique = false;
          }, 60);
        }

        function cair(s) {
          const r = s.clone.getBoundingClientRect();
          const queda = window.innerHeight - r.top + r.height + 80;
          const giro = (vel.x >= 0 ? 1 : -1) * (70 + Math.random() * 110);
          gsap
            .timeline({
              onComplete: () => {
                s.camada.remove();
                voltar();
              }
            })
            .to(s.clone, {
              x: '+=' + (vel.x * 14 + (Math.random() - 0.5) * 60).toFixed(1),
              duration: 1.05,
              ease: 'power1.out'
            })
            .to(s.clone, { y: '+=' + queda.toFixed(1), duration: 1.05, ease: 'power2.in' }, 0)
            .to(s.clone, { rotation: '+=' + giro.toFixed(1), duration: 1.05, ease: 'power1.in' }, 0)
            .to(s.clone, { opacity: 0, duration: 0.3 }, 0.78);
        }

        function voltar() {
          const base = lerTiltBase(item);
          window.setTimeout(() => {
            item.dataset.varalAnimando = '1';
            item.classList.remove('is-solta');
            const liberar = () => {
              delete item.dataset.varalAnimando;
            };
            gsap
              .timeline({ onComplete: liberar, onInterrupt: liberar })
              .fromTo(
                pol,
                { y: -70, opacity: 0, rotation: base - 14 },
                { y: 0, opacity: 1, rotation: base + 8, duration: 0.5, ease: 'power3.out' }
              )
              .to(pol, { rotation: base - 4.5, duration: 0.28, ease: 'sine.inOut' })
              .to(pol, { rotation: base + 2, duration: 0.25, ease: 'sine.inOut' })
              .to(pol, { rotation: base, duration: 0.24, ease: 'sine.out', clearProps: 'y,opacity' });
          }, 650);
        }

        pol.addEventListener('pointermove', mover);
        window.addEventListener('pointermove', (e) => {
          if (arrastando) mover(e);
        });
        window.addEventListener('pointerup', soltarPonteiro);
        window.addEventListener('pointercancel', (e) => {
          if (solta) soltarPonteiro(e);
          else if (ini && e.pointerId === ini.id) {
            cancelarSegura();
            ini = null;
            if (arrastando) {
              arrastando = false;
              item.classList.remove('is-puxando');
              gsap.to(pol, { x: 0, y: 0, rotation: lerTiltBase(item), duration: 0.4 });
            }
          }
        });
        pol.addEventListener('dragstart', (e) => e.preventDefault());
      });
    }

    // Expõe API leve para script.js (initDiscography) chamar ao filtrar
    window.sotamVaral = {
      atualizar: atualizarLayout,
      balancar: balancarPolaroid
    };

    // Entrada da seção: as fotos caem e balançam em sequência até parar
    if (canAnimate && !prefersReducedMotion) {
      const gsap = window.gsap;
      const polaroids = itens.map((item) => item.querySelector('.varal__polaroid')).filter(Boolean);

      window.ScrollTrigger.create({
        trigger: secao,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          const visiveis = itens.filter((el) => !el.classList.contains('is-hidden'));
          visiveis.forEach((item, idx) => {
            const pol = item.querySelector('.varal__polaroid');
            if (!pol) return;
            const base = lerTiltBase(item);
            const dir = idx % 2 === 0 ? -1 : 1;

            item.dataset.varalAnimando = '1';
            const liberar = () => {
              delete item.dataset.varalAnimando;
            };

            gsap
              .timeline({ delay: idx * 0.07, onComplete: liberar, onInterrupt: liberar })
              .fromTo(
                pol,
                { y: -44, opacity: 0, rotation: base + dir * 13 },
                { y: 0, opacity: 1, rotation: base - dir * 7.5, duration: 0.46, ease: 'power3.out' }
              )
              .to(pol, { rotation: base + dir * 4.4, duration: 0.28, ease: 'sine.inOut' })
              .to(pol, { rotation: base - dir * 2.1, duration: 0.25, ease: 'sine.inOut' })
              .to(pol, { rotation: base + dir * 0.8, duration: 0.22, ease: 'sine.inOut' })
              .to(pol, { rotation: base, duration: 0.22, ease: 'sine.out', clearProps: 'y,opacity' });
          });
        }
      });

      // Mantém visíveis caso o usuário já carregue a página abaixo da seção
      gsap.set(polaroids, { opacity: 1 });
    }

    /* --- Brisa leve nas polaroids ao rolar (mola amortecida, onda da esquerda para a direita) --- */
    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const varalEl = document.getElementById('varal') || secao;
      const scrollHoriz = varalEl.querySelector('.varal__scroll');

      const MAX_ALVO = 3.4;       // graus de alvo (pico ~3.6–3.9° com leve overshoot da mola)
      const MAX_ANGULO = 4.0;     // limite absoluto em graus
      const ESCALA_VEL = 1350;    // px/s para ~76% da amplitude máxima
      const LIMIAR_REPOUSO = 0.015;
      const HIST_MAX = 128;       // buffer circular (~1s a 120Hz, ~2s a 60Hz)

      const histT = new Float64Array(HIST_MAX);
      const histV = new Float32Array(HIST_MAX);
      let histLen = 0;
      let histPos = 0;

      const estados = itens.map((item, idx) => ({
        item,
        pol: item.querySelector('.varal__polaroid'),
        ang: 0,
        vel: 0,
        atraso: (idx % 5) * 0.055,
        k: 22 + ((idx * 7) % 5) * 1.6,        // rigidez da mola
        c: 4.1 + ((idx * 3) % 4) * 0.22,      // amortecimento suave
        peso: 0.9 + ((idx * 11) % 5) * 0.055, // variação orgânica entre fotos
        fase: idx * 1.15,
        ultimoEscrito: 0
      }));

      atualizarFasesBrisa = function () {
        const visiveis = estados.filter(
          (st) => st.pol && !st.item.classList.contains('is-hidden')
        );
        if (!visiveis.length) return;

        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;

        const coords = visiveis.map((st) => {
          const cx = st.item.offsetLeft + st.item.offsetWidth * 0.5;
          const cy = st.item.offsetTop;
          if (cx < minX) minX = cx;
          if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy;
          if (cy > maxY) maxY = cy;
          return { st, cx, cy };
        });

        const spanX = Math.max(1, maxX - minX);
        const spanY = Math.max(1, maxY - minY);
        const temMultiX = maxX - minX > 20;
        const temMultiY = maxY - minY > 20;

        coords.forEach(({ st, cx, cy }) => {
          const fx = temMultiX ? (cx - minX) / spanX : 0;
          const fy = temMultiY ? (cy - minY) / spanY : 0;
          // Onda da esquerda para a direita (até ~0.22s) com leve defasagem entre linhas
          st.atraso = Math.min(0.32, fx * 0.22 + fy * 0.08);
        });
      };

      function registrarVento(t, v) {
        histT[histPos] = t;
        histV[histPos] = v;
        histPos = (histPos + 1) % HIST_MAX;
        if (histLen < HIST_MAX) histLen++;
      }

      function amostrarVento(tAlvo) {
        if (histLen === 0) return 0;
        const maisRecente = (histPos - 1 + HIST_MAX) % HIST_MAX;
        if (tAlvo >= histT[maisRecente]) return histV[maisRecente];

        const maisAntigo = (histPos - histLen + HIST_MAX) % HIST_MAX;
        if (tAlvo <= histT[maisAntigo]) return 0;

        let atual = maisRecente;
        for (let step = 1; step < histLen; step++) {
          const ant = (atual - 1 + HIST_MAX) % HIST_MAX;
          if (histT[ant] <= tAlvo) {
            const dt = histT[atual] - histT[ant];
            if (dt <= 0) return histV[atual];
            const f = (tAlvo - histT[ant]) / dt;
            return histV[ant] + (histV[atual] - histV[ant]) * f;
          }
          atual = ant;
        }
        return 0;
      }

      function aplicarAngulo(st, valor) {
        const arred = Math.abs(valor) < 0.005 ? 0 : Math.round(valor * 100) / 100;
        if (arred === st.ultimoEscrito) return;
        st.ultimoEscrito = arred;
        st.pol.style.setProperty('--brisa', arred === 0 ? '0deg' : arred + 'deg');
      }

      function zerarBrisa() {
        histLen = 0;
        histPos = 0;
        ventoSuave = 0;
        estados.forEach((st) => {
          st.ang = 0;
          st.vel = 0;
          if (st.pol) aplicarAngulo(st, 0);
        });
      }

      let visivel = false;
      let rafId = 0;
      let ultimoScrollY = window.scrollY;
      let ultimoScrollX = scrollHoriz ? scrollHoriz.scrollLeft : 0;
      let ultimoTempo = 0;
      let ventoSuave = 0;
      let tempoParado = 0;

      function pararLoop() {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }

      function passo(agoraMs) {
        rafId = 0;
        if (!visivel || document.hidden) return;

        const agora = agoraMs * 0.001;
        const dt = ultimoTempo > 0 ? Math.min(0.05, Math.max(0.004, agora - ultimoTempo)) : 0.016;
        ultimoTempo = agora;

        const curY = window.scrollY;
        const curX = scrollHoriz ? scrollHoriz.scrollLeft : 0;
        const dy = curY - ultimoScrollY;
        const dx = curX - ultimoScrollX;
        ultimoScrollY = curY;
        ultimoScrollX = curX;

        const mov = Math.abs(dy) + Math.abs(dx);
        // Velocidade combinada: rolagem vertical da página + horizontal do varal no celular
        const velScroll = (dy + dx * 1.15) / dt;
        const ventoInstantaneo = MAX_ALVO * Math.tanh(velScroll / ESCALA_VEL);

        const fatorSuave = 1 - Math.exp(-dt * 12);
        ventoSuave += (ventoInstantaneo - ventoSuave) * fatorSuave;
        if (Math.abs(ventoSuave) < 0.002 && mov === 0) ventoSuave = 0;

        if (histLen === 0) registrarVento(agora - dt, 0);
        registrarVento(agora, ventoSuave);

        if (mov > 0.1 || Math.abs(ventoSuave) > 0.01) tempoParado = 0;
        else tempoParado += dt;

        const subPassos = dt > 0.022 ? 2 : 1;
        const subDt = dt / subPassos;

        let ativo = mov > 0.1 || Math.abs(ventoSuave) > 0.01 || tempoParado < 0.4;

        estados.forEach((st) => {
          if (!st.pol) return;
          const cl = st.item.classList;
          const ocupado =
            secao.classList.contains('is-ventania') ||
            cl.contains('is-hidden') ||
            cl.contains('is-puxando') ||
            cl.contains('is-segurando') ||
            cl.contains('is-solta') ||
            st.item.dataset.varalAnimando === '1';

          if (ocupado) {
            st.ang = 0;
            st.vel = 0;
            aplicarAngulo(st, 0);
            return;
          }

          const baseVento = amostrarVento(agora - st.atraso);
          const rajada =
            Math.abs(baseVento) > 0.02
              ? 1 + 0.14 * Math.sin(agora * 3.2 + st.fase)
              : 1;
          const alvo = baseVento * st.peso * rajada;

          for (let s = 0; s < subPassos; s++) {
            const acc = st.k * (alvo - st.ang) - st.c * st.vel;
            st.vel += acc * subDt;
            st.ang += st.vel * subDt;
          }

          if (st.ang > MAX_ANGULO) {
            st.ang = MAX_ANGULO;
            if (st.vel > 0) st.vel *= 0.4;
          } else if (st.ang < -MAX_ANGULO) {
            st.ang = -MAX_ANGULO;
            if (st.vel < 0) st.vel *= 0.4;
          }

          if (
            Math.abs(alvo) < 0.005 &&
            Math.abs(st.ang) < LIMIAR_REPOUSO &&
            Math.abs(st.vel) < LIMIAR_REPOUSO
          ) {
            st.ang = 0;
            st.vel = 0;
            aplicarAngulo(st, 0);
          } else {
            ativo = true;
            aplicarAngulo(st, st.ang);
          }
        });

        if (ativo) {
          rafId = window.requestAnimationFrame(passo);
        } else {
          histLen = 0;
          histPos = 0;
        }
      }

      function despertar() {
        if (!visivel || document.hidden || rafId) return;
        ultimoTempo = performance.now() * 0.001 - 0.016;
        tempoParado = 0;
        rafId = window.requestAnimationFrame(passo);
      }

      window.addEventListener('scroll', despertar, { passive: true });
      if (scrollHoriz) {
        scrollHoriz.addEventListener('scroll', despertar, { passive: true });
      }
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          pararLoop();
        } else if (visivel) {
          ultimoScrollY = window.scrollY;
          ultimoScrollX = scrollHoriz ? scrollHoriz.scrollLeft : 0;
          ultimoTempo = 0;
        }
      });

      const obsBrisa = new IntersectionObserver(
        (entries) => {
          const ent = entries[entries.length - 1];
          if (!ent) return;
          if (ent.isIntersecting) {
            if (!visivel) {
              visivel = true;
              ultimoScrollY = window.scrollY;
              ultimoScrollX = scrollHoriz ? scrollHoriz.scrollLeft : 0;
              ultimoTempo = 0;
              atualizarFasesBrisa();
              despertar();
            }
          } else if (visivel) {
            visivel = false;
            pararLoop();
            zerarBrisa();
          }
        },
        { rootMargin: '80px 0px', threshold: 0 }
      );
      obsBrisa.observe(varalEl);
    }

    atualizarLayout(false);

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => atualizarLayout(false), 120);
    });

    window.addEventListener('load', () => {
      atualizarLayout(false);
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, { once: true });
  }

  /* ------------------------------------------------------------------------
     4. VENTANIA DO VARAL → TURNÊ → BOOKING + VIRADA 3D DE SHOWS
     ------------------------------------------------------------------------ */
  function initVentaniaVaralTurne(canAnimate, prefersReducedMotion) {
    const mainEl = document.getElementById('conteudo') || document.body;
    const secaoDisco = document.getElementById('discografia');
    const secaoTurne = document.getElementById('turne');
    const secaoContato = document.getElementById('contato');
    const lista = document.getElementById('disco-grid');
    const palco = document.getElementById('ventania-palco');
    const ancoraTurne = document.getElementById('turne-carnaval-ancora');
    const slotContato = document.getElementById('contato-polaroid-slot');
    const introContato = secaoContato && secaoContato.querySelector('.contato__intro');
    const titleContato = document.getElementById('contato-title');
    const bilheteContato = secaoContato && secaoContato.querySelector('.contato__bilhete');
    const carnavalWrap = document.getElementById('turne-polaroid-carnaval');
    // Enquanto a polaroid está invisível (opacity 0), fica fora do Tab e dos leitores de tela
    if (carnavalWrap) {
      const sincronizaInert = () => {
        const oculta = parseFloat(getComputedStyle(carnavalWrap).opacity) < 0.05;
        if (oculta) carnavalWrap.setAttribute('inert', '');
        else carnavalWrap.removeAttribute('inert');
      };
      sincronizaInert();
      new MutationObserver(sincronizaInert).observe(carnavalWrap, { attributes: true, attributeFilter: ['style', 'class'] });
    }
    const carnavalFlutua = carnavalWrap && carnavalWrap.querySelector('.turne-carnaval__flutua');
    const flipper = document.getElementById('turne-carnaval-flipper');
    const btnAudio = document.getElementById('turne-carnaval-btn');
    const btnAudioVerso = document.getElementById('turne-carnaval-btn-verso');
    const statusAudio = document.getElementById('turne-carnaval-status');
    const statusAudioVerso = document.getElementById('turne-carnaval-status-verso');
    if (!secaoDisco || !secaoTurne || !lista || !carnavalWrap) return;

    const ehCelular = () => window.matchMedia('(max-width: 700px)').matches;
    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

    // --- Dados das faces (capa do Carnaval + 6 fotos de shows com fallback automático) ---
    const CAPA_CARNAVAL = {
      src: 'img/capas/ate-o-proximo-carnaval-3.webp',
      fallback: 'img/capas/ate-o-proximo-carnaval-3.webp',
      alt: 'Capa de Até o Próximo Carnaval, Vol. 3 — boneco LEGO segurando uma margarida',
      titulo: 'Até o Próximo Carnaval, Vol. 3 · 2026',
      meta: 'Álbum · 2026'
    };

    const FALLBACKS_SHOW = [
      'img/sotam-cartaz.webp',
      'img/sotam-sobre.webp',
      'img/capas/ate-o-proximo-carnaval-3.webp',
      'img/capas/nos-tornamos-estranhos.webp'
    ];

    const SHOWS = [
      {
        src: 'img/shows/show-1.webp',
        fallback: FALLBACKS_SHOW[0],
        titulo: 'Audio Club · SP',
        meta: 'Ao vivo · São Paulo',
        alt: 'Sotam ao vivo no Audio Club em São Paulo'
      },
      {
        src: 'img/shows/show-2.webp',
        fallback: FALLBACKS_SHOW[1],
        titulo: 'Circo Voador · RJ',
        meta: 'Ao vivo · Rio de Janeiro',
        alt: 'Sotam ao vivo no Circo Voador no Rio de Janeiro'
      },
      {
        src: 'img/shows/show-3.webp',
        fallback: FALLBACKS_SHOW[2],
        titulo: 'Festival de Verão · BA',
        meta: 'Ao vivo · Salvador',
        alt: 'Sotam ao vivo no Festival de Verão na Bahia'
      },
      {
        src: 'img/shows/show-4.webp',
        fallback: FALLBACKS_SHOW[3],
        titulo: 'Opinião · POA',
        meta: 'Ao vivo · Porto Alegre',
        alt: 'Sotam ao vivo no Opinião em Porto Alegre'
      },
      {
        src: 'img/shows/show-5.webp',
        fallback: FALLBACKS_SHOW[0],
        titulo: 'Arena · BH',
        meta: 'Ao vivo · Belo Horizonte',
        alt: 'Sotam ao vivo na Arena em Belo Horizonte'
      },
      {
        src: 'img/shows/show-6.webp',
        fallback: FALLBACKS_SHOW[1],
        titulo: 'Ópera de Arame · PR',
        meta: 'Ao vivo · Curitiba',
        alt: 'Sotam ao vivo na Ópera de Arame em Curitiba'
      }
    ];

    const faceA = {
      el: carnavalWrap.querySelector('.turne-carnaval__face--frente'),
      img: document.getElementById('turne-carnaval-img-a'),
      titulo: document.getElementById('turne-carnaval-titulo-a'),
      meta: document.getElementById('turne-carnaval-meta-a'),
      btn: btnAudio
    };

    const faceB = {
      el: carnavalWrap.querySelector('.turne-carnaval__face--verso'),
      img: document.getElementById('turne-carnaval-img-b'),
      titulo: document.getElementById('turne-carnaval-titulo-b'),
      meta: document.getElementById('turne-carnaval-meta-b'),
      btn: btnAudioVerso
    };

    const urlsComErro = new Set();

    function onImgShowError(e) {
      const img = e.currentTarget;
      const orig = img.dataset.origSrc;
      if (orig) urlsComErro.add(orig);
      if (img.dataset.fallbackUsado === '1') return;
      img.dataset.fallbackUsado = '1';
      if (img.dataset.fallback) {
        img.src = img.dataset.fallback;
      }
    }

    if (faceA.img) faceA.img.addEventListener('error', onImgShowError);
    if (faceB.img) faceB.img.addEventListener('error', onImgShowError);

    function aplicarSlide(face, slide) {
      if (!face || !slide) return;
      if (face.img) {
        const usarFallback = urlsComErro.has(slide.src);
        const alvoSrc = usarFallback ? slide.fallback : slide.src;
        face.img.dataset.origSrc = slide.src;
        face.img.dataset.fallback = slide.fallback;
        face.img.dataset.fallbackUsado = usarFallback ? '1' : '0';
        if (face.img.getAttribute('src') !== alvoSrc) {
          face.img.src = alvoSrc;
        }
        face.img.alt = slide.alt || '';
      }
      if (face.titulo) face.titulo.textContent = slide.titulo;
      if (face.meta) face.meta.textContent = slide.meta;
    }

    function atualizarA11yFaces(mostraB) {
      if (faceA.el) faceA.el.setAttribute('aria-hidden', mostraB ? 'true' : 'false');
      if (faceB.el) faceB.el.setAttribute('aria-hidden', mostraB ? 'false' : 'true');
      if (faceA.btn) faceA.btn.tabIndex = mostraB ? -1 : 0;
      if (faceB.btn) faceB.btn.tabIndex = mostraB ? 0 : -1;
    }

    // Face A começa com a capa do Carnaval; Face B já fica preparada com o 1º show
    aplicarSlide(faceA, CAPA_CARNAVAL);
    aplicarSlide(faceB, SHOWS[0]);
    atualizarA11yFaces(false);

    // --- Prévia de 30s de "Bloco dos Apaixonados" (funciona em qualquer posição e nas duas faces) ---
    const botoesAudio = [btnAudio, btnAudioVerso].filter(Boolean);
    const statusAudios = [statusAudio, statusAudioVerso].filter(Boolean);
    if (botoesAudio.length) {
      const FAIXA_BLOCO_ID = 3840458681;
      const audio = new Audio();
      audio.preload = 'none';
      let urlPrevia = null;
      let buscando = null;
      let tocando = false;
      let seqCb = 0;

      function atualizarBotaoAudio(ativo, rotulo) {
        tocando = ativo;
        carnavalWrap.classList.toggle('is-tocando', ativo);
        botoesAudio.forEach((b) => b.setAttribute('aria-pressed', ativo ? 'true' : 'false'));
        const texto = rotulo || (ativo ? '❚❚ Bloco dos Apaixonados' : '▶ Bloco dos Apaixonados');
        statusAudios.forEach((el) => { el.textContent = texto; });
      }

      function buscarJsonpDeezer(trackId) {
        if (urlPrevia) return Promise.resolve(urlPrevia);
        if (buscando) return buscando;
        buscando = new Promise((resolve) => {
          const cb = '__turne_bloco_' + (++seqCb) + '_' + Date.now();
          const s = document.createElement('script');
          let fim = false;
          const encerrar = (u, atrasado) => {
            if (fim) return;
            fim = true;
            buscando = null;
            if (atrasado) window[cb] = () => { delete window[cb]; };
            else delete window[cb];
            s.remove();
            if (u) urlPrevia = u;
            resolve(u || null);
          };
          const timer = window.setTimeout(() => encerrar(null, true), 5500);
          window[cb] = (data) => {
            window.clearTimeout(timer);
            encerrar(data && data.preview ? data.preview : null, false);
          };
          s.src = 'https://api.deezer.com/track/' + trackId + '?output=jsonp&callback=' + cb;
          s.onerror = () => { window.clearTimeout(timer); encerrar(null, false); };
          document.head.appendChild(s);
        });
        return buscando;
      }

      audio.addEventListener('ended', () => atualizarBotaoAudio(false));
      audio.addEventListener('pause', () => {
        if (tocando) atualizarBotaoAudio(false);
      });

      // Se o usuário der play na vitrola lá em cima, pausa esta prévia
      const vitrolaPlay = document.getElementById('vitrola-play');
      if (vitrolaPlay) {
        vitrolaPlay.addEventListener('click', () => {
          if (tocando) {
            audio.pause();
            atualizarBotaoAudio(false);
          }
        });
      }

      async function alternarAudio() {
        if (tocando) {
          audio.pause();
          atualizarBotaoAudio(false);
          return;
        }
        // Pausa a vitrola se estiver tocando para não sobrepor áudios
        const vitrola = document.getElementById('vitrola');
        if (vitrola && vitrola.classList.contains('is-playing') && vitrolaPlay) {
          vitrolaPlay.click();
        }
        atualizarBotaoAudio(true, '… Carregando prévia');
        const url = await buscarJsonpDeezer(FAIXA_BLOCO_ID);
        if (!tocando) return;
        if (!url) {
          atualizarBotaoAudio(false, '▶ Ouvir na vitrola');
          const gatilhoDisco = lista.querySelector('.disco-card__capa[data-disco="1"]');
          if (gatilhoDisco) gatilhoDisco.click();
          return;
        }
        if (audio.src !== url) audio.src = url;
        try {
          audio.currentTime = 0;
          await audio.play();
          atualizarBotaoAudio(true, '❚❚ Bloco dos Apaixonados');
        } catch (err) {
          atualizarBotaoAudio(false);
        }
      }

      botoesAudio.forEach((b) => b.addEventListener('click', alternarAudio));
    }

    // --- Medição do ponto de pouso no Booking (#contato) — usada tanto no modo animado quanto no reduzido ---
    function medirBooking(rMain, baseW, baseH) {
      const celular = ehCelular();
      const vw = window.innerWidth || rMain.width || 1200;

      if (!secaoContato) {
        return {
          bookingLeft: 48,
          bookingTop: 120,
          bookingW: baseW,
          bookingH: baseH,
          bookingScale: 1,
          bookingCX: 48 + baseW * 0.5,
          bookingCY: 120 + baseH * 0.5
        };
      }

      if (celular && slotContato) {
        const bookingW = 110;
        const bookingScale = bookingW / (baseW || 98);
        const bookingH = baseH * bookingScale;
        const alturaAlvo = Math.ceil(bookingH + 6);
        if (Math.abs((slotContato.offsetHeight || 0) - alturaAlvo) > 3) {
          slotContato.style.height = alturaAlvo + 'px';
        }
        const rSlot = slotContato.getBoundingClientRect();
        const bookingLeft = Math.max(8, rSlot.left - rMain.left);
        const bookingTop = rSlot.top - rMain.top;
        return {
          bookingLeft,
          bookingTop,
          bookingW,
          bookingH,
          bookingScale,
          bookingCX: bookingLeft + bookingW * 0.5,
          bookingCY: bookingTop + bookingH * 0.5
        };
      }

      const rContato = secaoContato.getBoundingClientRect();
      const rIntro = introContato ? introContato.getBoundingClientRect() : rContato;
      const introLeft = Math.max(0, rIntro.left - rMain.left);

      const maxColW = Math.max(118, introLeft - 38);
      const bookingW = Math.min(baseW, maxColW);
      const bookingScale = bookingW / (baseW || 190);
      const bookingH = baseH * bookingScale;

      const idealLeft = vw * 0.055;
      const maxLeft = Math.max(14, introLeft - bookingW - 22);
      const bookingLeft = Math.max(14, Math.min(idealLeft, maxLeft));

      const contatoTop = rContato.top - rMain.top;
      const contatoBottom = rContato.bottom - rMain.top;
      // offsetTop em relação a .contato__intro ignora qualquer transform de reveal (y: 40)
      const titleTop = (rIntro.top - rMain.top) + (titleContato ? titleContato.offsetTop : 28);
      const titleH = titleContato ? titleContato.offsetHeight : 140;
      const bilheteTop = (rIntro.top - rMain.top) + (bilheteContato ? bilheteContato.offsetTop : titleH + 24);
      const alvoTop = titleTop + Math.min(28, Math.max(10, (bilheteTop - titleTop) * 0.14));

      const minTop = contatoTop + 60;
      const maxTop = Math.max(minTop, contatoBottom - bookingH - 76);
      const bookingTop = Math.max(minTop, Math.min(alvoTop, maxTop));

      return {
        bookingLeft,
        bookingTop,
        bookingW,
        bookingH,
        bookingScale,
        bookingCX: bookingLeft + bookingW * 0.5,
        bookingCY: bookingTop + bookingH * 0.5
      };
    }

    // --- Modo prefers-reduced-motion: sem descida animada nem virada 3D; parada no Booking com fade suave a cada ~5s ---
    if (!canAnimate || prefersReducedMotion || !palco) {
      carnavalWrap.classList.add('is-interativa', 'is-no-booking');
      carnavalWrap.style.opacity = '1';

      function posicionarParadaNoBooking() {
        const rMain = mainEl.getBoundingClientRect();
        const baseW = carnavalWrap.offsetWidth || (ehCelular() ? 98 : 190);
        const baseH = carnavalWrap.offsetHeight || Math.round(baseW * 1.38);
        const bk = medirBooking(rMain, baseW, baseH);
        const tx = bk.bookingCX - baseW * 0.5;
        const ty = bk.bookingCY - baseH * 0.5;
        carnavalWrap.style.transform =
          'translate3d(' + tx.toFixed(1) + 'px, ' + ty.toFixed(1) + 'px, 0) rotate(-6deg) scale(' + bk.bookingScale.toFixed(3) + ')';
      }

      posicionarParadaNoBooking();
      let rmResizeTimer = null;
      window.addEventListener('resize', () => {
        if (rmResizeTimer) window.clearTimeout(rmResizeTimer);
        rmResizeTimer = window.setTimeout(posicionarParadaNoBooking, 120);
      });
      window.addEventListener('load', posicionarParadaNoBooking, { once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(posicionarParadaNoBooking);
      }

      // Fade discreto entre capa e shows a cada ~5s, pausando fora da tela, em hover ou aba oculta
      const slidesReduz = [CAPA_CARNAVAL].concat(SHOWS);
      let idxReduz = 0;
      let timerReduz = null;
      let visivelReduz = true;
      let hoverReduz = false;

      function atualizarTimerReduz() {
        if (timerReduz) {
          window.clearInterval(timerReduz);
          timerReduz = null;
        }
        if (!visivelReduz || document.hidden || hoverReduz) return;
        timerReduz = window.setInterval(() => {
          idxReduz = (idxReduz + 1) % slidesReduz.length;
          const proximo = slidesReduz[idxReduz];
          if (faceA.el && typeof faceA.el.animate === 'function') {
            const out = faceA.el.animate([{ opacity: 1 }, { opacity: 0.2 }], { duration: 240, easing: 'ease-out' });
            out.onfinish = () => {
              aplicarSlide(faceA, proximo);
              faceA.el.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 320, easing: 'ease-in' });
            };
          } else {
            aplicarSlide(faceA, proximo);
          }
        }, 5000);
      }

      if (secaoContato && 'IntersectionObserver' in window) {
        new IntersectionObserver(
          (entries) => {
            const ent = entries[entries.length - 1];
            if (!ent) return;
            visivelReduz = ent.isIntersecting;
            atualizarTimerReduz();
          },
          { rootMargin: '40px 0px', threshold: 0.05 }
        ).observe(secaoContato);
      }
      carnavalWrap.addEventListener('pointerenter', () => { hoverReduz = true; atualizarTimerReduz(); });
      carnavalWrap.addEventListener('pointerleave', () => { hoverReduz = false; atualizarTimerReduz(); });
      carnavalWrap.addEventListener('focusin', () => { hoverReduz = true; atualizarTimerReduz(); });
      carnavalWrap.addEventListener('focusout', () => { hoverReduz = false; atualizarTimerReduz(); });
      document.addEventListener('visibilitychange', atualizarTimerReduz);
      atualizarTimerReduz();
      return;
    }

    const ScrollTrigger = window.ScrollTrigger;
    const itens = Array.from(lista.querySelectorAll('.varal__item'));
    const itemCarnaval =
      itens.find((el) => el.querySelector('[data-disco="1"]')) || itens[1] || itens[0];

    // 1. Linhas sutis de corrente de ar (SVG)
    const svgNS = 'http://www.w3.org/2000/svg';
    const svgFitas = document.createElementNS(svgNS, 'svg');
    svgFitas.setAttribute('class', 'ventania-fitas');
    svgFitas.setAttribute('viewBox', '0 0 1440 1180');
    svgFitas.setAttribute('preserveAspectRatio', 'none');
    const D_FITAS = [
      { d: 'M -80 180 C 280 95, 620 270, 1040 155 C 1260 95, 1410 165, 1560 120', clara: false, ini: 0.02, fim: 0.62 },
      { d: 'M -60 410 C 260 340, 540 520, 890 430 C 1180 355, 1360 450, 1540 390', clara: true,  ini: 0.08, fim: 0.72 },
      { d: 'M 460 250 C 560 430, 340 640, 185 790 C 115 860, 155 955, 250 980',  clara: true,  ini: 0.16, fim: 0.88 }
    ];
    const fitas = D_FITAS.map((cfg) => {
      const p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', cfg.d);
      p.setAttribute('class', 'ventania-fita' + (cfg.clara ? ' ventania-fita--clara' : ''));
      svgFitas.appendChild(p);
      return { el: p, len: 1800, ini: cfg.ini, fim: cfg.fim };
    });
    palco.appendChild(svgFitas);

    // 2. Clones das outras polaroids do varal (todas exceto Até o Próximo Carnaval, Vol. 3)
    const outros = itens
      .map((item, idx) => {
        if (item === itemCarnaval) return null;
        const polOrig = item.querySelector('.varal__polaroid');
        if (!polOrig) return null;

        const clone = document.createElement('div');
        clone.className = 'ventania-clone';
        const slotOrig = polOrig.querySelector('.varal__foto-slot');
        const bodyOrig = polOrig.querySelector('.disco-card__body');
        const imgOrig = slotOrig && slotOrig.querySelector('img');

        clone.innerHTML =
          '<div class="varal__foto-slot"><div class="disco-card__capa">' +
          (imgOrig ? '<img src="' + imgOrig.getAttribute('src') + '" alt="" decoding="async">' : '') +
          '</div></div>' +
          (bodyOrig ? bodyOrig.outerHTML : '');

        palco.appendChild(clone);
        return {
          item,
          idx,
          clone,
          pregador: item.querySelector('[data-pregador] > *'),
          visivel: true,
          x: 0,
          y: 0,
          w: 200,
          tilt: lerTiltBase(item),
          col: idx % 5,
          row: Math.floor(idx / 5)
        };
      })
      .filter(Boolean);

    const pregadorCarnaval = itemCarnaval && itemCarnaval.querySelector('[data-pregador] > *');
    const ramoDisco = secaoDisco.querySelector('.ramo-canto__comp');

    // 3. Partículas da rajada: girassóis inteiros, sementes, folhas e pétalas
    const SEMENTES = [
      'img/deco/semente-1.webp',
      'img/deco/semente-2.webp',
      'img/deco/semente-3.webp',
      'img/deco/semente-4.webp',
      'img/deco/semente-5.webp',
      'img/deco/semente-6.webp'
    ];
    const FOLHAS = [
      'img/deco/folha-1.webp',
      'img/deco/folha-2.webp',
      'img/deco/folha-3.webp'
    ];
    const GIRASSOIS = ['img/girassol-a.webp', 'img/girassol-b.webp'];

    const RECEITA_PARTICULAS = [
      // Girassóis inteiros levados pela ventania
      { tipo: 'girassol', fx: -0.04, yOff: -590, dx: 1180, dy: 210, tam: 96,  ini: 0.03, dur: 0.68, rot: 340,  onda: 44, mob: true  },
      { tipo: 'girassol', fx: 0.14,  yOff: -320, dx: 1080, dy: 290, tam: 76,  ini: 0.10, dur: 0.66, rot: -310, onda: 36, mob: true  },
      { tipo: 'girassol', fx: 0.34,  yOff: -520, dx: 980,  dy: 165, tam: 108, ini: 0.16, dur: 0.68, rot: 280,  onda: 50, mob: false },
      { tipo: 'girassol', fx: 0.24,  yOff: -240, dx: -210, dy: 430, tam: 68,  ini: 0.22, dur: 0.66, rot: -250, onda: 30, mob: true  },
      { tipo: 'girassol', fx: 0.56,  yOff: -410, dx: 860,  dy: 250, tam: 82,  ini: 0.20, dur: 0.64, rot: 300,  onda: 38, mob: false },

      // Sementes rápidas na corrente de vento
      { tipo: 'semente', fx: 0.02, yOff: -640, dx: 1120, dy: 140, tam: 30, ini: 0.00, dur: 0.54, rot: 420,  onda: 26, mob: true  },
      { tipo: 'semente', fx: 0.18, yOff: -470, dx: 1050, dy: 220, tam: 26, ini: 0.06, dur: 0.56, rot: -380, onda: 32, mob: true  },
      { tipo: 'semente', fx: 0.30, yOff: -340, dx: -230, dy: 470, tam: 32, ini: 0.14, dur: 0.64, rot: 310,  onda: 24, mob: true  },
      { tipo: 'semente', fx: 0.44, yOff: -580, dx: 960,  dy: 190, tam: 28, ini: 0.11, dur: 0.55, rot: -440, onda: 28, mob: false },
      { tipo: 'semente', fx: 0.10, yOff: -210, dx: 980,  dy: 280, tam: 34, ini: 0.18, dur: 0.58, rot: 360,  onda: 34, mob: false },
      { tipo: 'semente', fx: 0.62, yOff: -490, dx: 820,  dy: 210, tam: 25, ini: 0.15, dur: 0.52, rot: -350, onda: 22, mob: false },
      { tipo: 'semente', fx: 0.26, yOff: -150, dx: -160, dy: 380, tam: 29, ini: 0.28, dur: 0.62, rot: 290,  onda: 20, mob: true  },
      { tipo: 'semente', fx: 0.50, yOff: -290, dx: 900,  dy: 260, tam: 31, ini: 0.22, dur: 0.56, rot: -390, onda: 30, mob: false },

      // Folhas verdes girando em 3D
      { tipo: 'folha', fx: 0.05, yOff: -510, dx: 1060, dy: 240, tam: 46, ini: 0.04, dur: 0.62, rot: 290,  onda: 40, mob: true  },
      { tipo: 'folha', fx: 0.28, yOff: -390, dx: -210, dy: 490, tam: 40, ini: 0.16, dur: 0.68, rot: -260, onda: 28, mob: true  },
      { tipo: 'folha', fx: 0.48, yOff: -610, dx: 920,  dy: 200, tam: 50, ini: 0.12, dur: 0.60, rot: 330,  onda: 36, mob: false },
      { tipo: 'folha', fx: 0.16, yOff: -180, dx: 940,  dy: 310, tam: 42, ini: 0.24, dur: 0.60, rot: -310, onda: 32, mob: false },

      // Pétalas douradas dançando na brisa
      { tipo: 'petala', fx: -0.02, yOff: -560, dx: 1140, dy: 180, tam: 44, ini: 0.01, dur: 0.60, rot: 360,  onda: 46, mob: true  },
      { tipo: 'petala', fx: 0.12,  yOff: -430, dx: 1020, dy: 260, tam: 38, ini: 0.07, dur: 0.62, rot: -340, onda: 42, mob: true  },
      { tipo: 'petala', fx: 0.25,  yOff: -460, dx: -185, dy: 560, tam: 42, ini: 0.12, dur: 0.72, rot: 280,  onda: 34, mob: true  },
      { tipo: 'petala', fx: 0.33,  yOff: -350, dx: -245, dy: 510, tam: 34, ini: 0.20, dur: 0.70, rot: -300, onda: 30, mob: true  },
      { tipo: 'petala', fx: 0.40,  yOff: -540, dx: 960,  dy: 215, tam: 48, ini: 0.09, dur: 0.58, rot: 390,  onda: 44, mob: false },
      { tipo: 'petala', fx: 0.58,  yOff: -360, dx: 880,  dy: 275, tam: 36, ini: 0.17, dur: 0.60, rot: -320, onda: 38, mob: false },
      { tipo: 'petala', fx: 0.20,  yOff: -260, dx: -130, dy: 430, tam: 40, ini: 0.26, dur: 0.68, rot: 250,  onda: 26, mob: false },
      { tipo: 'petala', fx: 0.70,  yOff: -500, dx: 760,  dy: 230, tam: 44, ini: 0.14, dur: 0.56, rot: -360, onda: 36, mob: false }
    ];

    const particulas = RECEITA_PARTICULAS.map((cfg, i) => {
      const el = document.createElement('span');
      el.className = 'ventania-part ventania-part--' + cfg.tipo;
      el.style.width = cfg.tam + 'px';
      if (cfg.tipo === 'girassol') {
        el.innerHTML = '<img src="' + GIRASSOIS[i % GIRASSOIS.length] + '" alt="" decoding="async">';
      } else if (cfg.tipo === 'semente') {
        el.innerHTML = '<img src="' + SEMENTES[i % SEMENTES.length] + '" alt="" decoding="async">';
      } else if (cfg.tipo === 'folha') {
        el.innerHTML = '<img src="' + FOLHAS[i % FOLHAS.length] + '" alt="" decoding="async">';
      } else {
        el.innerHTML = svgPetala(200 + i);
      }
      palco.appendChild(el);
      return Object.assign({ el, idx: i }, cfg);
    });

    // --- Controle da virada 3D no Booking (rotateY 180° a cada ~2,8s, reversível ao subir) ---
    let noBooking = false;
    let bookingVisivel = false;
    let emHover = false;
    let emFoco = false;
    let passoFlip = 0;
    let indiceShow = 0;
    let timerFlip = null;
    let timerPrepara = null;
    let timerNormaliza = null;

    function limparTimersFlip() {
      if (timerFlip) { window.clearTimeout(timerFlip); timerFlip = null; }
      if (timerPrepara) { window.clearTimeout(timerPrepara); timerPrepara = null; }
      if (timerNormaliza) { window.clearTimeout(timerNormaliza); timerNormaliza = null; }
    }

    function normalizarParaCapa(instantaneo) {
      limparTimersFlip();
      passoFlip = 0;
      indiceShow = 0;
      aplicarSlide(faceA, CAPA_CARNAVAL);
      aplicarSlide(faceB, SHOWS[0]);
      atualizarA11yFaces(false);
      if (flipper) {
        if (instantaneo) {
          flipper.style.transition = 'none';
          flipper.style.transform = 'rotateY(0deg)';
          void flipper.offsetWidth;
          flipper.style.transition = '';
        } else {
          flipper.style.transform = 'rotateY(0deg)';
        }
      }
    }

    function agendarProximaVirada() {
      if (timerFlip) { window.clearTimeout(timerFlip); timerFlip = null; }
      if (!noBooking || !bookingVisivel || document.hidden || emHover || emFoco || !flipper) return;
      timerFlip = window.setTimeout(executarVirada, 2800);
    }

    function executarVirada() {
      timerFlip = null;
      if (!noBooking || !bookingVisivel || document.hidden || emHover || emFoco || !flipper) return;

      passoFlip += 1;
      const mostraB = passoFlip % 2 === 1;
      flipper.style.transform = 'rotateY(' + (passoFlip * 180) + 'deg)';
      atualizarA11yFaces(mostraB);

      indiceShow = (indiceShow + 1) % SHOWS.length;
      const slideProximo = SHOWS[indiceShow];
      const faceOculta = mostraB ? faceA : faceB;

      // Atualiza a face escondida só depois da rotação completar, enquanto está invisível
      if (timerPrepara) window.clearTimeout(timerPrepara);
      timerPrepara = window.setTimeout(() => {
        timerPrepara = null;
        if (!noBooking) return;
        aplicarSlide(faceOculta, slideProximo);
      }, 940);

      agendarProximaVirada();
    }

    function entrarNoBooking() {
      if (noBooking) return;
      noBooking = true;
      if (timerNormaliza) {
        window.clearTimeout(timerNormaliza);
        timerNormaliza = null;
      }
      // Garante que a face oculta já tenha o 1º show pronto para a 1ª virada
      indiceShow = 0;
      const mostraB = passoFlip % 2 === 1;
      aplicarSlide(mostraB ? faceA : faceB, SHOWS[0]);
      agendarProximaVirada();
    }

    function sairDoBooking() {
      if (!noBooking) return;
      noBooking = false;
      limparTimersFlip();

      if (passoFlip === 0 || !flipper) {
        aplicarSlide(faceA, CAPA_CARNAVAL);
        aplicarSlide(faceB, SHOWS[0]);
        indiceShow = 0;
        atualizarA11yFaces(false);
        return;
      }

      // Gira 180° de volta para mostrar a capa do Carnaval na face que está escondida agora
      const mostraBAtual = passoFlip % 2 === 1;
      const faceAlvoCapa = mostraBAtual ? faceA : faceB;
      aplicarSlide(faceAlvoCapa, CAPA_CARNAVAL);

      passoFlip -= 1;
      const mostraBApos = passoFlip % 2 === 1;
      flipper.style.transform = 'rotateY(' + (passoFlip * 180) + 'deg)';
      atualizarA11yFaces(mostraBApos);

      // Após concluir a volta, normaliza para 0° (visualmente idêntico) e prepara Face B com show-1
      timerNormaliza = window.setTimeout(() => {
        timerNormaliza = null;
        if (!noBooking) normalizarParaCapa(true);
      }, 940);
    }

    // --- Medição exata das posições no varal, na Turnê, no corredor esquerdo e no Booking ---
    let med = {
      palcoW: 1200,
      origX: 260,
      origY: 0,
      origW: 200,
      origH: 268,
      origTilt: 3.1,
      turneX: 48,
      turneY: 500,
      baseW: 196,
      baseH: 262,
      turneCX: 146,
      turneCY: 631,
      midCX: 90,
      midScale: 1,
      bookingLeft: 72,
      bookingTop: 1400,
      bookingW: 196,
      bookingH: 262,
      bookingScale: 1,
      bookingCX: 170,
      bookingCY: 1531
    };

    function medir() {
      const rMain = mainEl.getBoundingClientRect();
      const rTurne = secaoTurne.getBoundingClientRect();
      const palcoW = secaoTurne.clientWidth || window.innerWidth || 1200;
      const celular = ehCelular();

      const baseW = carnavalWrap.offsetWidth || (celular ? 98 : 190);
      const baseH = carnavalWrap.offsetHeight || Math.round(baseW * 1.38);

      // Posição de pouso no canto superior esquerdo da Turnê (via âncora invisível imune a transform)
      let turneX = rTurne.left - rMain.left + 48;
      let turneY = rTurne.top - rMain.top + 110;
      if (ancoraTurne) {
        const rAnc = ancoraTurne.getBoundingClientRect();
        turneX = rAnc.left - rMain.left;
        turneY = rAnc.top - rMain.top;
      }
      const turneCX = turneX + baseW * 0.5;
      const turneCY = turneY + baseH * 0.5;

      // Posição inicial no varal (#discografia) em coordenadas relativas a <main>
      let origX = rTurne.left - rMain.left + palcoW * 0.26;
      let origY = rTurne.top - rMain.top - 520;
      let origW = baseW;
      let origH = baseH;
      let origTilt = 3.1;

      if (itemCarnaval && !itemCarnaval.classList.contains('is-hidden')) {
        const pol = itemCarnaval.querySelector('.varal__polaroid');
        const rItem = itemCarnaval.getBoundingClientRect();
        if (pol && rItem.width > 0) {
          origW = pol.offsetWidth || rItem.width;
          origH = pol.offsetHeight || Math.round(origW * 1.38);
          origX = rItem.left - rMain.left + pol.offsetLeft;
          origY = rItem.top - rMain.top + pol.offsetTop;
          origTilt = lerTiltBase(itemCarnaval);
        }
      }

      // Posição de pouso no Booking (#contato)
      const bk = medirBooking(rMain, baseW, baseH);

      // Corredor livre à esquerda das datas, foto central e CTA da Turnê
      let midScale = 1;
      let midCX = bk.bookingCX;
      if (celular) {
        midScale = 0.72;
        midCX = 8 + (baseW * midScale) * 0.5;
      } else {
        let minBloqueioX = Infinity;
        secaoTurne
          .querySelectorAll('.tour-item--esq .tour-item__city, .tour-item--esq .tour-item__day, .tour-item--esq .tour-item__month, .turne__retrato, .turne__cta')
          .forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.width > 0) {
              const xRel = r.left - rMain.left;
              if (xRel < minBloqueioX) minBloqueioX = xRel;
            }
          });

        if (Number.isFinite(minBloqueioX) && minBloqueioX > 40) {
          const corredorW = Math.max(76, minBloqueioX - 18);
          midScale = Math.max(0.62, Math.min(1, (corredorW - 14) / (baseW || 180)));
          const midW = baseW * midScale;
          const midLeft = Math.max(12, Math.min(bk.bookingLeft, minBloqueioX - midW - 18));
          midCX = midLeft + midW * 0.5;
        }
      }

      // Mede cada uma das outras 9 polaroids visíveis no varal (relativo a #turne, pois .ventania-palco está em #turne)
      const cols = window.innerWidth < 700 ? 2 : 5;
      let visIdx = 0;
      outros.forEach((o) => {
        const oculto = o.item.classList.contains('is-hidden');
        o.visivel = !oculto;
        if (oculto) {
          o.clone.style.opacity = '0';
          return;
        }
        const pol = o.item.querySelector('.varal__polaroid');
        const rItem = o.item.getBoundingClientRect();
        o.w = (pol && pol.offsetWidth) || rItem.width || 190;
        o.x = rItem.left - rTurne.left + (pol ? pol.offsetLeft : 0);
        o.y = rItem.top - rTurne.top + (pol ? pol.offsetTop : 0);
        o.tilt = lerTiltBase(o.item);
        o.col = visIdx % cols;
        o.row = Math.floor(visIdx / cols);
        o.clone.style.width = o.w.toFixed(1) + 'px';
        visIdx++;
      });

      fitas.forEach((f) => {
        try {
          const l = f.el.getTotalLength();
          if (l > 0) {
            f.len = l;
            f.el.style.strokeDasharray = (l * 0.34).toFixed(1) + ' ' + (l * 1.2).toFixed(1);
          }
        } catch (err) { /* ignore */ }
      });

      med = Object.assign(
        { palcoW, origX, origY, origW, origH, origTilt, turneX, turneY, baseW, baseH, turneCX, turneCY, midCX, midScale },
        bk
      );
    }

    // --- Renderização quadro a quadro das duas fases (Varal → Turnê e Turnê → Booking) ---
    let progressoVentania = 0;
    let progressoDescida = 0;
    let ventaniaAtiva = false;
    let filtroEmTransicao = false;

    function resetarVentania() {
      if (!ventaniaAtiva) return;
      ventaniaAtiva = false;
      secaoDisco.classList.remove('is-ventania');
      palco.style.visibility = 'hidden';
      carnavalWrap.style.opacity = '0';
      carnavalWrap.classList.remove('is-interativa', 'is-no-booking');
      noBooking = false;
      normalizarParaCapa(true);
      outros.forEach((o) => {
        o.clone.style.opacity = '0';
        if (o.pregador) o.pregador.style.transform = '';
      });
      if (pregadorCarnaval) pregadorCarnaval.style.transform = '';
      if (ramoDisco) ramoDisco.style.transform = '';
      secaoDisco.querySelectorAll('.varal-cordao').forEach((c) => { c.style.transform = ''; });
    }

    function aplicarEfeitosVentania(p, celular) {
      // Força da rajada no varal (sobe rápido e acalma no fim)
      const rajada = Math.sin(clamp01(p / 0.82) * Math.PI);

      if (ramoDisco) {
        ramoDisco.style.transform =
          'translate3d(' + (rajada * 18).toFixed(1) + 'px, ' + (rajada * -6).toFixed(1) + 'px, 0) rotate(' + (rajada * 11).toFixed(2) + 'deg)';
      }
      const cordoes = secaoDisco.querySelectorAll('.varal-cordao');
      cordoes.forEach((cordao, cIdx) => {
        const bal = rajada * (-2.8 - (cIdx % 2) * 0.9) + Math.sin(p * 18 + cIdx) * rajada * 1.1;
        cordao.style.transformOrigin = '50% 0%';
        cordao.style.transform = 'rotate(' + bal.toFixed(2) + 'deg)';
      });

      if (pregadorCarnaval) {
        const chuteC = Math.sin(clamp01(p / 0.42) * Math.PI * 2.5) * (1 - clamp01(p / 0.55)) * 18;
        pregadorCarnaval.style.transform = 'rotate(' + chuteC.toFixed(1) + 'deg)';
      }

      // 1. Linhas de vento (SVG)
      fitas.forEach((f) => {
        const fp = clamp01((p - f.ini) / (f.fim - f.ini));
        if (fp <= 0 || fp >= 1) {
          f.el.style.opacity = '0';
          return;
        }
        const op = Math.sin(fp * Math.PI) * 0.85;
        f.el.style.opacity = op.toFixed(3);
        f.el.style.strokeDashoffset = ((0.35 - fp * 1.25) * f.len).toFixed(1);
      });

      // 2. Outras 9 polaroids sopradas pelo vento em 3D
      const alcanceX = celular ? 430 : Math.max(680, med.palcoW * 0.68);
      outros.forEach((o) => {
        if (!o.visivel) return;
        const atraso = o.col * 0.045 + o.row * 0.038;
        const dur = 0.52;
        const lp = clamp01((p - atraso) / dur);

        if (o.pregador) {
          const chute = lp > 0 ? Math.sin(lp * Math.PI * 2.4) * (1 - lp) * (o.idx % 2 === 0 ? -19 : 19) : 0;
          o.pregador.style.transform = chute ? 'rotate(' + chute.toFixed(1) + 'deg)' : '';
        }

        if (lp >= 0.995) {
          o.clone.style.opacity = '0';
          return;
        }

        const acc = lp * lp * (0.58 + 0.42 * lp);
        const dirV = (o.idx % 4) - 1.35;
        const dx = (alcanceX + o.col * 90 + (o.idx % 3) * 75) * acc;
        const dy = (-85 * Math.sin(lp * Math.PI * 0.7) + dirV * 78 * lp + 135 * lp * lp);
        const dz = Math.sin(lp * Math.PI) * (95 + (o.idx % 3) * 48);
        const rx = (o.idx % 2 === 0 ? 1 : -1) * (72 + (o.idx % 3) * 26) * acc;
        const ry = (o.idx % 3 === 0 ? -1 : 1) * (96 + (o.idx % 4) * 22) * acc;
        const rz = o.tilt + (o.idx % 2 === 0 ? 52 : -46) * acc;
        const op = lp < 0.56 ? 1 : clamp01(1 - (lp - 0.56) / 0.43);

        o.clone.style.opacity = op.toFixed(3);
        o.clone.style.transform =
          'translate3d(' + (o.x + dx).toFixed(1) + 'px, ' + (o.y + dy).toFixed(1) + 'px, ' + dz.toFixed(1) + 'px) ' +
          'rotateX(' + rx.toFixed(1) + 'deg) rotateY(' + ry.toFixed(1) + 'deg) rotateZ(' + rz.toFixed(1) + 'deg)';
      });

      // 3. Pétalas, sementes, folhas e girassóis voando
      const escalaMob = celular ? 0.55 : 1;
      particulas.forEach((pt) => {
        if (celular && !pt.mob) {
          pt.el.style.opacity = '0';
          return;
        }
        const lp = clamp01((p - pt.ini) / pt.dur);
        if (lp <= 0 || lp >= 1) {
          pt.el.style.opacity = '0';
          return;
        }
        const x0 = pt.fx * med.palcoW;
        const y0 = pt.yOff * (celular ? 0.72 : 1);
        const curX = x0 + pt.dx * escalaMob * lp;
        const curY = y0 + pt.dy * escalaMob * lp + Math.sin(lp * Math.PI * 2.6 + pt.idx) * pt.onda * escalaMob;
        const curZ = Math.sin(lp * Math.PI) * (60 + (pt.idx % 4) * 32);
        const giroZ = pt.rot * lp;
        const giroX = pt.tipo === 'girassol' ? Math.sin(lp * Math.PI * 2) * 28 : pt.rot * 0.65 * lp;
        const giroY = pt.tipo === 'girassol' ? Math.cos(lp * Math.PI * 2) * 32 : pt.rot * 0.8 * lp;
        const op = lp < 0.14 ? lp / 0.14 : lp > 0.78 ? (1 - lp) / 0.22 : 1;

        pt.el.style.opacity = clamp01(op).toFixed(3);
        pt.el.style.transform =
          'translate3d(' + curX.toFixed(1) + 'px, ' + curY.toFixed(1) + 'px, ' + curZ.toFixed(1) + 'px) ' +
          'rotateX(' + giroX.toFixed(1) + 'deg) rotateY(' + giroY.toFixed(1) + 'deg) rotateZ(' + giroZ.toFixed(1) + 'deg)';
      });
    }

    function aplicarPolaroid() {
      const p1 = filtroEmTransicao ? 0 : progressoVentania;
      const p2 = filtroEmTransicao ? 0 : progressoDescida;
      const celular = ehCelular();

      if (p1 <= 0.006 && p2 <= 0.001) {
        resetarVentania();
        return;
      }

      if (!ventaniaAtiva) {
        medir();
        ventaniaAtiva = true;
        secaoDisco.classList.add('is-ventania');
        palco.style.visibility = 'visible';
        carnavalWrap.style.opacity = '1';
      }

      aplicarEfeitosVentania(p1, celular);

      carnavalWrap.classList.toggle('is-interativa', p1 >= 0.78 || p2 > 0);
      carnavalWrap.classList.toggle('is-no-booking', p2 >= 0.90);

      // Ângulo pousado no canto da Turnê
      const rotZTurne = celular ? 13 : 24;
      const rotYTurne = celular ? 12 : 16;
      const rotXTurne = celular ? 5 : 7;

      let curCX;
      let curCY;
      let dz;
      let sc;
      let rx;
      let ry;
      let rz;

      if (p2 <= 0.001) {
        // FASE 1: Varal → canto superior esquerdo da Turnê
        sairDoBooking();

        const t = p1 * p1 * (3 - 2 * p1);
        const bell = Math.sin(p1 * Math.PI);

        const rad0 = (med.origTilt * Math.PI) / 180;
        const cx0 = med.origX + med.origW * 0.5 - Math.sin(rad0) * (med.origH * 0.5 - 4);
        const cy0 = med.origY + med.origH * 0.5;
        const s0 = med.origW / (med.baseW || 1);

        const desvioVentoX = (celular ? 42 : 96) * Math.sin(p1 * Math.PI * 1.15) * (1 - t * 0.72);
        const subidaInicialY = -26 * Math.sin(clamp01(p1 / 0.34) * Math.PI) * (1 - t);

        curCX = cx0 + (med.turneCX - cx0) * t + desvioVentoX;
        curCY = cy0 + (med.turneCY - cy0) * Math.pow(p1, 1.14) + subidaInicialY;
        dz = bell * (celular ? 75 : 140);
        sc = s0 + (1 - s0) * t + bell * 0.08;

        rx = rotXTurne * t + bell * 26 * Math.cos(p1 * Math.PI * 1.35);
        ry = rotYTurne * t + bell * -44 * Math.cos(p1 * Math.PI * 1.25);
        rz = med.origTilt * (1 - t) + rotZTurne * t + bell * -20 * Math.sin(p1 * Math.PI * 1.45);
      } else {
        // FASE 2: Lateral esquerda da Turnê → atravessa o rasgo → pouso no Booking (#contato)
        if (p2 >= 0.94) entrarNoBooking();
        else if (p2 < 0.88) sairDoBooking();

        const t2 = p2 * p2 * (3 - 2 * p2);
        const u = 1 - t2;
        const bell2 = Math.sin(p2 * Math.PI);

        // Curva quadrática em X passando pelo corredor livre à esquerda das datas e da foto
        const ctrlX = Math.max(
          med.baseW * 0.35 + 8,
          2 * med.midCX - 0.5 * (med.turneCX + med.bookingCX)
        );
        curCX = u * u * med.turneCX + 2 * u * t2 * ctrlX + t2 * t2 * med.bookingCX;
        curCY = med.turneCY + (med.bookingCY - med.turneCY) * t2;

        // Escala suave (encolhe levemente no meio se o corredor for estreito e assenta no tamanho do Booking)
        const ctrlS = 2 * med.midScale - 0.5 * (1 + med.bookingScale);
        sc = u * u * 1 + 2 * u * t2 * ctrlS + t2 * t2 * med.bookingScale;

        dz = bell2 * (celular ? 32 : 68);
        rx = rotXTurne * u + bell2 * (celular ? -3 : -5);
        ry = rotYTurne * u + bell2 * (celular ? 8 : 14);
        rz = rotZTurne * u + (-6) * t2 + bell2 * (celular ? -4 : -7);
      }

      const tx = curCX - med.baseW * 0.5;
      const ty = curCY - med.baseH * 0.5;

      carnavalWrap.style.transform =
        'translate3d(' + tx.toFixed(2) + 'px, ' + ty.toFixed(2) + 'px, ' + dz.toFixed(1) + 'px) ' +
        'rotateZ(' + rz.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotateX(' + rx.toFixed(2) + 'deg) ' +
        'scale(' + sc.toFixed(3) + ')';
    }

    // Estado inicial antes do scroll chegar na transição
    palco.style.visibility = 'hidden';
    carnavalWrap.style.opacity = '0';
    medir();

    const stVentania = ScrollTrigger.create({
      trigger: secaoTurne,
      start: () => {
        const vh = window.innerHeight || 900;
        const alturaDisco = secaoDisco.offsetHeight || 700;
        const limiteDisco = Math.max(vh * 0.34, alturaDisco - 130);
        const yInicio = Math.round(Math.min(vh * 0.72, limiteDisco));
        return 'top ' + yInicio + 'px';
      },
      end: 'top 18%',
      scrub: 0.65,
      invalidateOnRefresh: true,
      onRefresh: (self) => {
        medir();
        progressoVentania = self.progress;
        aplicarPolaroid();
      },
      onUpdate: (self) => {
        progressoVentania = self.progress;
        aplicarPolaroid();
      }
    });

    const stDescida = secaoContato
      ? ScrollTrigger.create({
          trigger: secaoTurne,
          start: 'top 36px',
          endTrigger: secaoContato,
          end: () => 'top ' + Math.round((window.innerHeight || 900) * (ehCelular() ? 0.34 : 0.28)) + 'px',
          scrub: 0.65,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            medir();
            progressoDescida = self.progress;
            aplicarPolaroid();
          },
          onUpdate: (self) => {
            progressoDescida = self.progress;
            aplicarPolaroid();
          }
        })
      : null;

    window.__sotamFiltroVentania = (emTransicao) => {
      filtroEmTransicao = Boolean(emTransicao);
      if (filtroEmTransicao) {
        progressoVentania = 0;
        progressoDescida = 0;
        resetarVentania();
      } else {
        medir();
        stVentania.refresh();
        if (stDescida) stDescida.refresh();
        progressoVentania = stVentania.progress;
        progressoDescida = stDescida ? stDescida.progress : 0;
        aplicarPolaroid();
      }
    };

    window.__sotamRecalcularVentania = () => {
      medir();
      if (ventaniaAtiva && !filtroEmTransicao) aplicarPolaroid();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        medir();
        if (ventaniaAtiva && !filtroEmTransicao) aplicarPolaroid();
      });
    }

    // --- Hover / foco pausam a virada no Booking; IntersectionObserver pausa fora da tela ---
    carnavalWrap.addEventListener('pointerenter', () => {
      emHover = true;
      if (timerFlip) { window.clearTimeout(timerFlip); timerFlip = null; }
    });
    carnavalWrap.addEventListener('pointerleave', () => {
      emHover = false;
      agendarProximaVirada();
    });
    carnavalWrap.addEventListener('focusin', () => {
      emFoco = true;
      if (timerFlip) { window.clearTimeout(timerFlip); timerFlip = null; }
    });
    carnavalWrap.addEventListener('focusout', () => {
      emFoco = false;
      agendarProximaVirada();
    });

    // --- Flutuação contínua em 3D na Turnê + leve inclinação no hover + observadores de visibilidade ---
    if (carnavalFlutua && 'IntersectionObserver' in window) {
      let turneVisivel = false;
      let rafFlutua = 0;
      let hoverRX = 0;
      let hoverRY = 0;
      let alvoHoverRX = 0;
      let alvoHoverRY = 0;

      function checarLoopFlutua() {
        const precisaRodar = (turneVisivel || bookingVisivel) && !document.hidden;
        if (precisaRodar && !rafFlutua) {
          rafFlutua = window.requestAnimationFrame(loopFlutua);
        } else if (!precisaRodar && rafFlutua) {
          window.cancelAnimationFrame(rafFlutua);
          rafFlutua = 0;
        }
      }

      carnavalWrap.addEventListener('pointermove', (e) => {
        if (progressoVentania < 0.78 && progressoDescida <= 0) return;
        const r = carnavalWrap.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width * 0.5)) / Math.max(1, r.width * 0.5);
        const ny = (e.clientY - (r.top + r.height * 0.5)) / Math.max(1, r.height * 0.5);
        alvoHoverRY = Math.max(-12, Math.min(12, nx * 10));
        alvoHoverRX = Math.max(-12, Math.min(12, -ny * 10));
      });
      carnavalWrap.addEventListener('pointerleave', () => {
        alvoHoverRX = 0;
        alvoHoverRY = 0;
      });

      function loopFlutua(ms) {
        rafFlutua = 0;
        if ((!turneVisivel && !bookingVisivel) || document.hidden) return;

        const pesoTurne = clamp01((progressoVentania - 0.62) / 0.38) * (1 - clamp01(progressoDescida / 0.85));
        const pesoHover = clamp01((progressoVentania - 0.62) / 0.38) * (1 - clamp01(progressoDescida) * 0.45);
        hoverRX += (alvoHoverRX - hoverRX) * 0.1;
        hoverRY += (alvoHoverRY - hoverRY) * 0.1;

        if (pesoTurne > 0.005 || Math.abs(hoverRX) > 0.05 || Math.abs(hoverRY) > 0.05) {
          const s = ms * 0.001;
          const fx = Math.cos(s * 0.95) * 4.5 * pesoTurne;
          const fy = Math.sin(s * 1.35) * -9.5 * pesoTurne;
          const fz = (Math.sin(s * 1.1) * 10 + 10) * pesoTurne;
          const frx = Math.sin(s * 1.18 + 0.7) * 4.8 * pesoTurne + hoverRX * pesoHover;
          const fry = Math.cos(s * 1.02 + 0.3) * 6.5 * pesoTurne + hoverRY * pesoHover;
          const frz = Math.sin(s * 0.84) * 2.8 * pesoTurne;

          carnavalFlutua.style.transform =
            'translate3d(' + fx.toFixed(2) + 'px, ' + fy.toFixed(2) + 'px, ' + fz.toFixed(1) + 'px) ' +
            'rotateX(' + frx.toFixed(2) + 'deg) rotateY(' + fry.toFixed(2) + 'deg) rotateZ(' + frz.toFixed(2) + 'deg)';
        } else {
          carnavalFlutua.style.transform = 'none';
        }

        rafFlutua = window.requestAnimationFrame(loopFlutua);
      }

      const obsTurne = new IntersectionObserver(
        (entries) => {
          const ent = entries[entries.length - 1];
          if (!ent) return;
          turneVisivel = ent.isIntersecting;
          checarLoopFlutua();
        },
        { rootMargin: '140px 0px' }
      );
      obsTurne.observe(secaoTurne);

      if (secaoContato) {
        const obsContato = new IntersectionObserver(
          (entries) => {
            const ent = entries[entries.length - 1];
            if (!ent) return;
            bookingVisivel = ent.isIntersecting;
            checarLoopFlutua();
            if (bookingVisivel) {
              agendarProximaVirada();
            } else if (timerFlip) {
              window.clearTimeout(timerFlip);
              timerFlip = null;
            }
          },
          { rootMargin: '40px 0px', threshold: 0.05 }
        );
        obsContato.observe(secaoContato);
      }

      document.addEventListener('visibilitychange', () => {
        checarLoopFlutua();
        if (document.hidden) {
          if (timerFlip) { window.clearTimeout(timerFlip); timerFlip = null; }
        } else {
          agendarProximaVirada();
        }
      });
    } else if (secaoContato) {
      bookingVisivel = true;
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (timerFlip) { window.clearTimeout(timerFlip); timerFlip = null; }
        } else {
          agendarProximaVirada();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     INICIALIZAÇÃO
     ------------------------------------------------------------------------ */
  function init() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasGSAP = typeof window.gsap !== 'undefined';
    const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
    const canAnimate = hasGSAP && hasScrollTrigger && !prefersReducedMotion;

    if (hasGSAP && hasScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
    }

    initGuirlandas(canAnimate);
    initPetalasESementes(canAnimate);
    initVaral(canAnimate, prefersReducedMotion);
    initVentaniaVaralTurne(canAnimate, prefersReducedMotion);

    if (canAnimate) {
      window.ScrollTrigger.refresh();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Folhas reais de girassol caindo levemente dos cordões e sumindo */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const FOLHAS = ['img/deco/folha-1.webp', 'img/deco/folha-2.webp', 'img/deco/folha-3.webp'];
  const celular = window.matchMedia('(max-width: 699px)').matches;
  const cordoes = document.querySelectorAll('.guirlanda--imagem');
  if (!cordoes.length) return;

  cordoes.forEach((cordao) => {
    const queda = document.createElement('div');
    queda.className = 'queda-folhas';
    queda.setAttribute('aria-hidden', 'true');
    cordao.parentElement.insertBefore(queda, cordao.nextSibling);

    let ativo = false, timer = null, vivas = 0;
    const MAX = celular ? 2 : 4;

    function soltar() {
      if (!ativo || document.hidden || vivas >= MAX) return;
      const img = document.createElement('img');
      img.src = FOLHAS[Math.floor(Math.random() * FOLHAS.length)];
      img.alt = '';
      img.decoding = 'async';
      img.className = 'queda-folhas__folha';
      const tam = (celular ? 24 : 30) + Math.random() * (celular ? 16 : 26);
      const dur = 4.2 + Math.random() * 2.8;
      img.style.cssText =
        `left:${4 + Math.random() * 92}%;width:${tam}px;` +
        `--dx:${(Math.random() * 120 - 60).toFixed(0)}px;` +
        `--cai:${(celular ? 140 : 190) + Math.random() * 120}px;` +
        `--r0:${(Math.random() * 360).toFixed(0)}deg;` +
        `--r1:${(Math.random() * 220 - 110).toFixed(0)}deg;` +
        `--esp:${Math.random() < 0.5 ? -1 : 1};` +
        `animation-duration:${dur}s,${(dur / 2.6).toFixed(2)}s`;
      vivas++;
      img.addEventListener('animationend', (e) => {
        if (e.animationName !== 'folha-cai') return;
        img.remove(); vivas--;
      });
      queda.appendChild(img);
    }

    function ciclo() {
      soltar();
      timer = setTimeout(ciclo, 1100 + Math.random() * 1600);
    }

    new IntersectionObserver((ents) => {
      ents.forEach((e) => {
        ativo = e.isIntersecting;
        clearTimeout(timer);
        if (ativo) ciclo();
      });
    }, { rootMargin: '80px 0px' }).observe(cordao);
  });
})();
