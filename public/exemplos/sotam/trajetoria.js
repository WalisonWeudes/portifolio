/* ==========================================================================
   TRAJETÓRIA — capítulos em tela cheia com colagem
   Desktop (>= 900px): pin + scrub no ScrollTrigger com revelação suave.
   Celular (< 900px) e movimento reduzido: capítulos empilhados sem pin.
   ========================================================================== */
(function () {
  'use strict';

  function init() {
    const palco = document.getElementById('trajetoria-palco');
    if (!palco) return;

    const capitulos = Array.from(palco.querySelectorAll('.trj__cap'));
    const botoes = Array.from(palco.querySelectorAll('.trj__ano-btn'));
    const listaAnos = palco.querySelector('.trj__anos');
    const barra = document.getElementById('trajetoria-barra');
    const contagem = document.getElementById('trajetoria-contagem');
    const aviso = document.getElementById('trajetoria-aviso');
    if (!capitulos.length) return;

    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gsap = window.gsap || null;
    const ScrollTrigger = window.ScrollTrigger || null;
    const total = capitulos.length;

    let atual = 0;
    let stPin = null;
    let posicoes = capitulos.map((_, i) => (total > 1 ? i / (total - 1) : 0));

    function formatar(n) {
      return String(n).padStart(2, '0');
    }

    function centralizarBotao(i) {
      if (!listaAnos || !botoes[i]) return;
      if (listaAnos.scrollWidth <= listaAnos.clientWidth + 2) return;
      const b = botoes[i];
      const alvo = b.offsetLeft - (listaAnos.clientWidth - b.offsetWidth) / 2;
      listaAnos.scrollTo({ left: Math.max(0, alvo), behavior: reduz ? 'auto' : 'smooth' });
    }

    function atualizarBarra(f) {
      if (!barra) return;
      const clamped = Math.max(0, Math.min(1, f));
      const escala = (1 / total) + clamped * ((total - 1) / total);
      barra.style.transform = 'scaleX(' + escala.toFixed(4) + ')';
    }

    function marcarAtivo(i, anunciar) {
      i = Math.max(0, Math.min(total - 1, i));
      const mudou = i !== atual;
      atual = i;

      capitulos.forEach((cap, j) => {
        cap.classList.toggle('is-ativo', j === i);
      });

      botoes.forEach((b, j) => {
        const ativo = j === i;
        b.classList.toggle('is-ativo', ativo);
        if (ativo) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });

      if (contagem) {
        contagem.textContent = formatar(i + 1) + ' / ' + formatar(total);
      }

      if (mudou) centralizarBotao(i);

      if (anunciar && aviso) {
        const tit = capitulos[i].querySelector('.trj__titulo');
        const ano = capitulos[i].dataset.ano || '';
        aviso.textContent = 'Capítulo ' + (i + 1) + ' de ' + total + ': ' + ano + (tit ? ' — ' + tit.textContent : '');
      }
    }

    function irParaCapitulo(i) {
      i = Math.max(0, Math.min(total - 1, i));
      marcarAtivo(i, true);

      if (stPin) {
        const p = posicoes[i] || 0;
        const destinoY = stPin.start + p * (stPin.end - stPin.start);
        if (window.lenis && typeof window.lenis.scrollTo === 'function') {
          window.lenis.start();
          window.lenis.scrollTo(destinoY, { duration: 1.05 });
        } else {
          window.scrollTo({ top: destinoY, behavior: reduz ? 'auto' : 'smooth' });
        }
        return;
      }

      const alvo = capitulos[i];
      if (!alvo) return;
      if (window.lenis && typeof window.lenis.scrollTo === 'function' && !reduz) {
        window.lenis.start();
        window.lenis.scrollTo(alvo, { offset: 0, duration: 0.9 });
      } else {
        alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
      }
    }

    // Navegação por clique e teclado na lista de anos
    botoes.forEach((btn, i) => {
      btn.addEventListener('click', () => irParaCapitulo(i));
      btn.addEventListener('keydown', (e) => {
        const mapa = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        if (e.key in mapa) {
          e.preventDefault();
          const prox = (i + mapa[e.key] + total) % total;
          botoes[prox].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          botoes[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          botoes[total - 1].focus();
        }
      });
    });

    // Observadores para modo empilhado (celular, movimento reduzido ou sem GSAP)
    function montarEmpilhado(animarEntrada) {
      let obsAtivo = null;
      let obsEntrada = null;

      if (animarEntrada) {
        palco.classList.add('trj--mobile');
        capitulos[0].classList.add('is-visivel');
      }

      if ('IntersectionObserver' in window) {
        obsAtivo = new IntersectionObserver(
          (entradas) => {
            entradas.forEach((en) => {
              if (!en.isIntersecting) return;
              const idx = capitulos.indexOf(en.target);
              if (idx !== -1) {
                marcarAtivo(idx, false);
                atualizarBarra(total > 1 ? idx / (total - 1) : 1);
              }
            });
          },
          { rootMargin: '-40% 0px -40% 0px', threshold: 0.01 }
        );

        capitulos.forEach((cap) => obsAtivo.observe(cap));

        if (animarEntrada) {
          obsEntrada = new IntersectionObserver(
            (entradas) => {
              entradas.forEach((en) => {
                if (en.isIntersecting) {
                  en.target.classList.add('is-visivel');
                  obsEntrada.unobserve(en.target);
                }
              });
            },
            { threshold: 0.2 }
          );
          capitulos.forEach((cap) => obsEntrada.observe(cap));
        }
      } else if (animarEntrada) {
        capitulos.forEach((cap) => cap.classList.add('is-visivel'));
      }

      return function limpar() {
        palco.classList.remove('trj--mobile');
        capitulos.forEach((cap) => cap.classList.remove('is-visivel'));
        if (obsAtivo) obsAtivo.disconnect();
        if (obsEntrada) obsEntrada.disconnect();
      };
    }

    // Sem movimento ou sem GSAP/ScrollTrigger: mantém capítulos empilhados e estáticos
    if (reduz || !gsap || !ScrollTrigger) {
      montarEmpilhado(false);
      marcarAtivo(0, false);
      atualizarBarra(0);
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop (>= 900px): tela cheia fixada com pin + scrub
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      palco.classList.add('is-pin');

      const fundos = capitulos.map((c) => c.querySelector('.trj__fundo'));
      const fotosWrap = capitulos.map((c) => c.querySelector('.trj__foto-wrap'));
      const conteudos = capitulos.map((c) => c.querySelector('.trj__conteudo'));
      const colagens = capitulos.map((c) => Array.from(c.querySelectorAll('[data-colagem]')));

      // Guarda a rotação original definida no CSS de cada peça da colagem
      const rotacoes = colagens.map((itens) =>
        itens.map((el) => Number(gsap.getProperty(el, 'rotation')) || 0)
      );

      // Estado inicial: capítulo 1 visível; capítulos 2..8 prontos para revelar de baixo para cima
      gsap.set(fundos[0], { clipPath: 'inset(0% 0% 0% 0%)' });
      gsap.set(fotosWrap[0], { scale: 1 });
      gsap.set(conteudos[0], { opacity: 1, y: 0 });
      colagens[0].forEach((el, k) => {
        gsap.set(el, { opacity: 1, scale: 1, y: 0, rotation: rotacoes[0][k] });
      });

      for (let i = 1; i < total; i++) {
        gsap.set(fundos[i], { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set(fotosWrap[i], { scale: 1.12 });
        gsap.set(conteudos[i], { opacity: 0, y: 34 });
        colagens[i].forEach((el, k) => {
          const desvio = k % 2 === 0 ? -7 : 7;
          gsap.set(el, { opacity: 0, scale: 1.15, y: 28, rotation: rotacoes[i][k] + desvio });
        });
      }

      const PASSO = 1.25;
      const tl = gsap.timeline({
        defaults: { overwrite: false },
        scrollTrigger: {
          trigger: palco,
          start: 'top top',
          end: () => '+=' + Math.round((total - 1) * window.innerHeight),
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            atualizarBarra(self.progress);
            let maisProximo = 0;
            let menorDist = Infinity;
            for (let j = 0; j < posicoes.length; j++) {
              const d = Math.abs(self.progress - posicoes[j]);
              if (d < menorDist) {
                menorDist = d;
                maisProximo = j;
              }
            }
            if (maisProximo !== atual) marcarAtivo(maisProximo, false);
          }
        }
      });

      tl.addLabel('cap-0', 0);

      for (let i = 1; i < total; i++) {
        const inicio = 0.2 + (i - 1) * PASSO;

        // Capítulo anterior sai suavemente
        tl.to(conteudos[i - 1], { opacity: 0, y: -28, duration: 0.36, ease: 'power2.in' }, inicio);
        tl.to(colagens[i - 1], { opacity: 0, y: -22, scale: 0.94, duration: 0.34, stagger: 0.025, ease: 'power2.in' }, inicio);
        tl.to(fotosWrap[i - 1], { scale: 1.07, duration: 0.72, ease: 'none' }, inicio);

        // Novo capítulo entra com revelação de baixo para cima + leve Ken Burns
        tl.to(fundos[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.68, ease: 'power2.inOut' }, inicio + 0.14);
        tl.to(fotosWrap[i], { scale: 1, duration: 0.95, ease: 'power2.out' }, inicio + 0.14);
        tl.to(conteudos[i], { opacity: 1, y: 0, duration: 0.46, ease: 'power3.out' }, inicio + 0.46);

        // Itens da colagem entram em sequência como se fossem colados no papel
        colagens[i].forEach((el, k) => {
          tl.to(
            el,
            {
              opacity: 1,
              scale: 1,
              y: 0,
              rotation: rotacoes[i][k],
              duration: 0.48,
              ease: 'back.out(1.25)'
            },
            inicio + 0.52 + k * 0.06
          );
        });

        tl.addLabel('cap-' + i, inicio + 1.08);
      }

      // Pequeno respiro no último capítulo antes de soltar o pin
      tl.to({}, { duration: 0.22 });

      const duracao = tl.duration() || 1;
      posicoes = capitulos.map((_, i) => (tl.labels['cap-' + i] || 0) / duracao);
      stPin = tl.scrollTrigger;

      marcarAtivo(0, false);
      atualizarBarra(0);

      return () => {
        stPin = null;
        palco.classList.remove('is-pin');
        tl.kill();
        gsap.set([...fundos, ...fotosWrap, ...conteudos], { clearProps: 'all' });
        colagens.forEach((itens) => gsap.set(itens, { clearProps: 'all' }));
        posicoes = capitulos.map((_, i) => (total > 1 ? i / (total - 1) : 0));
      };
    });

    // Celular (< 900px): sem pin, entrada suave ao aparecer
    mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
      const limpar = montarEmpilhado(true);
      marcarAtivo(0, false);
      atualizarBarra(0);
      return limpar;
    });

    // Recalcula gatilhos das seções abaixo (#discografia, #turne, #contato) após criar o pin
    ScrollTrigger.refresh();
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
