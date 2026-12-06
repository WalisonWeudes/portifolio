/* TV de tubo: videoclipes oficiais do Sotam rodando no mudo, com troca de canal. */
(function () {
  'use strict';

  // vídeos do canal oficial youtube.com/@Sotam
  const CANAIS = [
    { id: 'GUjRr5kBMJE', titulo: 'Bola Outro', meta: 'Direção: Guilherme Nunes (FTM Films) · KZN Records' },
    { id: '39ysjP_vr3g', titulo: 'Caminhos', meta: 'Part. DaLua · KZN Records' }
  ];

  function init() {
    const tela = document.getElementById('tv-tela');
    if (!tela) return;
    const video = document.getElementById('tv-video');
    const chiado = document.getElementById('tv-chiado');
    const canalEl = document.getElementById('tv-canal');
    const tituloEl = document.getElementById('tv-titulo');
    const metaEl = document.getElementById('tv-meta');
    const yt = document.getElementById('tv-yt');
    const aviso = document.getElementById('tv-aviso');
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let atual = 0;
    let ligada = false;

    function src(id) {
      // sem loop/playlist: o reinício é feito pela API, escondido atrás do chiado
      return 'https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&mute=1&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&disablekb=1&fs=0' +
        '&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    }

    // API do YouTube: carrega uma vez só
    let apiPronta = null;
    function carregaApi() {
      if (apiPronta) return apiPronta;
      apiPronta = new Promise((resolve) => {
        if (window.YT && window.YT.Player) return resolve(window.YT);
        const anterior = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { if (anterior) anterior(); resolve(window.YT); };
        const sc = document.createElement('script');
        sc.src = 'https://www.youtube.com/iframe_api';
        sc.async = true;
        sc.onerror = () => resolve(null);
        document.head.appendChild(sc);
      });
      return apiPronta;
    }

    // o player do YouTube mostra botões (voltar/pausa/avançar) nos primeiros segundos
    // de cada reprodução: o vídeo só aparece depois que eles somem
    const ESPERA_BOTOES = 3400;
    let player = null;
    let revelar = 0;
    let geracao = 0;

    function esconde() {
      clearTimeout(revelar);
      video.classList.add('is-oculto');
      chiadoContinuo(true);
    }
    function mostraDepois(ms) {
      clearTimeout(revelar);
      revelar = setTimeout(() => {
        video.classList.remove('is-oculto');
        chiadoContinuo(false);
      }, ms);
    }

    function sintonizar(i) {
      const c = CANAIS[i];
      atual = i;
      const minha = ++geracao;
      if (player && player.destroy) { try { player.destroy(); } catch (e) {} }
      player = null;
      video.innerHTML = '';
      esconde();
      const f = document.createElement('iframe');
      f.src = src(c.id);
      f.title = 'Videoclipe ' + c.titulo + ' — Sotam (sem som)';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.tabIndex = -1;
      f.loading = 'eager';
      video.appendChild(f);
      canalEl.textContent = 'CH ' + String(i + 1).padStart(2, '0');
      tituloEl.textContent = c.titulo;
      metaEl.textContent = c.meta;
      yt.href = 'https://www.youtube.com/watch?v=' + c.id;
      yt.setAttribute('aria-label', 'Assistir ' + c.titulo + ' com som no YouTube (abre em nova aba)');

      // se a API não responder, mostra o vídeo assim mesmo
      const reserva = setTimeout(() => { if (minha === geracao && !player) mostraDepois(0); }, 8000);
      carregaApi().then((YT) => {
        if (minha !== geracao) return;
        if (!YT) { clearTimeout(reserva); mostraDepois(ESPERA_BOTOES); return; }
        player = new YT.Player(f, {
          events: {
            onStateChange(ev) {
              if (minha !== geracao) return;
              const E = YT.PlayerState;
              if (ev.data === E.PLAYING) {
                clearTimeout(reserva);
                if (video.classList.contains('is-oculto')) mostraDepois(ESPERA_BOTOES);
              } else if (ev.data === E.ENDED) {
                esconde();
                ev.target.seekTo(0, true);
                ev.target.playVideo();
              } else if (ev.data === E.PAUSED) {
                esconde();
                ev.target.playVideo();
              } else if (ev.data === E.BUFFERING) {
                // segue escondido se ainda não apareceu
              }
            }
          }
        });
      });
    }

    // chiado (estática) desenhado num canvas pequeno e esticado
    const ctx = chiado.getContext('2d');
    chiado.width = 160;
    chiado.height = 100;
    function estatica(ms) {
      if (reduz) return Promise.resolve();
      tela.classList.add('is-chiando');
      const img = ctx.createImageData(chiado.width, chiado.height);
      const fim = performance.now() + ms;
      return new Promise((resolve) => {
        (function quadro() {
          for (let p = 0; p < img.data.length; p += 4) {
            const v = Math.random() * 255;
            img.data[p] = img.data[p + 1] = img.data[p + 2] = v;
            img.data[p + 3] = 255;
          }
          ctx.putImageData(img, 0, 0);
          if (performance.now() < fim) setTimeout(quadro, 40);
          else { tela.classList.remove('is-chiando'); resolve(); }
        })();
      });
    }

    // chiado em loop enquanto o vídeo está escondido (com reduced-motion fica só a tela escura)
    let chiando = false;
    function chiadoContinuo(liga) {
      if (reduz) return;
      if (!liga) { chiando = false; tela.classList.remove('is-chiando'); return; }
      if (chiando) return;
      chiando = true;
      tela.classList.add('is-chiando');
      const img = ctx.createImageData(chiado.width, chiado.height);
      (function quadro() {
        if (!chiando) return;
        for (let p = 0; p < img.data.length; p += 4) {
          const v = Math.random() * 255;
          img.data[p] = img.data[p + 1] = img.data[p + 2] = v;
          img.data[p + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
        setTimeout(quadro, 60);
      })();
    }

    function trocar(passo) {
      const i = (atual + passo + CANAIS.length) % CANAIS.length;
      sintonizar(i);
      estatica(450);
      aviso.textContent = 'Canal ' + (i + 1) + ': ' + CANAIS[i].titulo;
    }

    document.getElementById('tv-prox').addEventListener('click', () => trocar(1));
    document.getElementById('tv-ant').addEventListener('click', () => trocar(-1));

    // só liga (e só carrega o YouTube) quando a TV chega perto da tela
    function ligar() {
      if (ligada) return;
      ligada = true;
      sintonizar(atual);
      if (reduz) return;
      tela.classList.remove('is-desligada');
      tela.classList.add('is-ligando');
      estatica(700);
    }

    if (!reduz) tela.classList.add('is-desligada');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entradas) => {
        if (entradas.some((e) => e.isIntersecting)) { ligar(); io.disconnect(); }
      }, { rootMargin: '0px 0px -25% 0px' });
      io.observe(tela);
    } else {
      ligar();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
