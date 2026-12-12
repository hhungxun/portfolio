export function initReader() {
  const reader = document.querySelector<HTMLElement>('[data-reader]');
  if (!reader) return;
  const viewport = reader.querySelector<HTMLElement>('.reader-viewport')!;
  const poem = reader.querySelector<HTMLElement>('[data-poem]')!;
  const pager = reader.querySelector<HTMLElement>('[data-pager]')!;
  const counter = pager.querySelector('output')!;
  const night = reader.querySelector<HTMLButtonElement>('[data-night]')!;
  const sizes = [1, 1.2, 1.4, 1.65, 1.9];
  let size = 1;
  let mode = 'scroll';
  try {
    const saved = Number(localStorage.getItem('reader-size') ?? 1);
    if (Number.isInteger(saved) && saved >= 0 && saved < sizes.length) size = saved;
    if (localStorage.getItem('reader-mode') === 'pages') mode = 'pages';
  } catch {}

  function vertical() { return poem.dataset.dir === 'vertical'; }
  function scroller() { return vertical() ? poem : viewport; }
  function updatePager() {
    const el = scroller();
    const width = el.clientWidth;
    if (!width || mode !== 'pages') return;
    const max = Math.max(0, el.scrollWidth - width);
    const offset = Math.abs(el.scrollLeft);
    const total = Math.ceil(max / width) + 1;
    const page = offset >= max - 1 ? total : Math.floor((offset + 1) / width) + 1;
    counter.value = page + ' / ' + total;
    pager.querySelector<HTMLButtonElement>('[data-turn="-1"]')!.disabled = offset < 1;
    pager.querySelector<HTMLButtonElement>('[data-turn="1"]')!.disabled = offset >= max - 1;
  }
  function render() {
    reader!.dataset.reading = mode;
    reader!.style.setProperty('--reader-size', sizes[size] + 'rem');
    reader!.style.setProperty('--reader-width', viewport.clientWidth + 'px');
    pager.hidden = mode !== 'pages';
    for (const btn of reader!.querySelectorAll<HTMLButtonElement>('[data-mode]'))
      btn.setAttribute('aria-pressed', String(mode === btn.dataset.mode));
    for (const btn of reader!.querySelectorAll<HTMLButtonElement>('[data-size]'))
      btn.disabled = sizes[size + Number(btn.dataset.size)] === undefined;
    updatePager();
  }
  function turn(step: number) {
    const el = scroller();
    const width = el.clientWidth;
    if (!width) return;
    const pos = Math.abs(el.scrollLeft) / width;
    const next = step > 0 ? Math.floor(pos + 0.001) + 1 : Math.ceil(pos - 0.001) - 1;
    el.scrollLeft = (vertical() ? -1 : 1) * next * width;
    updatePager();
  }
  function syncNight() {
    night.setAttribute('aria-pressed', String(document.documentElement.classList.contains('dark')));
  }
  night.addEventListener('click', () => document.getElementById('theme-toggle')?.click());
  new MutationObserver(syncNight).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  syncNight();
  reader.addEventListener('click', event => {
    const btn = (event.target as Element).closest('button');
    if (!btn) return;
    if (btn.dataset.turn) return turn(Number(btn.dataset.turn));
    if (btn.dataset.mode) mode = btn.dataset.mode;
    else if (btn.dataset.size) size += Number(btn.dataset.size);
    else return;
    try {
      localStorage.setItem('reader-size', String(size));
      localStorage.setItem('reader-mode', mode);
    } catch {}
    viewport.scrollLeft = poem.scrollLeft = 0;
    render();
  });
  viewport.addEventListener('keydown', event => {
    if (mode !== 'pages' || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    turn((event.key === 'ArrowRight') !== vertical() ? 1 : -1);
  });
  viewport.addEventListener('scroll', updatePager, true);
  new MutationObserver(render).observe(poem, { attributes: true, attributeFilter: ['data-dir'] });
  new ResizeObserver(render).observe(viewport);
  document.fonts.ready.then(render);
  render();
}
