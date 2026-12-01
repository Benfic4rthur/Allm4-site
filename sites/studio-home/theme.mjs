// Local preview theme support. The published application is unchanged.
export const themeHead = `<script>(function(){var theme;try{var saved=localStorage.getItem('allm4.preview.theme.v1');if(saved==='dark'||saved==='light')theme=saved}catch{}if(!theme)theme=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=theme})()</script>`;

export const themeControl = `<button type="button" class="theme-toggle" id="theme-switch" role="switch" aria-checked="false" aria-label="Modo escuro"><span class="theme-label">Escuro</span><span class="theme-track" aria-hidden="true"><span></span></span></button>`;

export const themeStyles = `
:root{
  --button-bg:#17212d;--button-ink:#fff;--button-hover:#2c3d51;
  --toggle-off:#bdc7d1;--toggle-active:#2459cc;--toggle-knob:#fff;
}
.header-preferences{display:flex;align-items:center;gap:16px;padding-left:24px;border-left:1px solid var(--line)}
.header-preferences .languages{margin:0;padding:0;border:0}
.theme-toggle{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:40px;padding:4px 0;border:0;background:transparent;color:var(--body);font-size:13px;white-space:nowrap}
.theme-toggle:hover{color:var(--ink)}
.theme-track{display:block;position:relative;width:34px;height:20px;flex:0 0 34px;border-radius:12px;background:var(--toggle-off);transition:background-color 160ms}
.theme-track>span{position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:var(--toggle-knob);transition:transform 160ms}
.theme-toggle[aria-checked=true] .theme-track{background:var(--toggle-active)}
.theme-toggle[aria-checked=true] .theme-track>span{transform:translateX(14px)}
.primary{background:var(--button-bg);border-color:var(--button-bg);color:var(--button-ink)}
.primary:hover{background:var(--button-hover);border-color:var(--button-hover);color:var(--button-ink)}
:root[data-theme=dark]{
  color-scheme:dark;
  --paper:#14181d;--surface:#1c2229;--ink:#eef2f5;--body:#bdc7d1;--muted:#9daab7;--line:#343e49;--blue:#97b9fa;
  --button-bg:#e6edf4;--button-ink:#17212d;--button-hover:#fff;
  --toggle-off:#596777;--toggle-active:#97b9fa;--toggle-knob:#17212d;
  --stage:#202832;--window:#1b222a;--window-bar:#242d37;--window-border:#3b4856;--pad:#303c49;--subtle-line:#313c48;
}
:root[data-theme=dark] ::selection{background:#365483;color:#fff}
:root[data-theme=dark] .skip{background:var(--surface);color:var(--ink)}
:root[data-theme=dark] .languages button[aria-pressed=true]{background:#293b56;color:var(--blue)}
:root[data-theme=dark] .desk-stage{background:var(--stage)}
:root[data-theme=dark] .demo-window{background:var(--window);border-color:var(--window-border);box-shadow:none}
:root[data-theme=dark] .demo-titlebar{background:var(--window-bar);border-color:var(--window-border)}
:root[data-theme=dark] .file-row{border-color:var(--subtle-line)}
:root[data-theme=dark] .demo-pad{background:var(--pad);border-color:#657487}
:root[data-theme=dark] .demo-pad strong{color:#b0bdca}
:root[data-theme=dark] .demo-pad:before,:root[data-theme=dark] .demo-pad:after{background:var(--blue)}
:root[data-theme=dark] .text-link{text-decoration-color:#718095}
:root[data-theme=dark] .light-visual{background:var(--surface)}
:root[data-theme=dark] .light-readout>span:first-child{color:var(--body)}
:root[data-theme=dark] .brightness-track{background:#465360}
:root[data-theme=dark] .brightness-track i{background:#d8ab58}
:root[data-theme=dark] .sample-window{background:var(--window);border-color:var(--window-border)}
:root[data-theme=dark] .sample-titlebar{background:var(--window-bar);border-color:var(--window-border)}
:root[data-theme=dark] .copy-list>div{border-color:var(--subtle-line)}
:root[data-theme=dark] .copy-list>div>span:last-child{color:#9dcca9}
:root[data-theme=dark] .copy-list>div:last-child>span:last-child{color:#daba78}
:root[data-theme=dark] .beira-visual{background:var(--surface)}
:root[data-theme=dark] .trackpad{background:var(--pad);border-color:#657487}
:root[data-theme=dark] .trackpad strong{color:#b0bdca}
:root[data-theme=dark] .trackpad i{background:var(--blue)}
:root[data-theme=dark] .reset-visual{background:var(--stage)}
:root[data-theme=dark] .reset-notch{background:#10151b;color:#eef2f5}
:root[data-theme=dark] .reset-notch>div>span{color:#b0bdca}
:root[data-theme=dark] .reset-notch>i{background:#3b4754}
:root[data-theme=dark] .cooling-visual,:root[data-theme=dark] .trio-visual{background:var(--stage)}
:root[data-theme=dark] .extension-band{background:#1a2027}
:root[data-theme=dark] .extension-entry+article{border-color:var(--line)}
@media(max-width:1050px){.header-preferences{gap:12px;padding-left:16px}.site-header{gap:24px}}
@media(max-width:760px){.header-preferences{margin-left:auto;border:0;padding:0;gap:12px}.header-preferences .languages{margin:0}.theme-toggle{min-height:40px}.site-header{gap:0}}
@media(max-width:440px){.theme-label{display:none}.theme-toggle{min-width:40px}.header-preferences{gap:8px}}
@media(prefers-reduced-motion:reduce){.theme-track,.theme-track>span{transition:none}}
`;

export const themeScript = `
(() => {
  const button = document.getElementById('theme-switch');
  if (!button) return;
  const key = 'allm4.preview.theme.v1';
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  let explicitChoice = false;
  try { explicitChoice = ['light', 'dark'].includes(localStorage.getItem(key)); } catch {}
  const syncLabel = () => {
    const locale = document.documentElement.lang.split('-')[0];
    button.setAttribute('aria-label', ({ en: 'Dark mode', es: 'Modo oscuro' })[locale] || 'Modo escuro');
  };
  const apply = theme => {
    document.documentElement.dataset.theme = theme;
    button.setAttribute('aria-checked', String(theme === 'dark'));
    syncLabel();
    window.dispatchEvent(new CustomEvent('allm4:preview-theme', { detail: theme }));
  };
  apply(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  button.addEventListener('click', () => {
    explicitChoice = true;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(key, next); } catch {}
  });
  query.addEventListener('change', event => {
    if (!explicitChoice) apply(event.matches ? 'dark' : 'light');
  });
  const observer = new MutationObserver(syncLabel);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
`;

export const themeTranslations = {
  en: { 'Escuro': 'Dark', 'Modo escuro': 'Dark mode' },
  es: { 'Escuro': 'Oscuro', 'Modo escuro': 'Modo oscuro' },
};
