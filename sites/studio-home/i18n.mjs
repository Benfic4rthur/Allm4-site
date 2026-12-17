// Studio homepage translations.
export const previewI18nOverrides = {
  en: {
    'Algumas coisas já deveriam vir de fábrica. Até lá, a gente resolve. Aplicativos multiplataforma e extensões para facilitar o seu dia a dia.': 'Some things should come built in. Until then, we’ve got you covered. Cross-platform apps and browser extensions to make everyday life easier.',
    'Visualização dos aplicativos': 'App view',
    'Galeria': 'Gallery',
    'Lista': 'List',
    'Abrir menu': 'Open menu',
    'Fechar menu': 'Close menu',
    'Um Mac clássico em uma colina à beira-mar.': 'A classic Mac on a hill by the sea.',
    'Aplicativos para Mac': 'Mac apps',
    'Extensões para navegador': 'Browser extensions',
    'Escolha um ícone para conhecer o projeto': 'Choose an icon to explore the project',
    'Aplicativos e extensões do ALLM4': 'ALLM4 apps and extensions',
    'Edge e Chrome': 'Edge and Chrome',
    'Experiência profissional': 'Professional experience',
    'Linguagens e ferramentas': 'Languages and tools',
    'Formação e idiomas': 'Education and languages',
    'Inteligência Artificial e Machine Learning': 'Artificial Intelligence and Machine Learning',
    'Gestão da Tecnologia da Informação': 'Information Technology Management',
    'Inglês fluente': 'Fluent English',
    'Espanhol intermediário': 'Intermediate Spanish',
    'Decisões por trás do código': 'Decisions behind the code',
    'Desenvolvedor full stack e criador do ALLM4': 'Full stack developer and creator of ALLM4',
    'Voltar ao topo': 'Back to top',
    'Idioma': 'Language',
    'Conhecer {{0}}': 'Explore {{0}}',
    'Visitar {{0}}': 'Visit {{0}}',
    'APIs REST': 'REST APIs',
    'Full Stack Developer': 'Full Stack Developer',
  },
  es: {
    'Algumas coisas já deveriam vir de fábrica. Até lá, a gente resolve. Aplicativos multiplataforma e extensões para facilitar o seu dia a dia.': 'Algunas cosas ya deberían venir de fábrica. Mientras tanto, nos encargamos nosotros. Aplicaciones multiplataforma y extensiones para facilitarte el día a día.',
    'Visualização dos aplicativos': 'Vista de aplicaciones',
    'Galeria': 'Galería',
    'Lista': 'Lista',
    'Abrir menu': 'Abrir menú',
    'Fechar menu': 'Cerrar menú',
    'Um Mac clássico em uma colina à beira-mar.': 'Un Mac clásico en una colina junto al mar.',
    'Aplicativos para Mac': 'Aplicaciones para Mac',
    'Extensões para navegador': 'Extensiones para navegador',
    'Escolha um ícone para conhecer o projeto': 'Elige un icono para conocer el proyecto',
    'Aplicativos e extensões do ALLM4': 'Aplicaciones y extensiones de ALLM4',
    'Edge e Chrome': 'Edge y Chrome',
    'Experiência profissional': 'Experiencia profesional',
    'Linguagens e ferramentas': 'Lenguajes y herramientas',
    'Formação e idiomas': 'Formación e idiomas',
    'Inteligência Artificial e Machine Learning': 'Inteligencia Artificial y Machine Learning',
    'Gestão da Tecnologia da Informação': 'Gestión de la Tecnología de la Información',
    'Inglês fluente': 'Inglés fluido',
    'Espanhol intermediário': 'Español intermedio',
    'Decisões por trás do código': 'Decisiones detrás del código',
    'Desenvolvedor full stack e criador do ALLM4': 'Desarrollador full stack y creador de ALLM4',
    'Voltar ao topo': 'Volver arriba',
    'Idioma': 'Idioma',
    'Conhecer {{0}}': 'Conocer {{0}}',
    'Visitar {{0}}': 'Visitar {{0}}',
    'APIs REST': 'API REST',
    'Full Stack Developer': 'Desarrollador full stack',
  },
};

