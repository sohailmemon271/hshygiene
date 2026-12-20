// Client-side filter/search. All products are already in the HTML for crawlers.
const root = document.querySelector<HTMLElement>('[data-shop]');
if (root) {
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('.chip'));
  const q = root.querySelector<HTMLInputElement>('[data-q]')!;
  const count = root.querySelector<HTMLElement>('[data-count]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  let cat = 'all';
  const apply = () => {
    const term = q.value.trim().toLowerCase();
    let n = 0;
    cards.forEach((c) => {
      const ok = (cat === 'all' || c.dataset.cat === cat) && (!term || (c.dataset.search || '').includes(term));
      c.hidden = !ok;
      if (ok) { n++; c.classList.add('in'); }
    });
    count.textContent = root.dataset.lang === 'ur' ? (n === 1 ? '1 پروڈکٹ' : `${n} پروڈکٹس`) : `${n} product${n === 1 ? '' : 's'}`;
    empty.hidden = n > 0;
  };
  chips.forEach((b) => b.addEventListener('click', () => {
    cat = b.dataset.cat || 'all';
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  }));
  q.addEventListener('input', apply);
  const hash = location.hash.slice(1);
  const pre = chips.find((c) => c.dataset.cat === hash);
  if (pre) pre.click();
}
