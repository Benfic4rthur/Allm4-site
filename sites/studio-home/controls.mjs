const icon = (content, cls = '') => `<svg class="${cls}" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
export const sun = icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>');
export const moon = icon('<path d="M20.6 14.4A9 9 0 0 1 9.6 3.4a9 9 0 1 0 11 11Z"/>');
export const down = icon('<path d="M12 4v16m-6.5-6.5L12 20l6.5-6.5"/>');
export const diag = icon('<path d="M5.5 18.5l13-13m-12 0h12v12"/>');
const grid = icon('<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>');
const list = icon('<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>');
export const catalogView = `<div class="catalog-view" role="group" aria-label="Visualização dos aplicativos"><button data-view="gallery" type="button" aria-label="Galeria" aria-pressed="true">${grid}</button><button data-view="list" type="button" aria-label="Lista" aria-pressed="false">${list}</button></div>`;
