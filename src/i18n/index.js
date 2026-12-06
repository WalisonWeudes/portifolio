import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'ww-locale'
export const LOCALES = ['pt', 'en']

const detect = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LOCALES.includes(saved)) return saved
  } catch {
    /* localStorage indisponível */
  }
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

// Store mínima: o idioma vive fora do React e os componentes assinam via useI18n().
let locale = detect()
const listeners = new Set()

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const getLocale = () => locale

const syncDocument = () => {
  document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
  document.title = dict[locale]['meta.title']
}

export const setLocale = (value) => {
  if (!LOCALES.includes(value) || value === locale) return
  locale = value
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* ignore */
  }
  syncDocument()
  listeners.forEach((listener) => listener())
}

const dict = {
  pt: {
    'meta.title': 'Walison Weudes — Desenvolvedor Web e Designer em Picos e Teresina, PI',
    'lang.switch': 'Mudar idioma',
    'nav.main': 'Navegação principal',
    'nav.quick': 'Navegação rápida',
    'nav.home': 'Início',
    'nav.work': 'Trabalhos',
    'nav.products': 'Produtos',
    'nav.about': 'Sobre',
    'nav.experience': 'Experiência',
    'nav.experienceShort': 'Exp.',
    'nav.stack': 'Stack',
    'nav.figma': 'Figma',
    'nav.illustrations': 'Ilustrações',
    'nav.contact': 'Contato',
    'brand.aria': 'Walison — início',

    'hero.eyebrow': 'Design, código e direção visual.',
    'hero.intro': 'Eu projeto interfaces e desenvolvo produtos digitais do conceito ao código.',
    'hero.cta': 'Ver projetos',
    'hero.products': 'Ver produtos',
    'resume.download': 'Baixar currículo',
    'resume.short': 'Currículo',
    'hero.location': 'Picos e Teresina, PI — Brasil',
    'hero.available': 'Disponível para projetos',
    'hero.scroll': 'Scroll',
    'hero.portraitAlt': 'Ilustração autoral de Walison',

    'projects.label': 'Trabalhos desenvolvidos',
    'projects.title1': 'PROJETOS',
    'projects.title2': 'DESENVOLVIDOS',
    'projects.desc':
      'Sistemas reais e projetos acadêmicos em que design, arquitetura e desenvolvimento trabalham juntos.',
    'projects.open': 'Abrir projeto',
    'projects.openAria': 'Abrir projeto',
    'projects.previewAlt': 'Preview do projeto',

    'figma.label': 'UI/UX — ARQUIVOS EDITÁVEIS',
    'figma.title1': 'DO RASCUNHO',
    'figma.title2': 'À INTERFACE.',
    'figma.download': 'BAIXAR .FIG',
    'figma.wire': 'ESQUEMA',
    'figma.preview': 'PRÉVIA',
    'nav.top': 'Voltar ao topo',
    'skip.content': 'Ir para o conteúdo',
    'vplayer.closeAria': 'Fechar vídeo',

    'products.label': 'Produtos — Sites sob medida',
    'products.title1': 'O QUE EU',
    'products.title2': 'CONSTRUO.',
    'products.desc': 'Os tipos de site e landing page que eu desenho e desenvolvo, do Figma ao ar.',
    'products.live': 'exemplos para abrir agora',
    'products.includes': 'Inclui',
    'products.soon': 'Protótipo em breve',
    'products.view': 'Ver exemplo',
    'products.cta': 'Quero um desses',
    'products.previewOf': 'Prévia do site',
    'products.newTab': 'abre em nova aba',

    'about.label': '02 / Sobre / Formação',
    'about.title1': 'DESIGN,',
    'about.title2': 'TECNOLOGIA',
    'about.title3': 'E CRIATIVIDADE.',
    'about.lead': 'Sou Walison Weudes, desenvolvedor Full Stack com foco em front-end e UI/UX.',
    'about.p1':
      'Curso Sistemas de Informação na Universidade Federal do Piauí, no Campus Senador Helvídio Nunes de Barros. Hoje atuo na ISESMT, em sistemas SaaS de saúde e segurança do trabalho, e nos projetos PREMAUT e TB-Koch, na UFPI.',
    'about.p2':
      'Vou do protótipo no Figma ao código em React, Next.js e TypeScript, passando por back-end, APIs e qualidade de software (QA), sempre buscando clareza no uso e consistência na implementação.',
    'about.mainAlt': 'Campus da Universidade Federal do Piauí em Picos',
    'about.detailAlt': 'Vista externa da UFPI em Picos',
    'about.badge': 'UFPI — PICOS',

    'experience.label': 'Experiência',
    'experience.title1': 'PRÁTICA',
    'experience.title2': 'EM CAMPO.',
    'experience.desc': 'Trabalho profissional, projetos acadêmicos e design.',
    'field.label': '03.1 — Em campo',
    'field.title1': 'FORA DA',
    'field.title2': 'TELA.',
    'field.desc': 'Eventos, palestras e minicursos: onde o que eu faço encontra as pessoas.',
    'field.open': 'Ver foto',
    'field.tag': 'Em campo',
    'stats.label': 'Números da experiência',

    'stack.label': '04 — Stack',
    'stack.title1': 'FERRAMENTAS',
    'stack.title2': 'DE TRABALHO.',

    'illustrations.label': '05 — Explorações visuais',
    'illustrations.title1': 'OUTRO LADO',
    'illustrations.title2': 'DO PROCESSO.',
    'illustrations.desc': 'Ilustração e character design também fazem parte do meu repertório visual.',
    'lightbox.close': 'FECHAR ×',
    'lightbox.closeAria': 'Fechar imagem',
    'lightbox.prev': 'Imagem anterior',
    'lightbox.next': 'Próxima imagem',

    'contact.label': '06 — Contato',
    'contact.available': 'Disponível para projetos',
    'contact.title1': 'TEM UMA IDEIA?',
    'contact.title2': 'VAMOS CONSTRUIR',
    'contact.title3': 'ALGO JUNTOS.',
    'contact.copy': 'Copiar e-mail',
    'contact.quick': 'Fale comigo',
    'hero.whats': 'Fale comigo no WhatsApp',
    'hero.whatsSub': 'Orçamento sem compromisso',
    'contact.copied': 'Copiado ✓',
    'contact.copyAria': 'Copiar o e-mail',
    'contact.formTitle': 'Chega direto no meu e-mail',
    'contact.formHeading': 'Mande uma mensagem',
    'contact.name': '01 / Seu nome',
    'contact.namePh': 'Como posso te chamar?',
    'contact.email': '02 / Seu e-mail',
    'contact.emailPh': 'voce@exemplo.com',
    'contact.subject': '03 / Assunto',
    'contact.subjectPh': 'Sobre o que vamos conversar?',
    'contact.message': '04 / Mensagem',
    'contact.messagePh': 'Conte um pouco mais...',
    'contact.send': 'Enviar mensagem',
    'contact.sending': 'Enviando...',
    'contact.sent': 'Mensagem enviada! Respondo assim que puder.',
    'contact.error': 'Não deu para enviar agora. Tente de novo ou copie o meu e-mail.',
    'contact.privacy': 'Seus dados são usados só para eu responder sua mensagem. Nada de lista de e-mails ou spam.',
    'footer.top': 'VOLTAR AO TOPO ↑',

    'spider.hint': 'SACUDA O MOUSE RÁPIDO PARA SE SOLTAR',
    'loader.aria': 'Entrando no multiverso',
    'loader.s1': 'ABRINDO FENDA DIMENSIONAL',
    'loader.s2': 'ESTABILIZANDO TEIA',
    'loader.s3': 'SINCRONIZANDO UNIVERSOS',
    'loader.s4': 'CALIBRANDO GLITCH',
    'loader.done': 'REALIDADE ESTABILIZADA',
    'loader.enter': 'ENTRANDO NO MULTIVERSO',
  },
  en: {
    'meta.title': 'Walison Weudes — Web Developer & Designer in Picos and Teresina, Brazil',
    'lang.switch': 'Change language',
    'nav.main': 'Main navigation',
    'nav.quick': 'Quick navigation',
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.products': 'Products',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.experienceShort': 'Exp.',
    'nav.stack': 'Stack',
    'nav.figma': 'Figma',
    'nav.illustrations': 'Illustrations',
    'nav.contact': 'Contact',
    'brand.aria': 'Walison — home',

    'hero.eyebrow': 'Design, code and visual direction.',
    'hero.intro': 'I design interfaces and build digital products from concept to code.',
    'hero.cta': 'View projects',
    'hero.products': 'See products',
    'resume.download': 'Download resume (PT)',
    'resume.short': 'Resume (PT)',
    'hero.location': 'Picos & Teresina, PI — Brazil',
    'hero.available': 'Available for projects',
    'hero.scroll': 'Scroll',
    'hero.portraitAlt': "Walison's self-made illustration",

    'projects.label': 'Developed work',
    'projects.title1': 'DEVELOPED',
    'projects.title2': 'PROJECTS',
    'projects.desc':
      'Real systems and academic projects where design, architecture and development work together.',
    'projects.open': 'Open project',
    'projects.openAria': 'Open project',
    'projects.previewAlt': 'Project preview',

    'figma.label': 'UI/UX — EDITABLE FILES',
    'figma.title1': 'FROM SKETCH',
    'figma.title2': 'TO INTERFACE.',
    'figma.download': 'DOWNLOAD .FIG',
    'figma.wire': 'WIREFRAME',
    'figma.preview': 'PREVIEW',
    'nav.top': 'Back to top',
    'skip.content': 'Skip to content',
    'vplayer.closeAria': 'Close video',

    'products.label': 'Products — Custom websites',
    'products.title1': 'WHAT I',
    'products.title2': 'BUILD.',
    'products.desc': 'The kinds of websites and landing pages I design and build, from Figma to live.',
    'products.live': 'examples to open now',
    'products.includes': 'Includes',
    'products.soon': 'Prototype coming soon',
    'products.view': 'See example',
    'products.cta': 'I want one of these',
    'products.previewOf': 'Website preview',
    'products.newTab': 'opens in a new tab',

    'about.label': '02 / About / Education',
    'about.title1': 'DESIGN,',
    'about.title2': 'TECHNOLOGY',
    'about.title3': 'AND CREATIVITY.',
    'about.lead': "I'm Walison Weudes, a Full Stack developer focused on front-end and UI/UX.",
    'about.p1':
      "I'm studying Information Systems at the Federal University of Piauí, Senador Helvídio Nunes de Barros Campus. Today I work at ISESMT on occupational health and safety SaaS systems, and on the PREMAUT and TB-Koch projects at UFPI.",
    'about.p2':
      'I go from the Figma prototype to code in React, Next.js and TypeScript, through back-end, APIs and software quality (QA), always aiming for clarity of use and consistency in implementation.',
    'about.mainAlt': 'Federal University of Piauí campus in Picos',
    'about.detailAlt': 'Outside view of UFPI in Picos',
    'about.badge': 'UFPI — PICOS',

    'experience.label': 'Experience',
    'experience.title1': 'HANDS-ON',
    'experience.title2': 'EXPERIENCE.',
    'experience.desc': 'Professional work, academic projects and design.',
    'field.label': '03.1 — In the field',
    'field.title1': 'OFF THE',
    'field.title2': 'SCREEN.',
    'field.desc': 'Events, talks and mini-courses: where my work meets people.',
    'field.open': 'View photo',
    'field.tag': 'In the field',
    'stats.label': 'Experience in numbers',

    'stack.label': '04 — Stack',
    'stack.title1': 'TOOLS',
    'stack.title2': 'OF THE TRADE.',

    'illustrations.label': '05 — Visual explorations',
    'illustrations.title1': 'THE OTHER SIDE',
    'illustrations.title2': 'OF THE PROCESS.',
    'illustrations.desc': 'Illustration and character design are also part of my visual repertoire.',
    'lightbox.close': 'CLOSE ×',
    'lightbox.closeAria': 'Close image',
    'lightbox.prev': 'Previous image',
    'lightbox.next': 'Next image',

    'contact.label': '06 — Contact',
    'contact.available': 'Available for projects',
    'contact.title1': 'GOT AN IDEA?',
    'contact.title2': "LET'S BUILD",
    'contact.title3': 'SOMETHING TOGETHER.',
    'contact.copy': 'Copy email',
    'contact.quick': 'Talk to me',
    'hero.whats': 'Chat with me on WhatsApp',
    'hero.whatsSub': 'Free, no-strings quote',
    'contact.copied': 'Copied ✓',
    'contact.copyAria': 'Copy the email',
    'contact.formTitle': 'Goes straight to my inbox',
    'contact.formHeading': 'Send a message',
    'contact.name': '01 / Your name',
    'contact.namePh': 'What should I call you?',
    'contact.email': '02 / Your email',
    'contact.emailPh': 'you@example.com',
    'contact.subject': '03 / Subject',
    'contact.subjectPh': 'What should we talk about?',
    'contact.message': '04 / Message',
    'contact.messagePh': 'Tell me a bit more...',
    'contact.send': 'Send message',
    'contact.sending': 'Sending...',
    'contact.sent': 'Message sent! I will reply as soon as I can.',
    'contact.error': "Couldn't send it right now. Try again or copy my email.",
    'contact.privacy': 'Your details are only used so I can reply to your message. No mailing lists, no spam.',
    'footer.top': 'BACK TO TOP ↑',

    'spider.hint': 'SHAKE THE MOUSE FAST TO BREAK FREE',
    'loader.aria': 'Entering the multiverse',
    'loader.s1': 'OPENING DIMENSIONAL RIFT',
    'loader.s2': 'STABILIZING THE WEB',
    'loader.s3': 'SYNCING UNIVERSES',
    'loader.s4': 'CALIBRATING GLITCH',
    'loader.done': 'REALITY STABILIZED',
    'loader.enter': 'ENTERING THE MULTIVERSE',
  },
}

/** Texto de interface pela chave. */
const translate = (lang, key) => dict[lang][key] ?? dict.pt[key] ?? key

/** Resolve um valor de conteúdo: string simples ou { pt, en }. */
const resolve = (lang, value) =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value[lang] ?? value.pt) : value

/** Idioma atual + helpers de tradução; re-renderiza o componente quando o idioma muda. */
export function useI18n() {
  const lang = useSyncExternalStore(subscribe, getLocale)
  return {
    locale: lang,
    setLocale,
    t: (key) => translate(lang, key),
    tr: (value) => resolve(lang, value),
    trList: (list) => (list || []).map((value) => resolve(lang, value)),
  }
}

syncDocument()
