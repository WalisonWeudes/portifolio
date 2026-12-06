/* Efeitos gerais: preenchimento fluido nos botões e girassóis que saem do clique. */
(function () {
  'use strict';

  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EXTRA = '.sobre__pilula, .tv__btn, .filter-chip, .vitrola__ouvir';
  const ALVO = '.btn, .enche';

  function marcar() {
    document.querySelectorAll(EXTRA).forEach((el) => el.classList.add('enche'));
  }

  // o círculo nasce de onde o mouse entrou e volta para onde ele saiu
  function ponto(el, e) {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ex', (e.clientX - r.left) + 'px');
    el.style.setProperty('--ey', (e.clientY - r.top) + 'px');
    el.style.setProperty('--ed', (Math.hypot(r.width, r.height) * 2.2) + 'px');
  }
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest && e.target.closest(ALVO);
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    ponto(el, e);
  });
  document.addEventListener('pointerout', (e) => {
    const el = e.target.closest && e.target.closest(ALVO);
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    ponto(el, e);
  });
  // pelo teclado o preenchimento sai do centro
  document.addEventListener('focusin', (e) => {
    const el = e.target.closest && e.target.closest(ALVO);
    if (!el) return;
    el.style.removeProperty('--ex');
    el.style.removeProperty('--ey');
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ed', (Math.hypot(r.width, r.height) * 1.2) + 'px');
  });

  // girassolzinhos só nos gestos especiais: dar play, tirar um disco do caixote, virar a polaroid
  const CLICAVEL = '.hero__ctas .btn--orange, .vitrola__faixa, .vitrola__play, .vitrola__start, .sobre__virar';
  const img = new Image();
  img.src = 'img/girassol-a.webp';

  function explodir(x, y) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('img');
      s.src = img.src;
      s.alt = '';
      s.className = 'girassolzinho';
      s.setAttribute('aria-hidden', 'true');
      const tam = 14 + Math.random() * 14;
      s.style.width = tam + 'px';
      s.style.left = (x - tam / 2) + 'px';
      s.style.top = (y - tam / 2) + 'px';
      document.body.appendChild(s);
      const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.6;
      const dist = 40 + Math.random() * 45;
      const dx = Math.cos(ang) * dist;
      const dy = Math.sin(ang) * dist - 18;
      const giro = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 220);
      const anim = s.animate([
        { transform: 'translate(0, 0) scale(0.2) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx * 0.75}px, ${dy * 0.75}px) scale(1) rotate(${giro * 0.6}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy + 26}px) scale(0.6) rotate(${giro}deg)`, opacity: 0 }
      ], { duration: 750 + Math.random() * 250, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' });
      anim.onfinish = () => s.remove();
      setTimeout(() => s.remove(), 1500);
    }
  }

  document.addEventListener('pointerdown', (e) => {
    if (reduz || (e.button !== undefined && e.button !== 0)) return;
    const el = e.target.closest && e.target.closest(CLICAVEL);
    if (!el) return;
    explodir(e.clientX, e.clientY);
  }, true);
  // teclado (Enter/Espaço): sai do centro do elemento
  document.addEventListener('click', (e) => {
    if (reduz || e.detail !== 0) return;
    const el = e.target.closest && e.target.closest(CLICAVEL);
    if (!el) return;
    const r = el.getBoundingClientRect();
    explodir(r.left + r.width / 2, r.top + r.height / 2);
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', marcar);
  else marcar();
})();