export function createPreviewTranslator(dictionary) {
  const normalize = text => text.replace(/\s+/g, ' ').trim();
  const cache = new Map();
  const patterns = Object.entries(dictionary).filter(([key]) => key.includes('{{')).map(([key, replacement]) => ({
    expression: new RegExp('^' + key.split(/(\{\{\d+\}\})/).map(part => /^\{\{\d+\}\}$/.test(part) ? '(.+?)' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$'),
    replacement,
  }));
  function translateKey(key) {
    if (cache.has(key)) return cache.get(key);
    let output = dictionary[key];
    if (output === undefined) {
      for (const { expression, replacement } of patterns) {
        const match = key.match(expression);
        if (!match) continue;
        output = replacement.replace(/\{\{(\d+)\}\}/g, (_, index) => dictionary[match[Number(index) + 1]] ?? match[Number(index) + 1] ?? '');
        break;
      }
    }
    // The catalog and résumé render groups of independent labels as one node.
    if (output === undefined && key.includes(' · ')) output = key.split(' · ').map(translateKey).join(' · ');
    output ??= key;
    cache.set(key, output);
    return output;
  }
  return text => {
    if (!text.trim()) return text;
    return text.replace(/\S[\s\S]*\S|\S/, translateKey(normalize(text)));
  };
}

function installPreviewI18n(overrides, createTranslator) {
  const available = ['pt', 'en', 'es'];
  const storageKey = 'allm4.language.v1';
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const originalLinks = new WeakMap();
  const originalTitle = document.title;
  const translators = Object.fromEntries(['en', 'es'].map(code => [code, createTranslator({ ...(window.ALLM4_TRANSLATIONS?.[code] || {}), ...(extra[code] || {}), ...overrides[code] })]));
  const projectPaths = /^\/(?:reactbot|jacopiei|beira|codex-reset|gelamac|trio|canalnongrato|tubeorder|alwaysdarkmode)(?:\/|$)/;
  const externalProjectHosts = ['notchficator.app', 'www.notchficator.app', 'lum4.app', 'www.lum4.app'];
  let language = 'pt';

  function updateProjectLinks(next) {
    document.querySelectorAll('a[href]').forEach(anchor => {
      const original = originalLinks.get(anchor) ?? anchor.getAttribute('href');
      originalLinks.set(anchor, original);
      if (!original || /^(?:#|mailto:|tel:|javascript:)/i.test(original)) return;
      const url = new URL(original, location.href);
      const localProject = (url.origin === location.origin || ['allm4.com', 'www.allm4.com'].includes(url.hostname)) && projectPaths.test(url.pathname);
      if (!localProject && !externalProjectHosts.includes(url.hostname)) return;
      if (localProject) {
        // Keep ALLM4 projects inside this local preview when inspecting them.
        url.protocol = location.protocol;
        url.host = location.host;
        if (/^\/trio\/(?:en\/|es\/)?$/.test(url.pathname)) url.pathname = next === 'pt' ? '/trio/' : '/trio/' + next + '/';
      }
      url.searchParams.set('lang', next);
      anchor.setAttribute('href', localProject ? url.pathname + url.search + url.hash : url.href);
    });
  }

  function translatePage(next, persist = true) {
    if (!available.includes(next)) return;
    language = next;
    const translate = next === 'pt' ? text => text : translators[next];
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : next;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node; node = walker.nextNode();) {
      if (node.parentElement?.closest('script,style,code,pre,[data-i18n-ignore]')) continue;
      const original = originalText.get(node) ?? node.textContent;
      originalText.set(node, original);
      node.textContent = translate(original);
    }
    document.querySelectorAll('[aria-label],[aria-valuetext],[alt],[title],[placeholder]').forEach(element => {
      if (element.closest('[data-i18n-ignore]')) return;
      let originals = originalAttributes.get(element);
      if (!originals) { originals = {}; originalAttributes.set(element, originals); }
      for (const attribute of ['aria-label', 'aria-valuetext', 'alt', 'title', 'placeholder']) {
        if (!element.hasAttribute(attribute)) continue;
        originals[attribute] ??= element.getAttribute(attribute);
        element.setAttribute(attribute, translate(originals[attribute]));
      }
    });
    document.title = translate(originalTitle);
    document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === next)));
    updateProjectLinks(next);
    if (persist) try { localStorage.setItem(storageKey, next); } catch {}
    // A shared ?lang link must follow a later explicit choice after a reload.
    if (persist) {
      const current = new URL(location.href);
      if (current.searchParams.has('lang')) {
        current.searchParams.set('lang', next);
        history.replaceState(null, '', current.pathname + current.search + current.hash);
      }
    }
    window.dispatchEvent(new CustomEvent('allm4:language', { detail: next }));
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => translatePage(button.dataset.lang)));
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const requested = new URLSearchParams(location.search).get('lang');
  const browser = navigator.language?.split('-')[0];
  translatePage([requested, saved, browser, 'pt'].find(code => available.includes(code)));
  window.addEventListener('storage', event => { if (event.key === storageKey && available.includes(event.newValue)) translatePage(event.newValue, false); });
  // Handy for checking the three modes from a local DOM harness.
  window.ALLM4_PREVIEW_LANGUAGE = { set: translatePage, get: () => language };
}

export const previewI18nScript = '(' + installPreviewI18n.toString() + ')(' + JSON.stringify(previewI18nOverrides) + ',' + createPreviewTranslator.toString() + ');';
