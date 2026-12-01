// Local vector treatment of the original ALLM4 ribbon mark.
// Opaque paths replace the baked reflections and broken alpha in the old bitmap.
export function brandMarkup(id) {
  return `<svg class="brand-symbol" viewBox="0 28 256 200" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}-front" x1="150" y1="38" x2="37" y2="218" gradientUnits="userSpaceOnUse"><stop class="brand-front-top"/><stop class="brand-front-bottom" offset="1"/></linearGradient><linearGradient id="${id}-back" x1="151" y1="80" x2="211" y2="219" gradientUnits="userSpaceOnUse"><stop class="brand-back-top"/><stop class="brand-back-bottom" offset="1"/></linearGradient></defs><path fill="url(#${id}-back)" d="M133 39C151 37 166 49 177 68L246 187C254 200 250 210 237 215C211 224 181 217 168 201L124 133Z"/><path fill="url(#${id}-front)" d="M8 198L96 60C106 43 118 36 133 37C152 36 168 50 179 72C164 65 152 76 143 94L94 182C80 207 58 220 28 218C5 218 1 212 8 198Z"/></svg><span class="brand-label" data-i18n-ignore><strong>ALLM4</strong><span class="brand-tagline" lang="en">Software for a brighter day</span></span>`;
}

export const brandStyles = `
.wordmark{gap:12px}
.brand-symbol{display:block;width:44px;height:40px;flex-shrink:0;overflow:visible;background:none;mask:none;-webkit-mask:none}
.brand-front-top{stop-color:#7788ed}.brand-front-bottom{stop-color:#273aa0}
.brand-back-top{stop-color:#27336d}.brand-back-bottom{stop-color:#8d7bc9}
:root[data-theme=dark] .brand-symbol{background:none}
:root[data-theme=dark] .brand-front-top{stop-color:#a1adff}
:root[data-theme=dark] .brand-front-bottom{stop-color:#6578e4}
:root[data-theme=dark] .brand-back-top{stop-color:#42569e}
:root[data-theme=dark] .brand-back-bottom{stop-color:#b0a0e9}
.brand-label{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.wordmark .brand-label strong{font-size:22px;font-weight:500;line-height:1;letter-spacing:.14em}
.brand-tagline{font-size:7px;line-height:1.3;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
@media(max-width:760px){.brand-symbol{width:36px;height:32px}.wordmark{gap:8px}.wordmark .brand-label strong{font-size:19px}.brand-label{gap:4px}.brand-tagline{font-size:6px;letter-spacing:.07em}}
@media(max-width:440px){.site-header{column-gap:8px}.site-header .brand-symbol{width:30px}.site-header .brand-label strong{font-size:17px}.site-header .brand-tagline{font-size:5px;letter-spacing:.04em}.header-preferences{gap:8px;padding-left:0;border-left:0}.header-preferences .languages{gap:0}.header-preferences .languages button{min-width:30px;padding-inline:4px}}
`;
