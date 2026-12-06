/* Onde ouvir: cada plataforma é uma capa de vinil. Puxe o disco para fora e os números aparecem ao lado.
   Fontes: Deezer (API pública, 05/12/2026), contagem pública do YouTube (05/12/2026) e briefing (Spotify, aproximado). */
(function () {
  'use strict';

  const PLATAFORMAS = [
    {
      nome: 'Spotify', cor: '#1DB954', fundo: '#121212', texto: '#1DB954',
      sub: 'Sotam · ouça agora', faixa: 'Foi Assim', capa: 'img/capas/fique-o-tempo-que-precisar.webp',
      destaque: 'Foi Assim', destaqueInfo: 'mais de 200 dias no Top 200 Brasil',
      numeros: [
        { v: 4.1, d: 1, suf: ' mi', rot: 'ouvintes mensais' },
        { v: 385, d: 0, suf: ' mil', rot: 'seguidores' },
        { v: 200, d: 0, suf: '+', rot: 'dias de “Foi Assim” no Top 200' },
        { v: 7, d: 0, pre: '', suf: 'º', rot: 'lugar no Viral Brasil' }
      ],
      fonte: 'Dados aproximados, 2026.',
      link: 'https://open.spotify.com/search/Sotam', cta: 'Ouvir no Spotify'
    },
    {
      nome: 'YouTube', cor: '#FF0033', fundo: '#FF0033', texto: '#ffffff',
      sub: 'clipes oficiais', faixa: 'Sinceramente', capa: 'img/capas/sinceramente.webp',
      destaque: 'Sinceramente', destaqueInfo: 'o vídeo mais visto do canal',
      numeros: [
        { v: 8.2, d: 1, suf: ' mi', rot: 'views em “Sinceramente”' },
        { v: 7.5, d: 1, suf: ' mi', rot: 'views em “SEM PAUSA”' },
        { v: 1.8, d: 1, suf: ' mi', rot: 'views em “Bola Outro”' },
        { v: 206, d: 0, suf: ' mil', rot: 'inscritos no canal' }
      ],
      fonte: 'Views contadas no YouTube em 05/12/2026; inscritos aproximados.',
      link: 'https://www.youtube.com/@Sotam', cta: 'Ver o canal'
    },
    {
      nome: 'Deezer', cor: '#A238FF', fundo: '#A238FF', texto: '#ffffff',
      sub: 'prévias de 30 s', faixa: 'Foi assim', capa: 'img/capas/fique-o-tempo-que-precisar.webp',
      destaque: 'Foi assim', destaqueInfo: 'a mais tocada no Deezer',
      ranking: [
        ['Foi assim', 676192], ['SEM PAUSA', 626557], ['Biquíni', 607846],
        ['Bloco dos Apaixonados', 578373], ['Sinceramente', 576011]
      ],
      numeros: [
        { v: 14, d: 0, suf: ' mil', rot: 'fãs no Deezer' },
        { v: 120, d: 0, suf: '', rot: 'lançamentos no catálogo' }
      ],
      fonte: 'Ranking de popularidade do Deezer em 05/12/2026.',
      link: 'https://www.deezer.com/artist/14658753', cta: 'Ouvir no Deezer'
    },
    {
      nome: 'Outras', cor: '#2A1A0E', fundo: '#FEF3E2', texto: '#2A1A0E',
      sub: 'Apple Music · Audiomack · TikTok', faixa: 'Fiquei o Tempo que Precisei', capa: 'img/capas/fiquei-o-tempo-que-precisei.webp',
      destaque: 'Fiquei o Tempo que Precisei', destaqueInfo: 'o EP novo, em todas as plataformas',
      numeros: [
        { v: 395, d: 0, suf: ' mil', rot: 'seguidores no TikTok' },
        { v: 28, d: 0, suf: '', rot: 'semanas no Top Artists semanal' }
      ],
      links: [
        ['Apple Music', 'https://music.apple.com/br/search?term=Sotam'],
        ['Audiomack', 'https://audiomack.com/sotam'],
        ['TikTok', 'https://www.tiktok.com/search?q=Sotam']
      ],
      fonte: 'Dados aproximados, 2026.'
    }
  ];

  const fmt = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

  function init() {
    const raiz = document.getElementById('plat');
    if (!raiz) return;
    const mesa = document.getElementById('plat-mesa');
    const disco = document.getElementById('plat-disco');
    const selo = document.getElementById('plat-selo');
    const capa = document.getElementById('plat-capa');
    const nomeEl = document.getElementById('plat-capa-nome');
    const subEl = document.getElementById('plat-capa-sub');
    const adesivo = document.getElementById('plat-adesivo');
    const vazio = document.getElementById('plat-vazio');
    const dados = document.getElementById('plat-dados');
    const lombadas = Array.from(raiz.querySelectorAll('.plat__lombada'));
    const gsap = window.gsap;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let atual = 0;
    let fora = 0;          // 0 = dentro da capa, 1 = totalmente fora
    let arrastando = false;
    let x0 = 0, fora0 = 0, moveu = 0;

    // quanto o disco anda para fora (em % da largura da capa)
    const curso = () => (window.matchMedia('(max-width: 899px)').matches ? 0.3 : 0.38);
    function posicionar(p, animar) {
      fora = Math.max(0, Math.min(1, p));
      const dx = fora * curso() * capa.offsetWidth;
      if (gsap && animar && !reduz) {
        gsap.to(disco, { x: dx, rotate: fora * 220, duration: 0.7, ease: 'power3.out', overwrite: true });
      } else if (gsap) {
        gsap.set(disco, { x: dx, rotate: fora * 220 });
      } else {
        disco.style.transform = 'translateX(' + dx + 'px) rotate(' + fora * 220 + 'deg)';
      }
      mesa.classList.toggle('is-fora', fora > 0.95);
      capa.setAttribute('aria-expanded', fora > 0.95 ? 'true' : 'false');
    }

    function vestir(i) {
      const p = PLATAFORMAS[i];
      raiz.style.setProperty('--plat-cor', p.cor);
      raiz.style.setProperty('--plat-fundo', p.fundo);
      raiz.style.setProperty('--plat-texto', p.texto);
      nomeEl.textContent = p.nome;
      subEl.textContent = p.sub;
      adesivo.textContent = p.faixa;
      selo.src = p.capa;
      lombadas.forEach((b, k) => {
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
        b.tabIndex = k === i ? 0 : -1;
      });
    }

    function montarDados(i) {
      const p = PLATAFORMAS[i];
      let html = '<p class="plat__rotulo">' + p.nome + ' · destaque</p>' +
        '<h4 class="plat__faixa">' + p.destaque + '</h4>' +
        '<p class="plat__faixa-info">' + p.destaqueInfo + '</p>' +
        '<dl class="plat__numeros">' +
        p.numeros.map((n) => '<div class="plat__num"><dt>' + n.rot + '</dt><dd data-v="' + n.v + '" data-d="' + n.d + '" data-suf="' + (n.suf || '') + '">' + fmt(n.v, n.d) + (n.suf || '') + '</dd></div>').join('') +
        '</dl>';
      if (p.ranking) {
        const max = p.ranking[0][1];
        html += '<ol class="plat__ranking" aria-label="Faixas mais populares no ' + p.nome + '">' +
          p.ranking.map((r) => '<li><span>' + r[0] + '</span><i style="--w:' + (r[1] / max * 100).toFixed(1) + '%"></i></li>').join('') +
          '</ol>';
      }
      html += '<div class="plat__acoes">';
      if (p.link) html += '<a class="btn btn--dark plat__cta" href="' + p.link + '" target="_blank" rel="noopener"><span class="btn__text">' + p.cta + ' ↗</span></a>';
      if (p.links) html += p.links.map((l) => '<a class="plat__pilula" href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + ' ↗</a>').join('');
      html += '</div><p class="plat__fonte">' + p.fonte + '</p>';
      dados.innerHTML = html;
    }

    function mostrarDados() {
      montarDados(atual);
      vazio.hidden = true;
      dados.hidden = false;
      if (!gsap || reduz) return;
      gsap.from(dados.children, { y: 18, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
      dados.querySelectorAll('.plat__num dd').forEach((dd) => {
        const alvo = parseFloat(dd.dataset.v), d = +dd.dataset.d, suf = dd.dataset.suf;
        const o = { v: 0 };
        gsap.to(o, { v: alvo, duration: 1.1, ease: 'power2.out', onUpdate: () => { dd.textContent = fmt(o.v, d) + suf; } });
      });
      dados.querySelectorAll('.plat__ranking i').forEach((barra, k) => {
        gsap.from(barra, { scaleX: 0, transformOrigin: 'left center', duration: 0.8, delay: 0.2 + k * 0.07, ease: 'power3.out' });
      });
    }

    function esconderDados() {
      vazio.hidden = false;
      dados.hidden = true;
    }

    function tirar() { posicionar(1, true); mostrarDados(); }
    function guardar() { posicionar(0, true); esconderDados(); }

    function escolher(i) {
      if (i === atual) { if (fora < 0.95) tirar(); return; }
      esconderDados();
      const troca = () => { atual = i; vestir(i); posicionar(0, false); dica(); };
      if (gsap && !reduz) {
        gsap.timeline()
          .to(disco, { x: 0, rotate: 0, duration: 0.3, ease: 'power2.in' })
          .to(mesa, { y: 30, opacity: 0, duration: 0.22, ease: 'power2.in' }, '-=0.1')
          .add(troca)
          .fromTo(mesa, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' });
      } else troca();
    }

    // espiadinha: o disco sai um pouco e volta, mostrando que dá para puxar
    function dica() {
      if (!gsap || reduz) return;
      gsap.fromTo(disco, { x: 0 }, { x: capa.offsetWidth * 0.12, duration: 0.45, delay: 0.35, yoyo: true, repeat: 1, ease: 'power2.inOut' });
    }

    lombadas.forEach((b, k) => {
      b.addEventListener('click', () => escolher(k));
      b.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const n = (k + (e.key === 'ArrowRight' ? 1 : -1) + lombadas.length) % lombadas.length;
        lombadas[n].focus();
        escolher(n);
      });
    });

    // arrastar o disco para fora (pela capa ou pelo próprio disco)
    function inicio(e) {
      if (e.button !== undefined && e.button !== 0) return;
      arrastando = true;
      moveu = 0;
      x0 = e.clientX;
      fora0 = fora;
      if (gsap) gsap.killTweensOf(disco);
      mesa.classList.add('is-arrastando');
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    }
    function mover(e) {
      if (!arrastando) return;
      const dx = e.clientX - x0;
      moveu = Math.max(moveu, Math.abs(dx));
      posicionar(fora0 + dx / (curso() * capa.offsetWidth), false);
    }
    function fim() {
      if (!arrastando) return;
      arrastando = false;
      mesa.classList.remove('is-arrastando');
      if (moveu < 6) {                          // foi um clique
        if (fora0 > 0.5) guardar(); else tirar();
        return;
      }
      if (fora > 0.35) tirar(); else guardar();
    }
    [capa, disco].forEach((el) => {
      el.addEventListener('pointerdown', inicio);
      el.addEventListener('pointermove', mover);
      el.addEventListener('pointerup', fim);
      el.addEventListener('pointercancel', () => { if (arrastando) { arrastando = false; mesa.classList.remove('is-arrastando'); posicionar(fora0, true); } });
    });
    // teclado: Enter/Espaço na capa tira ou guarda o disco
    capa.addEventListener('click', (e) => {
      if (e.detail === 0) { if (fora > 0.5) guardar(); else tirar(); }
    });

    window.addEventListener('resize', () => posicionar(fora, false));

    // inclinação 3D da capa seguindo o mouse (só com ponteiro fino)
    const inclina = document.getElementById('plat-inclina');
    const esq = inclina && inclina.parentElement;
    if (inclina && esq && !reduz && window.matchMedia('(pointer: fine)').matches) {
      let quadro = 0;
      esq.addEventListener('pointermove', (e) => {
        if (e.buttons) return; // arrastando o disco: não inclina
        cancelAnimationFrame(quadro);
        quadro = requestAnimationFrame(() => {
          const r = inclina.getBoundingClientRect();
          const nx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          const ny = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
          inclina.classList.add('is-movendo');
          inclina.style.setProperty('--ry', ((nx - 0.5) * 14).toFixed(2) + 'deg');
          inclina.style.setProperty('--rx', ((0.5 - ny) * 10).toFixed(2) + 'deg');
          inclina.style.setProperty('--bx', (nx * 100).toFixed(1) + '%');
          inclina.style.setProperty('--by', (ny * 100).toFixed(1) + '%');
        });
      });
      esq.addEventListener('pointerleave', () => {
        cancelAnimationFrame(quadro);
        inclina.classList.remove('is-movendo');
        inclina.style.setProperty('--rx', '0deg');
        inclina.style.setProperty('--ry', '0deg');
        inclina.style.setProperty('--bx', '30%');
        inclina.style.setProperty('--by', '20%');
      });
    }

    vestir(0);
    posicionar(0, false);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => {
        if (en.some((x) => x.isIntersecting)) { dica(); io.disconnect(); }
      }, { rootMargin: '0px 0px -30% 0px' });
      io.observe(mesa);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
