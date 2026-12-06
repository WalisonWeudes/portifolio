import { useEffect } from 'react'

// Rolagem "em cenas", no estilo de site de produtora:
//  1. Seções empilhadas: cada seção rola normalmente até o fim dela encostar no
//     rodapé da tela; aí ela PARA (sticky) e a próxima sobe por cima, cobrindo-a.
//     A que está sendo coberta escurece (--cover 0→1).
//  2. Imagens que abrem com a rolagem: começam como uma faixa estreita no centro e
//     se abrem até a largura toda (--open 0→1), presas ao scroll.
//  3. Títulos que se preenchem: as letras dos títulos grandes vão de apagadas a
//     sólidas conforme a rolagem (--fill 0→1).
// Tudo é calculado num único requestAnimationFrame por quadro de scroll.

export const SCENE_IDS = ['inicio', 'produtos', 'projetos', 'figma', 'sobre', 'experiencia', 'habilidades', 'ilustracoes', 'contato']
const OPEN_SELECTOR = '.pcard__media, .reveal-image, .about__media img'
const FILL_SELECTOR = 'section h2'

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)

// Topos naturais de todas as cenas numa passada só (para quem consulta a cada
// quadro de scroll, como o header): uma leitura por filho em vez de N×filhos.
export function sceneTops() {
  const tops = new Map()
  const first = document.getElementById(SCENE_IDS[0])
  if (!first || !document.documentElement.classList.contains('has-scenes')) return tops
  const parent = first.parentElement
  let top = parent.getBoundingClientRect().top + window.scrollY
  for (const child of parent.children) {
    if (child.id) tops.set(child, top)
    const pos = getComputedStyle(child).position
    if (pos !== 'fixed' && pos !== 'absolute') top += child.offsetHeight
  }
  return tops
}

// Topo "natural" (sem sticky) de uma seção-cena: soma das alturas das anteriores.
// Necessário porque uma seção presa (sticky) informa a posição presa, não a real.
export function sceneTop(el) {
  const scenes = SCENE_IDS.map((id) => document.getElementById(id)).filter(Boolean)
  const index = scenes.indexOf(el)
  if (index < 0 || !document.documentElement.classList.contains('has-scenes')) return null
  // offsetTop de um sticky preso devolve a posição presa: parte do topo do
  // contêiner e soma tudo que vem antes no fluxo (os fixos do header não contam)
  const parent = scenes[0].parentElement
  let top = parent.getBoundingClientRect().top + window.scrollY
  for (const child of parent.children) {
    if (child === el) return top
    const pos = getComputedStyle(child).position
    if (pos !== 'fixed' && pos !== 'absolute') top += child.offsetHeight
  }
  return top
}

export function useScrollScenes() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // No celular as cenas (seções presas e cobertas) travavam a rolagem:
    // lá a página rola contínua, sem efeito. Liga/desliga ao cruzar 900px.
    const mobile = window.matchMedia('(max-width: 900px)')
    let teardown = null
    const sync = () => {
      if (mobile.matches) {
        teardown?.()
        teardown = null
      } else if (!teardown) {
        teardown = setupScenes()
      }
    }
    sync()
    mobile.addEventListener('change', sync)
    return () => {
      mobile.removeEventListener('change', sync)
      teardown?.()
    }
  }, [])
}

