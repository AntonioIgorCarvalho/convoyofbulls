/* Site translations.
   English lives in the HTML; the other languages are in <code>.json next to this file.
   Elements are tied to a translation by data-i18n="key" (content) or data-i18n-attr="attribute:key".
   In the JSON, {0:text} reuses the first link of the English element, {1:text} the second, and so on.

   Language is picked in this order:
   1. the URL (?lang=pt)   2. the browser languages   3. the time zone's country   4. English */
(() => {
  const base = document.currentScript.src.replace(/[^/]*$/, '');

  // Flags are drawn here because Windows has no flag emoji
  const box = (inner) => `<svg viewBox="0 0 27 18" aria-hidden="true">${inner}</svg>`;
  const rows = (a, b, c) => box(`<path fill="${a}" d="M0 0h27v6H0z"/><path fill="${b}" d="M0 6h27v6H0z"/><path fill="${c}" d="M0 12h27v6H0z"/>`);
  const star = (x, y, r) => `<path transform="translate(${x} ${y}) scale(${r})" d="M0-1 .22-.31H.95L.36.12.59.81 0 .38-.59.81-.36.12-.95-.31H-.22z"/>`;
  // One trigram of the Korean flag: three bars, each whole (1) or broken (0)
  const trigram = (x, y, turn, bars) => `<g transform="translate(${x} ${y}) rotate(${turn})">` +
    bars.map((whole, i) => {
      const top = i * 1.2 - 1.6;
      return whole ? `<path d="M-2 ${top}h4v.8h-4z"/>` : `<path d="M-2 ${top}h1.7v.8h-1.7zM.3 ${top}h1.7v.8H.3z"/>`;
    }).join('') + '</g>';

  const LANGS = {
    en: ['English', box('<path fill="#fff" d="M0 0h27v18H0z"/><path stroke="#b22234" stroke-width="2" d="M0 1h27M0 5h27M0 9h27M0 13h27M0 17h27"/><path fill="#3c3b6e" d="M0 0h12v10H0z"/><path stroke="#fff" stroke-dasharray="1 2" d="M1.5 2.5H11M1.5 5H11M1.5 7.5H11"/>')],
    pt: ['Português', box('<path fill="#009739" d="M0 0h27v18H0z"/><path fill="#fedd00" d="M13.5 2 25 9l-11.5 7L2 9z"/><circle cx="13.5" cy="9" r="4" fill="#012169"/><path fill="none" stroke="#fff" stroke-width=".8" d="M9.7 8.2q4.5-.8 7.4 2.4"/>')],
    es: ['Español', box('<path fill="#aa151b" d="M0 0h27v18H0z"/><path fill="#f1bf00" d="M0 4.5h27v9H0z"/><path fill="#aa151b" d="M6 6.5h4V10q0 2-2 2t-2-2z"/>')],
    it: ['Italiano', box('<path fill="#009246" d="M0 0h9v18H0z"/><path fill="#fff" d="M9 0h9v18H9z"/><path fill="#ce2b37" d="M18 0h9v18h-9z"/>')],
    de: ['Deutsch', rows('#000', '#d00', '#ffce00')],
    ru: ['Русский', rows('#fff', '#0039a6', '#d52b1e')],
    ja: ['日本語', box('<path fill="#fff" d="M0 0h27v18H0z"/><circle cx="13.5" cy="9" r="5.4" fill="#bc002d"/>')],
    zh: ['中文', box(`<path fill="#de2910" d="M0 0h27v18H0z"/><g fill="#ffde00">${star(4.5, 4.5, 2.7)}${star(9, 1.8, 1)}${star(10.8, 3.6, 1)}${star(10.8, 6.3, 1)}${star(9, 8.1, 1)}</g>`)],
    ko: ['한국어', box(`<path fill="#fff" d="M0 0h27v18H0z"/><g transform="rotate(33.7 13.5 9)"><circle cx="13.5" cy="9" r="4.5" fill="#0047a0"/><path fill="#cd2e3a" d="M9 9a4.5 4.5 0 0 1 9 0 2.25 2.25 0 0 1-4.5 0A2.25 2.25 0 0 0 9 9z"/></g>${trigram(5.5, 4, -56, [1, 1, 1])}${trigram(21.5, 4, 56, [0, 1, 0])}${trigram(5.5, 14, 56, [1, 0, 1])}${trigram(21.5, 14, -56, [0, 0, 0])}`)],
  };
  const ALIASES = { br: 'pt', us: 'en', jp: 'ja', cn: 'zh', kr: 'ko' };
  const FONTS = { ru: 'Pixelify+Sans', ja: 'DotGothic16' };
  const ZONES = {
    pt: /^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Belem|Araguaina|Santarem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Eirunepe|Noronha)|Europe\/Lisbon|Atlantic\/(Madeira|Azores))$/,
    es: /^(Europe\/Madrid|Atlantic\/Canary|America\/(Argentina\/.+|Buenos_Aires|Mexico_City|Monterrey|Cancun|Tijuana|Bogota|Lima|Santiago|Caracas|Guayaquil|La_Paz|Montevideo|Asuncion|Havana|Santo_Domingo|Guatemala|Costa_Rica|Panama|El_Salvador|Tegucigalpa|Managua))$/,
    it: /^Europe\/(Rome|San_Marino|Vatican)$/,
    de: /^Europe\/(Berlin|Busingen|Vienna|Vaduz)$/,
    ru: /^(Europe\/(Moscow|Kaliningrad|Samara|Volgograd)|Asia\/(Yekaterinburg|Omsk|Novosibirsk|Krasnoyarsk|Irkutsk|Yakutsk|Vladivostok|Magadan|Kamchatka))$/,
    ja: /^Asia\/Tokyo$/,
    zh: /^Asia\/(Shanghai|Urumqi)$/,
    ko: /^Asia\/Seoul$/,
  };

  const match = (tag) => {
    const code = (tag || '').toLowerCase().split(/[-_]/)[0];
    return Object.keys(LANGS).find((known) => known === (ALIASES[code] || code));
  };
  const fromZone = () => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return Object.keys(ZONES).find((code) => ZONES[code].test(zone));
  };

  const chosen = match(new URLSearchParams(location.search).get('lang'));
  const lang = chosen || (navigator.languages || [navigator.language]).map(match).find(Boolean) || fromZone() || 'en';

  const root = document.documentElement;
  root.lang = { pt: 'pt-BR', zh: 'zh-Hans' }[lang] || lang;

  const ready = new Promise((done) => document.addEventListener('DOMContentLoaded', done));
  let strings = Promise.resolve(null);
  if (lang !== 'en') {
    // Keep the English text from flashing; show the page anyway if the translation is slow
    root.style.visibility = 'hidden';
    setTimeout(() => { root.style.visibility = ''; }, 2000);
    strings = fetch(`${base}${lang}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (FONTS[lang]) {
      const font = document.createElement('link');
      font.rel = 'stylesheet';
      font.href = `https://fonts.googleapis.com/css2?family=${FONTS[lang]}&display=swap`;
      document.head.append(font);
    }
  }

  const translate = (t) => {
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const text = t[el.dataset.i18n];
      if (!text) continue;
      const icon = el.querySelector(':scope > svg');
      const links = [...el.querySelectorAll('a')];
      el.innerHTML = text.replace(/\{(\d):([^}]*)\}/g, (_, i, label) => {
        const a = links[i].cloneNode();
        a.textContent = label;
        return a.outerHTML;
      });
      if (icon) el.prepend(icon, ' ');
      // A caption also describes its picture or clip
      const media = el.closest('figure')?.querySelector('img, video');
      if (media) media.setAttribute(media.matches('img') ? 'alt' : 'aria-label', text);
    }
    for (const el of document.querySelectorAll('[data-i18n-attr]')) {
      const [attr, key] = el.dataset.i18nAttr.split(':');
      if (t[key]) el.setAttribute(attr, t[key]);
    }
  };

  const withLang = (href, code) => {
    const url = new URL(href);
    url.searchParams.set('lang', code);
    return url.href;
  };

  const addPicker = () => {
    const picker = document.createElement('details');
    picker.className = 'lang';
    picker.innerHTML = `<summary aria-label="Language: ${LANGS[lang][0]}">${LANGS[lang][1]}</summary><ul>` +
      Object.entries(LANGS).map(([code, [name, flag]]) => `<li><a lang="${code}">${flag} ${name}</a></li>`).join('') + '</ul>';
    for (const a of picker.querySelectorAll('a')) {
      a.href = withLang(location.href, a.lang);
      if (a.lang === lang) a.setAttribute('aria-current', 'true');
    }
    document.body.prepend(picker);
    document.addEventListener('click', (e) => { if (!picker.contains(e.target)) picker.open = false; });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && picker.open) { picker.open = false; picker.firstChild.focus(); }
    });
  };

  Promise.all([strings, ready]).then(([t]) => {
    if (t) translate(t);
    else root.lang = 'en';
    // A language chosen in the URL follows the visitor to the other pages
    if (chosen) {
      for (const a of document.querySelectorAll('a[href]')) {
        if (a.origin === location.origin && a.pathname.endsWith('/')) a.href = withLang(a.href, chosen);
      }
    }
    addPicker();
  }).finally(() => { root.style.visibility = ''; });
})();
