import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import { lightArtworkStyles } from './artwork-light.mjs';

const repositoryRoot = new URL('../../', import.meta.url);
const readSource = path => readFileSync(new URL(path, repositoryRoot), 'utf8');
// The build passes the Next.js home it just exported; artwork is reused from it.
const originalHtml = readFileSync(process.env.STUDIO_SOURCE_HOME ?? new URL('out/index.html', repositoryRoot), 'utf8');

// Scan tags without changing their markup. Attribute quotes and raw-text elements
// are respected so a greater-than sign or serialized script cannot break depth.
function* tags(html) {
  let cursor = 0;
  while (cursor < html.length) {
    const start = html.indexOf('<', cursor);
    if (start < 0) return;
    if (html.startsWith('<!--', start)) {
      const end = html.indexOf('-->', start + 4);
      cursor = end < 0 ? html.length : end + 3;
      continue;
    }
    let end = start + 1;
    let quote = '';
    for (; end < html.length; end++) {
      const character = html[end];
      if (quote) {
        if (character === quote) quote = '';
      } else if (character === '"' || character === "'") quote = character;
      else if (character === '>') break;
    }
    if (end >= html.length) return;
    const source = html.slice(start, end + 1);
    const match = /^<\s*(\/?)\s*([a-z][\w:-]*)\b/i.exec(source);
    cursor = end + 1;
    if (!match) continue;
    const tag = match[2].toLowerCase();
    const closing = Boolean(match[1]);
    yield { start, end: cursor, source, tag, closing, selfClosing: /\/\s*>$/.test(source) };
    if (!closing && /^(script|style|textarea|title)$/.test(tag)) {
      const closer = new RegExp('</\\s*' + tag + '\\s*>', 'ig');
      closer.lastIndex = cursor;
      const closingMatch = closer.exec(html);
      if (!closingMatch) return;
      yield { start: closingMatch.index, end: closer.lastIndex, source: closingMatch[0], tag, closing: true, selfClosing: false };
      cursor = closer.lastIndex;
    }
  }
}

function hasClass(token, className) {
  const match = /(?:^|\s)class\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(token.source);
  return match ? (match[1] ?? match[2] ?? match[3]).split(/\s+/).includes(className) : false;
}

function extractElement(html, className, tagName = 'div') {
  let start = -1;
  let depth = 0;
  for (const token of tags(html)) {
    if (start < 0) {
      if (token.closing || token.tag !== tagName || !hasClass(token, className)) continue;
      start = token.start;
      depth = 1;
      continue;
    }
    if (token.tag !== tagName) continue;
    if (token.closing) depth--;
    else if (!token.selfClosing) depth++;
    if (depth === 0) return html.slice(start, token.end);
  }
  throw new Error(`Original artwork is missing or unbalanced: ${className}`);
}

const productSlugs = ['notchficator', 'lum4', 'jacopiei', 'beira', 'codex-reset', 'gelamac', 'trio'];
const extensionSlugs = ['canalnongrato', 'tubeorder', 'alwaysdarkmode'];
const productMarkup = new Map(productSlugs.map(slug => [slug, extractElement(originalHtml, `studio-art--${slug}`)]));
const extensionMarkup = new Map(extensionSlugs.map(slug => {
  const article = extractElement(originalHtml, `studio-extension-card--${slug}`, 'article');
  return [slug, extractElement(article, 'studio-extension-art')];
}));

export function getProductArtwork(slug) {
  const markup = productMarkup.get(slug);
  if (!markup) throw new RangeError(`Unknown original product artwork: ${slug}`);
  return `<div class="original-artwork original-artwork--product"><div class="original-artwork-host studio-product--${slug}">${markup}</div></div>`;
}

export function getExtensionArtwork(slug) {
  const markup = extensionMarkup.get(slug);
  if (!markup) throw new RangeError(`Unknown original extension artwork: ${slug}`);
  return `<div class="original-artwork original-artwork--extension"><div class="original-artwork-host studio-product studio-extension-card studio-extension-card--${slug}">${markup}</div></div>`;
}

function scopeOriginalCss(css, from) {
  const stylesheet = postcss.parse(css, { from });
  stylesheet.walkRules(rule => {
    let parent = rule.parent;
    while (parent) {
      if (parent.type === 'atrule' && /(?:^|-)keyframes$/i.test(parent.name)) return;
      parent = parent.parent;
    }
    rule.selectors = postcss.list.comma(rule.selector).map(selector => `.original-artwork ${selector}`);
  });
  return stylesheet.toString();
}

export const originalArtworkStyles = [
  scopeOriginalCss(readSource('components/brand/product-artwork.css'), fileURLToPath(new URL('components/brand/product-artwork.css', repositoryRoot))),
  scopeOriginalCss(readSource('components/brand/studio-extensions.css'), fileURLToPath(new URL('components/brand/studio-extensions.css', repositoryRoot))),
  `
.original-artwork{width:100%;min-width:0;color:#eeedf6;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.015em;line-height:normal}
.original-artwork .original-artwork-host{position:relative;width:100%;min-width:0;overflow:hidden;border-radius:10px}
.original-artwork .studio-art{width:100%;height:243px;border-bottom:0}
.original-artwork .studio-art-scene{width:100%;height:180px;transform:scale(1.35);transform-origin:center top}
.original-artwork .studio-extension-art{grid-area:auto;width:100%;margin:0}
@media(max-width:760px){
  .original-artwork .studio-art{height:207px}
  .original-artwork .studio-art-scene{transform:scale(1.15)}
}
`,
  lightArtworkStyles,
].join('\n');
