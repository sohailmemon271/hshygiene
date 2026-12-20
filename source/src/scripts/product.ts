const root = document.querySelector<HTMLElement>('[data-product]');
if (root) {
  const id = root.dataset.id!;
  const name = root.dataset.name!;
  const url = root.dataset.url!;
  const multi = root.dataset.multi === 'true';
  const qtyEl = root.querySelector<HTMLInputElement>('[data-qty]')!;
  const wa = root.querySelector<HTMLAnchorElement>('[data-wa]')!;
  const added = root.querySelector<HTMLElement>('[data-added]')!;
  const variantEls = () => Array.from(root.querySelectorAll<HTMLInputElement>('input[name=variant]'));
  const chosen = () => (variantEls().find((v) => v.type === 'hidden' || v.checked) ?? variantEls()[0]);
  const label = () => { const el = chosen(); return multi ? (el.closest('label')?.textContent || '').trim() : ''; };
  const UR = document.documentElement.lang.startsWith('ur');
  const qty = () => Math.max(1, Math.min(999, parseInt(qtyEl.value, 10) || 1));

  const refresh = () => {
    const l = label();
    const text = UR
      ? `السلام علیکم HS Hygiene، میں آرڈر کرنا چاہتا/چاہتی ہوں:\n${name}${l ? ` - ${l}` : ''} x ${qty()}\n${url}\nبراہِ کرم قیمت اور دستیابی بتائیں۔`
      : `Hello HS Hygiene, I would like to order:\n${name}${l ? ` - ${l}` : ''} x ${qty()}\n${url}\nPlease share the price and availability.`;
    wa.href = `https://wa.me/923212116197?text=${encodeURIComponent(text)}`;
  };
  root.querySelectorAll<HTMLButtonElement>('[data-q]').forEach((b) => b.addEventListener('click', () => { qtyEl.value = String(Math.max(1, qty() + Number(b.dataset.q))); refresh(); }));
  qtyEl.addEventListener('input', refresh);
  qtyEl.addEventListener('change', () => { qtyEl.value = String(qty()); refresh(); });
  variantEls().forEach((v) => v.addEventListener('change', refresh));
  root.querySelector('[data-add]')!.addEventListener('click', () => {
    (window as any).hsBag?.add(id, chosen().value, qty());
    const l = label();
    added.textContent = UR ? `${qty()} × ${root.dataset.nameUr || name}${l ? ` (${l})` : ''} آپ کے بیگ میں شامل ہو گیا۔` : `Added ${qty()} × ${name}${l ? ` (${l})` : ''} to your bag.`;
  });

  const slides = root.querySelectorAll<HTMLElement>('[data-slide]');
  const thumbs = root.querySelectorAll<HTMLButtonElement>('[data-thumb]');
  thumbs.forEach((t) => t.addEventListener('click', () => {
    const i = Number(t.dataset.thumb);
    slides.forEach((s, n) => (s.hidden = n !== i));
    thumbs.forEach((x, n) => x.setAttribute('aria-current', String(n === i)));
  }));
  refresh();
}
