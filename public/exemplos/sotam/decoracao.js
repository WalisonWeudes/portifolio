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
