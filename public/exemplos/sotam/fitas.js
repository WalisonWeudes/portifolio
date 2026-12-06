/* ==========================================================================
   TRAJETÓRIA — fitas cassete na prateleira e toca-fitas
   Clicar numa fita coloca ela no toca-fitas e mostra foto + texto à esquerda.
   ========================================================================== */
(function () {
  'use strict';

  function init() {
    const raiz = document.getElementById('fitas');
    if (!raiz) return;

    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gsap = !reduz && window.gsap ? window.gsap : null;
    const el = (id) => document.getElementById(id);

    const fitas = Array.from(raiz.querySelectorAll('.fita'));
    const painel = el('fitas-painel');
    const foto = el('fitas-foto');
    const ano = el('fitas-ano');
    const titulo = el('fitas-titulo');
    const desc = el('fitas-desc');
    const contagem = el('fitas-contagem');
    const deck = el('deck');
    const deckFita = el('deck-fita');
    const deckFoto = el('deck-foto');
    const deckAno = el('deck-ano');
    const contador = el('deck-contador');
    const btnPlay = el('deck-play');
    const btnAnt = el('deck-ant');
    const btnProx = el('deck-prox');
    const textos = [ano, titulo, desc, contagem];

    let atual = 0;
    let tocando = false;
    let timer = null;
    let giroTimer = null;
    let tl = null;

    function rodarCarreteis(ms) {
      deck.classList.add('is-rodando');
      window.clearTimeout(giroTimer);
      if (!tocando) giroTimer = window.setTimeout(() => deck.classList.remove('is-rodando'), ms);
    }

    function preencher(i) {
      const f = fitas[i].dataset;
      foto.src = f.foto;
      foto.alt = f.alt;
      ano.textContent = f.ano;
      titulo.textContent = f.titulo;
      desc.textContent = f.desc;
      contagem.textContent = 'Fita ' + (i + 1) + ' de ' + fitas.length;
      painel.setAttribute('aria-labelledby', fitas[i].id);
      deckFita.style.setProperty('--corpo', fitas[i].style.getPropertyValue('--corpo'));
      deckFita.style.setProperty('--rotulo-fita', fitas[i].style.getPropertyValue('--rotulo-fita'));
      deckFoto.src = fitas[i].querySelector('.fita__foto').src;
      deckAno.textContent = f.ano;
      contador.innerHTML = f.ano.split('').map((d) => '<i>' + d + '</i>').join('');
    }

    function escolher(i, foco) {
      i = (i + fitas.length) % fitas.length;
      if (i === atual && !foco) return;
      atual = i;
      fitas.forEach((b, j) => {
        b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        b.tabIndex = j === i ? 0 : -1;
      });
      if (foco) fitas[i].focus();
      // mantém a fita escolhida visível na prateleira (celular rola de lado)
      const prat = fitas[i].parentElement;
      const alvo = fitas[i].offsetLeft - (prat.clientWidth - fitas[i].offsetWidth) / 2;
      prat.scrollTo({ left: alvo, behavior: reduz ? 'auto' : 'smooth' });

      if (!gsap) { preencher(i); rodarCarreteis(1200); return; }
      if (tl) tl.kill();
      // ejeta a fita do deck, troca, encaixa a nova; o painel troca junto
      tl = gsap.timeline()
        .to(deckFita, { yPercent: -18, opacity: 0, duration: 0.22, ease: 'power2.in' }, 0)
        .to(textos, { y: 8, opacity: 0, duration: 0.2, stagger: 0.02, ease: 'power2.in' }, 0)
        .to(foto, { opacity: 0, scale: 1.03, duration: 0.25, ease: 'power2.in' }, 0)
        .add(() => preencher(i))
        .fromTo(deckFita, { yPercent: 22, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' })
        .add(() => rodarCarreteis(1400), '-=0.1')
        .to(foto, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, '<')
        .to(textos, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' }, '<');
    }

    function agendar() {
      window.clearInterval(timer);
      if (tocando) timer = window.setInterval(() => escolher(atual + 1), 5200);
    }

    function alternar() {
      tocando = !tocando;
      btnPlay.setAttribute('aria-pressed', String(tocando));
      btnPlay.setAttribute('aria-label', tocando ? 'Pausar a trajetória' : 'Tocar a trajetória ano a ano');
      btnPlay.querySelector('span').textContent = tocando ? '❚❚' : '▶';
      deck.classList.toggle('is-tocando', tocando);
      if (tocando) { deck.classList.add('is-rodando'); escolher(atual + 1); }
      else deck.classList.remove('is-rodando');
      agendar();
    }

    fitas.forEach((b, i) => {
      b.addEventListener('click', () => { escolher(i); agendar(); });
      b.addEventListener('keydown', (e) => {
        const mapa = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        if (e.key in mapa) { e.preventDefault(); escolher(i + mapa[e.key], true); agendar(); }
        else if (e.key === 'Home') { e.preventDefault(); escolher(0, true); }
        else if (e.key === 'End') { e.preventDefault(); escolher(fitas.length - 1, true); }
      });
    });
    btnPlay.addEventListener('click', alternar);
    btnAnt.addEventListener('click', () => { escolher(atual - 1); agendar(); });
    btnProx.addEventListener('click', () => { escolher(atual + 1); agendar(); });

    // sai da tela: para de tocar sozinho
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => {
        if (!en[0].isIntersecting && tocando) alternar();
      }).observe(raiz);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
