/* ==========================================================================
   VITROLA — discografia tocável com prévias de 30 s (API pública do Deezer)
   ========================================================================== */
(function () {
  'use strict';

  const VOZES = ['Murica', 'Matheus Muniz', 'Yngrid', 'Carla Sol', 'OLIVIA', 'Vivi', 'Budah', 'Nathi', 'Elana Dara', 'NandaTsunami', 'brandu'];

  // Dados dos lançamentos (Deezer, dez/2026). Prévias são buscadas na hora pelo id da faixa.
  const DISCOS = [
    {
      id: 1062156422, capa: 'img/capas/fiquei-o-tempo-que-precisei.webp',
      titulo: 'Fiquei o Tempo que Precisei', tipo: 'EP', data: '10 set 2026',
      texto: 'A resposta ao EP de 2025: do "fique" ao "fiquei". Produção de Rob e Felipe Phyre e um clipe único em plano-sequência de 13 minutos.',
      faixas: [
        [4243699732, 'Epitáfio de um ex apaixonado', 181, ['Murica']],
        [4243699742, 'Indecisão', 158, ['Matheus Muniz']],
        [4243699752, 'O ato de nascer de novo', 132, ['Yngrid']],
        [4243699762, 'Melhor de mim', 153, ['Carla Sol']],
        [4243699772, 'Céu Laranja', 158, ['Matheus Muniz']]
      ]
    },
    {
      id: 917747791, capa: 'img/capas/ate-o-proximo-carnaval-3.webp',
      titulo: 'Até o Próximo Carnaval, Vol. 3', tipo: 'Álbum', data: '12 fev 2026',
      texto: 'O volume de carnaval que deu nome à turnê: é aqui que está "Bloco dos Apaixonados", com Carla Sol.',
      faixas: [
        [3840458671, 'Obrigado Boémia', 93, ['Matheus Muniz']],
        [3840458681, 'Bloco dos Apaixonados', 162, ['Carla Sol']],
        [3840458691, 'Cura', 161, ['Yngrid']],
        [3840458701, 'Biquíni', 173, ['OLIVIA']],
        [3840458711, 'Faz Parte', 139, ['Vivi', 'Matheus Muniz']],
        [3840458721, 'Nosso Carnaval', 178, ['Budah']],
        [3840458731, 'Depois do Meio Dia', 157, ['Nathi']]
      ]
    },
    {
      id: 854011412, capa: 'img/capas/sinceramente.webp',
      titulo: 'Sinceramente', tipo: 'Single', data: '13 nov 2025',
      texto: 'Single lançado entre os dois EPs, mantendo o clima de fim de ciclo.',
      faixas: [[3648678002, 'Sinceramente', 150, []]]
    },
    {
      id: 813001791, capa: 'img/capas/fique-o-tempo-que-precisar.webp',
      titulo: 'Fique o Tempo que Precisar', tipo: 'EP', data: '16 set 2025',
      texto: 'O EP de "Foi Assim", que passou mais de 200 dias no Top 200 do Spotify Brasil.',
      faixas: [
        [3532639091, '2h30', 134, []],
        [3532639101, 'Giz', 152, []],
        [3532639111, 'Foi assim', 147, []]
      ]
    },
    {
      id: 768723601, capa: 'img/capas/nos-tornamos-estranhos.webp',
      titulo: 'Nos Tornamos Estranhos', tipo: 'Álbum', data: '25 jun 2025',
      texto: 'Oito faixas curtas e diretas, de "amor eu nunca vi" a "nós".',
      faixas: [
        [3403187701, 'amor eu nunca vi', 95, []],
        [3403187711, 'sintomas de saudade', 93, ['Elana Dara']],
        [3403187721, 'TAPC', 117, ['Matheus Muniz', 'Carla Sol']],
        [3403187731, 'sobre você', 124, ['Carla Sol']],
        [3403187741, 'cara ruim', 90, []],
        [3403187751, 'tóxico freestyle', 119, ['NandaTsunami']],
        [3403187761, 'interlúdio Quarta-feira', 57, ['NandaTsunami']],
        [3403187771, 'nós', 120, ['OLIVIA', 'brandu']]
      ]
    },
    {
      id: 647753531, capa: 'img/capas/para-nunca-nos-tornarmos-estranhos.webp',
      titulo: 'Para Nunca nos Tornarmos Estranhos', tipo: 'Álbum', data: '10 out 2024',
      texto: 'O disco que abre a conversa continuada em "Nos Tornamos Estranhos".',
      faixas: [
        [3014611011, 'Salad Caesar', 91, []],
        [3014611021, 'Umas e Outras', 130, []],
        [3014611031, 'Nuvem', 130, []],
        [3014611041, 'Ainda', 101, []],
        [3014611051, 'Devolve Meu Sono', 142, []],
        [3014611061, 'DM', 121, []],
        [3014611071, 'Meia Palavra, V. 1', 120, []]
      ]
    }
  ];

  const PREVIA = 30;
  const N_BARRAS = 64;

  const fmt = (s) => {
    s = Math.max(0, Math.floor(s));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  // busca a prévia via JSONP (a API do Deezer não libera CORS)
  const cachePrevia = new Map();
  const emAndamento = new Map();
  let seqJsonp = 0;
  function buscarPrevia(trackId) {
    if (cachePrevia.has(trackId)) return Promise.resolve(cachePrevia.get(trackId));
    if (emAndamento.has(trackId)) return emAndamento.get(trackId);
    const p = new Promise((resolve) => {
      const cb = '__vitrola_' + trackId + '_' + (++seqJsonp);
      const s = document.createElement('script');
      let pronto = false;
      const fim = (url, atrasado) => {
        if (pronto) return;
        pronto = true;
        emAndamento.delete(trackId);
        // se a resposta chegar depois do timeout, o callback ainda existe e não quebra
        if (atrasado) window[cb] = () => { delete window[cb]; };
        else delete window[cb];
        s.remove();
        if (url) cachePrevia.set(trackId, url);
        resolve(url || null);
      };
      const timeout = window.setTimeout(() => fim(null, true), 6000);
      window[cb] = (data) => {
        window.clearTimeout(timeout);
        fim(data && data.preview ? data.preview : null);
      };
      s.src = 'https://api.deezer.com/track/' + trackId + '?output=jsonp&callback=' + cb;
      s.onerror = () => { window.clearTimeout(timeout); fim(null); };
      document.head.appendChild(s);
    });
    emAndamento.set(trackId, p);
    return p;
  }

  function init() {
    const raiz = document.getElementById('vitrola');
    if (!raiz) return;

    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gsap = !reduz && window.gsap ? window.gsap : null;

    const el = (id) => document.getElementById(id);
    const listaFaixas = el('vitrola-faixas');
    const listaCapas = el('vitrola-capas');
    const disco = el('vitrola-disco');
    const selo = el('vitrola-selo');
    const titulo = el('vitrola-titulo');
    const meta = el('vitrola-meta');
    const texto = el('vitrola-texto');
    const ouvir = el('vitrola-ouvir');
    const capaGrande = el('vitrola-capa');
    const btnPlay = el('vitrola-play');
    const btnAnt = el('vitrola-ant');
    const btnProx = el('vitrola-prox');
    const onda = el('vitrola-onda');
    const tempo = el('vitrola-tempo');
    const agora = el('vitrola-agora');
    const aviso = el('vitrola-aviso');
    const bracoEl = el('vitrola-braco');
    const prato = raiz.querySelector('.vitrola__prato');

    const audio = new Audio();
    audio.preload = 'none';

    let discoAtual = 0;
    let faixaAtual = -1;
    let tocando = false;
    let simulado = false; // quando a prévia não carrega, a barra anda sozinha
    let tSim = 0;
    let timerSim = null;
    let pedido = 0;
    let levantada = true; // agulha fora do disco
    let trocando = false; // disco sendo trocado: agulha sobe

    // capas
    DISCOS.forEach((d, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'vitrola__capa-btn';
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', d.tipo + ' ' + d.titulo + ', ' + d.data);
      b.dataset.cursor = 'ver';
      b.innerHTML = '<img src="' + d.capa + '" alt="" width="120" height="120" loading="lazy">';
      b.addEventListener('click', () => trocarDisco(i, false));
      listaCapas.appendChild(b);
    });

    // onda (alturas fixas por faixa, só visual)
    const barras = [];
    for (let i = 0; i < N_BARRAS; i++) {
      const s = document.createElement('span');
      onda.appendChild(s);
      barras.push(s);
    }
    function desenharOnda(semente) {
      let x = semente % 2147483647;
      barras.forEach((b, i) => {
        x = (x * 16807) % 2147483647;
        const envelope = 0.45 + 0.55 * Math.sin((i / N_BARRAS) * Math.PI);
        b.style.setProperty('--h', (0.18 + (x / 2147483647) * 0.82 * envelope).toFixed(3));
      });
    }

    function anunciar(msg) { if (aviso) aviso.textContent = msg; }

    function montarFaixas() {
      const d = DISCOS[discoAtual];
      listaFaixas.innerHTML = '';
      d.faixas.forEach(([id, nome, dur, feat], i) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'vitrola__faixa';
        b.dataset.cursor = 'tocar';
        b.setAttribute('aria-pressed', 'false');
        const featTxt = feat.length ? 'feat. ' + feat.join(', ') : 'Sotam';
        b.setAttribute('aria-label', 'Tocar prévia: ' + nome + (feat.length ? ', com ' + feat.join(' e ') : ''));
        // cada faixa é uma capa de vinil em pé dentro do caixote, levemente torta
        b.style.setProperty('--capa', 'url("' + d.capa + '")');
        b.style.setProperty('--torto', (((i * 37) % 7) - 3) * 0.35 + 'deg');
        b.style.setProperty('--desvio', (((i * 53) % 5) - 2) * 2 + 'px');
        b.innerHTML =
          '<span class="vitrola__vinil" aria-hidden="true"></span>' +
          '<span class="vitrola__face" aria-hidden="true"></span>' +
          '<span class="vitrola__etiqueta">' +
          '<span class="vitrola__num">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="vitrola__nome"><strong>' + nome + '</strong><small>' + featTxt + '</small></span>' +
          '<span class="vitrola__eq" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="vitrola__dur">' + fmt(dur) + '</span>' +
          '</span>';
        b.addEventListener('click', () => {
          if (i === faixaAtual) alternar();
          else tocarFaixa(i);
        });
        li.appendChild(b);
        listaFaixas.appendChild(li);
      });
      if (gsap) gsap.from(listaFaixas.children, { y: 40, opacity: 0, stagger: 0.06, duration: 0.55, ease: 'power3.out', clearProps: 'all' });
    }

    function preencherInfo() {
      const d = DISCOS[discoAtual];
      titulo.textContent = d.titulo;
      meta.textContent = d.tipo + ' · ' + d.data + ' · ' + d.faixas.length + (d.faixas.length > 1 ? ' faixas' : ' faixa');
      texto.textContent = d.texto;
      ouvir.href = 'https://www.deezer.com/album/' + d.id;
      capaGrande.src = d.capa;
      capaGrande.alt = 'Capa de ' + d.titulo + ', de Sotam';
      selo.src = d.capa;
      Array.from(listaCapas.children).forEach((b, i) => {
        b.classList.toggle('is-active', i === discoAtual);
        b.setAttribute('aria-pressed', i === discoAtual ? 'true' : 'false');
      });
    }

    let tlDisco = null;
    function trocarDisco(i, tocarDepois) {
      if (i === discoAtual && !tocarDepois) return;
      pedido++;
      if (tlDisco) tlDisco.kill();
      if (tlPrato) { tlPrato.kill(); tlPrato = null; trocando = false; }
      parar(true);
      discoAtual = i;
      faixaAtual = -1;
      atualizarUI();
      const aplicar = () => {
        preencherInfo();
        montarFaixas();
        desenharOnda(DISCOS[i].id);
        atualizarUI();
      };
      if (gsap) {
        tlDisco = gsap.timeline()
          .to(disco, { xPercent: 70, opacity: 0, duration: 0.35, ease: 'power2.in' })
          .to('.vitrola__info-corpo', { y: 10, opacity: 0, duration: 0.2 }, 0)
          .add(aplicar)
          .fromTo(disco, { xPercent: 70, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out' })
          .to('.vitrola__info-corpo', { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }, '<');
      } else {
        aplicar();
      }
      // toca no mesmo gesto do usuário (evita bloqueio de autoplay no celular)
      if (tocarDepois) tocarFaixa(0);
      anunciar('Disco selecionado: ' + DISCOS[i].titulo);
    }

    function pararSim() {
      if (timerSim) { window.clearInterval(timerSim); timerSim = null; }
    }

    function parar(zerar) {
      audio.pause();
      pararSim();
      tocando = false;
      if (zerar) { tSim = 0; try { audio.currentTime = 0; } catch (e) { /* sem mídia */ } }
    }

    function posicao() { return simulado ? tSim : (audio.currentTime || 0); }

    function atualizarUI() {
      const d = DISCOS[discoAtual];
      raiz.classList.toggle('is-playing', tocando);
      raiz.classList.toggle('has-track', faixaAtual >= 0);
      Array.from(listaFaixas.querySelectorAll('.vitrola__faixa')).forEach((b, i) => {
        b.classList.toggle('is-active', i === faixaAtual);
        b.classList.toggle('is-playing', i === faixaAtual && tocando);
        b.setAttribute('aria-pressed', i === faixaAtual && tocando ? 'true' : 'false');
      });
      btnPlay.setAttribute('aria-label', tocando ? 'Pausar prévia' : 'Tocar prévia');
      const f = d.faixas[Math.max(0, faixaAtual)];
      agora.textContent = faixaAtual >= 0 ? f[1] : 'Escolha uma faixa';
      progresso();
    }

    function progresso() {
      const p = Math.min(1, posicao() / PREVIA);
      const corte = Math.round(p * N_BARRAS);
      barras.forEach((b, i) => b.classList.toggle('is-on', i < corte));
      tempo.textContent = fmt(posicao()) + ' / ' + fmt(PREVIA);
      onda.setAttribute('aria-valuenow', String(Math.round(p * 100)));
      onda.setAttribute('aria-valuetext', fmt(posicao()) + ' de ' + fmt(PREVIA));
      raiz.style.setProperty('--progresso', p.toFixed(3));
      if (bracoEl) {
        bracoEl.setAttribute('aria-valuenow', String(Math.round(p * 100)));
        bracoEl.setAttribute('aria-valuetext', faixaAtual < 0 || levantada ? 'Agulha levantada' : 'Agulha no disco, ' + fmt(posicao()) + ' de ' + fmt(PREVIA));
      }
    }

    async function tocarFaixa(i, inicio) {
      inicio = Math.max(0, Math.min(PREVIA - 1, inicio || 0));
      const d = DISCOS[discoAtual];
      const f = d.faixas[i];
      if (!f) return;
      const trocar = Boolean(gsap) && i !== faixaAtual; // tirou outro disco do caixote: troca no prato
      parar(true);
      faixaAtual = i;
      tocando = true;
      levantada = false;
      simulado = false;
      tSim = inicio;
      if (el('vitrola-sem-previa')) el('vitrola-sem-previa').hidden = true;
      atualizarUI();
      anunciar('Tocando prévia: ' + f[1]);
      const meu = ++pedido;
      const pedidoUrl = buscarPrevia(f[0]);
      if (trocar) await trocarDiscoNoPrato(d.capa);
      const url = await pedidoUrl;
      if (meu !== pedido || !tocando) return;
      if (url) {
        audio.src = url;
        carregada = f[0];
        if (onMeta) audio.removeEventListener('loadedmetadata', onMeta);
        onMeta = null;
        if (inicio) {
          onMeta = () => { onMeta = null; try { audio.currentTime = inicio; } catch (e) { /* ok */ } };
          audio.addEventListener('loadedmetadata', onMeta, { once: true });
        }
        try {
          await audio.play();
          return;
        } catch (e) {
          // pausado/arrastado durante o carregamento: não é falha da prévia
          if (meu !== pedido || !tocando || (e && e.name === 'AbortError')) return;
        }
      }
      if (meu !== pedido || !tocando) return;
      semPrevia();
    }

    // troca física do disco a cada faixa: agulha sobe, disco sai, outro entra
    let tlPrato = null, carregada = null, onMeta = null;
    function trocarDiscoNoPrato(capa) {
      if (tlPrato) tlPrato.kill();
      trocando = true;
      return new Promise((resolve) => {
        tlPrato = gsap.timeline({ onComplete: () => { trocando = false; tlPrato = null; resolve(); } })
          .to(disco, { xPercent: 115, yPercent: -12, rotate: 25, opacity: 0, duration: 0.42, ease: 'power2.in' }, 0.18)
          .add(() => { selo.src = capa; })
          .set(disco, { xPercent: -115, yPercent: 10, rotate: -25 })
          .to(disco, { xPercent: 0, yPercent: 0, rotate: 0, opacity: 1, duration: 0.55, ease: 'power3.out' })
          .to({}, { duration: 0.15 });
      });
    }

    // a prévia não carregou: para o prato e mostra o aviso com o link, sem fingir que toca
    const semPreviaEl = el('vitrola-sem-previa');
    const semPreviaLink = el('vitrola-sem-previa-link');
    function semPrevia() {
      parar(false);
      atualizarUI();
      if (semPreviaEl) {
        if (semPreviaLink) semPreviaLink.href = el('vitrola-ouvir').href;
        semPreviaEl.hidden = false;
      }
      anunciar('Prévia indisponível agora; ouça completo no Deezer.');
    }

    function iniciarSim() {
      pararSim();
      timerSim = window.setInterval(() => {
        if (!tocando) return;
        tSim += 0.25;
        if (tSim >= PREVIA) { proxima(); return; }
        progresso();
      }, 250);
    }

    function alternar() {
      if (faixaAtual < 0) { tocarFaixa(0); return; }
      if (tocando) {
        parar(false);
        anunciar('Pausado');
      } else {
        const id = DISCOS[discoAtual].faixas[faixaAtual][0];
        if (!simulado && carregada !== id) { tocarFaixa(faixaAtual, posicao()); return; }
        tocando = true;
        levantada = false;
        if (simulado) iniciarSim();
        else audio.play().catch(() => semPrevia());
        anunciar('Tocando');
      }
      atualizarUI();
    }

    function proxima() {
      const d = DISCOS[discoAtual];
      if (faixaAtual + 1 < d.faixas.length) tocarFaixa(faixaAtual + 1);
      else trocarDisco((discoAtual + 1) % DISCOS.length, true);
    }

    function anterior() {
      if (posicao() > 3 || faixaAtual <= 0) { tocarFaixa(Math.max(0, faixaAtual)); return; }
      tocarFaixa(faixaAtual - 1);
    }

    function irPara(p) {
      if (faixaAtual < 0) return;
      const t = Math.max(0, Math.min(PREVIA - 0.5, p * PREVIA));
      if (simulado) tSim = t;
      else try { audio.currentTime = t; } catch (e) { /* ainda carregando */ }
      progresso();
    }

    audio.addEventListener('timeupdate', progresso);
    audio.addEventListener('ended', proxima);

    btnPlay.addEventListener('click', alternar);
    const btnStart = el('vitrola-start');
    if (btnStart) btnStart.addEventListener('click', alternar);
    btnProx.addEventListener('click', () => (faixaAtual < 0 ? tocarFaixa(0) : proxima()));
    btnAnt.addEventListener('click', anterior);
    onda.addEventListener('click', (e) => {
      const r = onda.getBoundingClientRect();
      irPara((e.clientX - r.left) / r.width);
    });
    onda.addEventListener('keydown', (e) => {
      if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        irPara(e.key === 'Home' ? 0 : 1);
      } else if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        irPara((posicao() + (e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 5 : -5)) / PREVIA);
      }
    });

    /* ---------------- braço da agulha + disco (interação física) ----------------
       Tudo em unidades da largura do prato (W = 1), então funciona em qualquer tamanho.
       Braço: left 88%, top -6%, largura 28% do prato; SVG 120x330, pivô (88,32), agulha (51,300). */
    const K = 0.28 / 120;                         // svg -> prato
    const PIVO = { x: 0.88 + 88 * K, y: -0.06 + 32 * K };
    const V0 = { x: (51 - 88) * K, y: (300 - 32) * K };
    const CENTRO = { x: 0.5, y: 0.5 };
    const R_FORA = 0.44;                          // primeiro sulco (início da prévia)
    const R_DENTRO = 0.2;                         // perto do selo (fim da prévia)
    const RPM_GRAUS = 198;                        // 33⅓ rpm = 200°/s

    const rad = (g) => (g * Math.PI) / 180;
    function ponta(theta) {
      const c = Math.cos(rad(theta)), s = Math.sin(rad(theta));
      return { x: PIVO.x + V0.x * c - V0.y * s, y: PIVO.y + V0.x * s + V0.y * c };
    }
    const raio = (theta) => { const p = ponta(theta); return Math.hypot(p.x - CENTRO.x, p.y - CENTRO.y); };

    // tabela ângulo -> raio (o raio diminui enquanto o braço gira para dentro)
    const TAB = [];
    for (let t = 0; t <= 80; t += 0.2) TAB.push([t, raio(t)]);
    function anguloParaRaio(r) {
      for (let i = 1; i < TAB.length; i++) {
        const [t0, r0] = TAB[i - 1], [t1, r1] = TAB[i];
        if ((r0 - r) * (r1 - r) <= 0) return t0 + ((r - r0) / (r1 - r0 || 1)) * (t1 - t0);
        if (r1 > r0) break; // passou do ponto mais interno
      }
      return TAB[TAB.length - 1][0];
    }
    const ANG_FORA = anguloParaRaio(R_FORA);
    const ANG_DENTRO = anguloParaRaio(R_DENTRO);
    const anguloDoProgresso = (p) => ANG_FORA + (ANG_DENTRO - ANG_FORA) * Math.max(0, Math.min(1, p));
    const progressoDoAngulo = (a) => (a - ANG_FORA) / (ANG_DENTRO - ANG_FORA);

    let giro = 0;
    let anguloBraco = 0;
    let arrastando = false;
    let anguloArrasto = 0;
    let girandoMao = false;
    let ultimo = performance.now();

    function noPrato(e) {
      const r = prato.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
    }

    function loop() {
      const agoraMs = performance.now();
      const dt = Math.min(0.1, (agoraMs - ultimo) / 1000);
      ultimo = agoraMs;
      if (tocando && !girandoMao && !reduz) giro = (giro + dt * RPM_GRAUS) % 360;
      selo.style.setProperty('--giro', giro.toFixed(2) + 'deg');

      let alvo;
      if (arrastando) alvo = anguloArrasto;
      else if (faixaAtual < 0 || levantada || trocando) alvo = 0;
      else alvo = anguloDoProgresso(posicao() / PREVIA);
      anguloBraco = arrastando || reduz ? alvo : anguloBraco + (alvo - anguloBraco) * Math.min(1, dt * 5);
      bracoEl.style.setProperty('--braco', anguloBraco.toFixed(2) + 'deg');
    }
    if (window.gsap) window.gsap.ticker.add(loop);
    else (function raf() { loop(); requestAnimationFrame(raf); })();

    function soltarAgulha(p) {
      p = Math.max(0, Math.min(0.97, p));
      if (faixaAtual < 0) { tocarFaixa(0, p * PREVIA); return; }
      levantada = false;
      irPara(p);
      if (!tocando) alternar();
      anunciar('Agulha no disco');
    }

    function levantarAgulha() {
      if (tocando) parar(false);
      levantada = true;
      atualizarUI();
      anunciar('Agulha levantada, prévia pausada');
    }

    // arrastar o braço
    let tocavaAntes = false;
    bracoEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      arrastando = true;
      anguloArrasto = anguloBraco;
      tocavaAntes = tocando;
      if (tocando) { audio.pause(); pararSim(); tocando = false; atualizarUI(); }
      bracoEl.classList.add('is-arrastando');
      try { bracoEl.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    });
    bracoEl.addEventListener('pointermove', (e) => {
      if (!arrastando) return;
      const q = noPrato(e);
      const phi = Math.atan2(q.y - PIVO.y, q.x - PIVO.x) - Math.atan2(V0.y, V0.x);
      let g = (phi * 180) / Math.PI;
      if (g > 180) g -= 360;
      if (g < -180) g += 360;
      anguloArrasto = Math.max(-4, Math.min(ANG_DENTRO + 2, g));
    });
    const fimArrasto = () => {
      if (!arrastando) return;
      arrastando = false;
      bracoEl.classList.remove('is-arrastando');
      if (raio(anguloArrasto) <= R_FORA + 0.02) soltarAgulha(progressoDoAngulo(anguloArrasto));
      else if (tocavaAntes || faixaAtual >= 0) levantarAgulha();
    };
    bracoEl.addEventListener('pointerup', fimArrasto);
    bracoEl.addEventListener('pointercancel', fimArrasto);

    bracoEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (faixaAtual >= 0 && !levantada && tocando) levantarAgulha();
        else soltarAgulha(faixaAtual >= 0 ? posicao() / PREVIA : 0);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        if (faixaAtual < 0 || levantada) return;
        const passo = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 2 : -2;
        irPara((posicao() + passo) / PREVIA);
      }
    });

    // girar o disco com a mão (scratch): 1 volta ≈ 1,8 s da prévia
    let angAnterior = 0, girado = 0, tocavaDisco = false;
    const angDisco = (e) => { const q = noPrato(e); return (Math.atan2(q.y - 0.5, q.x - 0.5) * 180) / Math.PI; };
    disco.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      girandoMao = true;
      girado = 0;
      angAnterior = angDisco(e);
      tocavaDisco = tocando;
      disco.classList.add('is-girando');
      try { disco.setPointerCapture(e.pointerId); } catch (err) { /* ok */ }
    });
    disco.addEventListener('pointermove', (e) => {
      if (!girandoMao) return;
      const a = angDisco(e);
      let d = a - angAnterior;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      angAnterior = a;
      girado += Math.abs(d);
      giro = (giro + d + 360) % 360;
      if (girado > 6 && tocando) { audio.pause(); pararSim(); tocando = false; atualizarUI(); }
      if (faixaAtual >= 0 && !levantada && girado > 6) irPara((posicao() + d / RPM_GRAUS) / PREVIA);
    });
    const fimGiro = () => {
      if (!girandoMao) return;
      girandoMao = false;
      disco.classList.remove('is-girando');
      if (girado <= 6) { alternar(); return; }          // foi um clique: toca/pausa
      if (tocavaDisco) alternar();                       // retoma de onde parou
    };
    disco.addEventListener('pointerup', fimGiro);
    disco.addEventListener('pointercancel', () => {
      if (!girandoMao) return;
      girandoMao = false;
      disco.classList.remove('is-girando');
      if (tocavaDisco && !tocando) alternar();
    });


    // capas da Discografia: tocam o disco aqui na vitrola
    document.querySelectorAll('.disco-card__capa[data-disco]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = Number(b.dataset.disco);
        if (!DISCOS[i]) return;
        const link = document.querySelector('.site-nav a[href="#lancamento"], a[href="#lancamento"]');
        if (link) link.click(); else raiz.scrollIntoView({ behavior: 'smooth' });
        trocarDisco(i, true);
      });
    });

    // começa com o EP novo
    preencherInfo();
    montarFaixas();
    desenharOnda(DISCOS[0].id);
    atualizarUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