function setupScenes() {
  {
    const root = document.documentElement
    const scenes = SCENE_IDS.map((id) => document.getElementById(id)).filter(Boolean)
    if (scenes.length < 2) return null

    // fundo opaco para cobrir a seção anterior: usa o fundo próprio da seção
    // (Figma e Contato são claros) e, se ela for transparente, o fundo do site
    const bgOf = (el) => {
      const bg = getComputedStyle(el).backgroundColor
      return bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)' ? getComputedStyle(document.body).backgroundColor : bg
    }
    const backgrounds = scenes.map(bgOf)

    root.classList.add('has-scenes')
    scenes.forEach((el, i) => {
      el.style.setProperty('--scene-bg', backgrounds[i])
      el.classList.add('scene')
      el.style.zIndex = String(i + 1)
    })

    let vh = window.innerHeight
    let frame = null

    // topo do sticky = vh - altura (negativo em seções altas): a seção só para
    // quando o fim dela chega ao rodapé da tela
    const layout = () => {
      vh = window.innerHeight
      for (const el of scenes) el.style.top = `${Math.min(0, vh - el.offsetHeight)}px`
      schedule()
    }

    const indexHeading = (h) => {
      const chars = h.querySelectorAll('.kt__char')
      if (!chars.length || Number(h.dataset.fillN) === chars.length && chars[0].style.getPropertyValue('--fi')) return
      chars.forEach((c, i) => c.style.setProperty('--fi', i))
      h.dataset.fillN = chars.length
      h.style.setProperty('--fn', chars.length)
      h.classList.add('scrub-fill')
    }

    // listas em cache: o DOM só muda na troca de idioma (o MutationObserver refaz)
    let openEls = []
    let fillEls = []
    const collect = () => {
      openEls = [...document.querySelectorAll(OPEN_SELECTOR)]
      fillEls = [...document.querySelectorAll(FILL_SELECTOR)]
      fillEls.forEach(indexHeading)
      openEls.forEach((el) => el.classList.add('scrub-open'))
    }

    // escreve só quando o valor muda (cada escrita invalida o estilo do elemento)
    const written = new WeakMap()
    const write = (el, prop, val) => {
      let m = written.get(el)
      if (!m) written.set(el, (m = {}))
      if (m[prop] === val) return
      m[prop] = val
      el.style.setProperty(prop, val)
    }

    // Primeiro TODAS as leituras de layout, depois TODAS as escritas.
    // Intercalar getBoundingClientRect com setProperty forçava um relayout
    // completo da página por elemento, a cada quadro de scroll (~60 ms/quadro).
    const update = () => {
      frame = null

      const coverTops = scenes.map((el) => el.getBoundingClientRect().top)
      const openTops = openEls.map((el) => el.getBoundingClientRect().top)
      const fillTops = fillEls.map((el) => el.getBoundingClientRect().top)

      // 1. cobertura: quanto a próxima seção já subiu sobre esta
      for (let i = 0; i < scenes.length - 1; i += 1) {
        write(scenes[i], '--cover', clamp01(1 - coverTops[i + 1] / vh).toFixed(2))
      }

      // 2. imagens que abrem enquanto o topo vai de 100% a 35% da tela
      // (abaixo de 2 telas ainda não importa; acima, termina em 1)
      for (let i = 0; i < openEls.length; i += 1) {
        const top = openTops[i]
        if (top > vh * 2) continue
        const open = clamp01((vh - top) / (vh * 0.65))
        write(openEls[i], '--open', (1 - (1 - open) ** 2).toFixed(3))
      }

      // 3. títulos que se preenchem enquanto sobem de 90% a 30% da tela
      for (let i = 0; i < fillEls.length; i += 1) {
        const top = fillTops[i]
        if (top > vh * 2) continue
        write(fillEls[i], '--fill', clamp01((vh * 0.9 - top) / (vh * 0.6)).toFixed(2))
      }
    }

    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update)
    }

    const ro = new ResizeObserver(layout)
    scenes.forEach((el) => ro.observe(el))
    window.addEventListener('resize', layout)
    window.addEventListener('scroll', schedule, { passive: true })
    // troca de idioma recria as letras dos títulos: refaz as listas (agrupado)
    let collectTimer = null
    const mo = new MutationObserver(() => {
      clearTimeout(collectTimer)
      collectTimer = setTimeout(() => {
        collect()
        schedule()
      }, 50)
    })
    mo.observe(document.querySelector('.site-shell') || document.body, { childList: true, subtree: true })
    collect()
    layout()

    return () => {
      clearTimeout(collectTimer)
      ro.disconnect()
      mo.disconnect()
      window.removeEventListener('resize', layout)
      window.removeEventListener('scroll', schedule)
      if (frame !== null) cancelAnimationFrame(frame)
      root.classList.remove('has-scenes')
      scenes.forEach((el) => {
        el.classList.remove('scene')
        el.style.removeProperty('top')
        el.style.removeProperty('z-index')
        el.style.removeProperty('--cover')
        el.style.removeProperty('--scene-bg')
      })
      // imagens e títulos voltam ao estado final, sem depender da rolagem
      document.querySelectorAll('.scrub-open').forEach((el) => {
        el.classList.remove('scrub-open')
        el.style.removeProperty('--open')
      })
      document.querySelectorAll('.scrub-fill').forEach((el) => {
        el.classList.remove('scrub-fill')
        el.style.removeProperty('--fill')
      })
    }
  }
}
