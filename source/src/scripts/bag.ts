// Lightweight product bag. Stored in localStorage only; nothing is sent anywhere
// until the visitor presses the WhatsApp button.
type Line = { pid: string; vid: string; qty: number };
type Cat = { id: string; name: string; url: string; thumb: string; variants: { id: string; label: string }[]; en?: string; variantsEn?: { id: string; label: string }[] };
const UR = document.documentElement.lang.startsWith('ur');

const KEY = 'hs-bag-v1';
const WA = '923212116197';
const SITE = 'https://hshygiene.com';
let memory: Line[] = [];

const catalog: Cat[] = JSON.parse(document.getElementById('hs-catalog')?.textContent || '[]');
const byId = (id: string) => catalog.find((c) => c.id === id);

function load(): Line[] {
  try {
    const raw = localStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data.filter((l) => byId(l.pid) && l.qty > 0).map((l) => ({ pid: l.pid, vid: l.vid, qty: Math.min(999, Math.floor(l.qty)) })) : [];
  } catch { return memory; }
}
function save(lines: Line[]) {
  memory = lines;
  try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* storage unavailable: keep in memory */ }
}

const dlg = document.getElementById('bag') as HTMLDialogElement | null;
const list = document.querySelector<HTMLUListElement>('[data-bag-list]');
const empty = document.querySelector<HTMLElement>('[data-bag-empty]');
const form = document.querySelector<HTMLElement>('[data-bag-form]');
const foot = document.querySelector<HTMLElement>('[data-bag-foot]');
const send = document.querySelector<HTMLAnchorElement>('[data-bag-send]');
const badge = document.querySelector<HTMLElement>('[data-bag-count]');

function message(lines: Line[]): string {
  const name = (document.querySelector<HTMLInputElement>('[data-f-name]')?.value || '').trim();
  const area = (document.querySelector<HTMLInputElement>('[data-f-area]')?.value || '').trim();
  const note = (document.querySelector<HTMLTextAreaElement>('[data-f-note]')?.value || '').trim();
  const rows = lines.map((l, i) => {
    const p = byId(l.pid)!;
    // Product and variant names go to WhatsApp in English (as printed on the packs), even from Urdu pages.
    const pname = p.en ?? p.name;
    const v = (p.variantsEn ?? p.variants).find((x) => x.id === l.vid);
    return `${i + 1}. ${pname}${v && p.variants.length > 1 ? ` - ${v.label}` : ''} x ${l.qty}\n   ${SITE}${p.url}`;
  });
  if (UR) return [
    'السلام علیکم HS Hygiene،',
    'میں درج ذیل پروڈکٹس کے بارے میں معلوم کرنا چاہتا/چاہتی ہوں:',
    '',
    ...rows,
    '',
    ...(name ? [`نام: ${name}`] : []),
    ...(area ? [`ڈیلیوری ایریا: ${area}`] : []),
    ...(note ? [`نوٹ: ${note}`] : []),
    'براہِ کرم قیمت، دستیابی اور ڈیلیوری کی تفصیل بتائیں۔',
  ].join('\n');
  return [
    'Assalam o Alaikum HS Hygiene,',
    'I would like to enquire about the following products:',
    '',
    ...rows,
    '',
    ...(name ? [`Name: ${name}`] : []),
    ...(area ? [`Delivery area: ${area}`] : []),
    ...(note ? [`Notes: ${note}`] : []),
    'Please share the prices, availability and delivery details.',
  ].join('\n');
}

function render() {
  const lines = load();
  const total = lines.reduce((s, l) => s + l.qty, 0);
  if (badge) { badge.textContent = String(total); badge.hidden = total === 0; }
  if (!list) return;
  list.replaceChildren();
  lines.forEach((l, idx) => {
    const p = byId(l.pid)!;
    const v = p.variants.find((x) => x.id === l.vid);
    const li = document.createElement('li');
    li.className = 'bag-item';
    li.innerHTML = `<img alt="" width="64" height="64"><div><h3></h3><p class="v"></p><div class="ctl"><div class="qty"><button type="button" data-d="-1" aria-label="${UR ? 'مقدار کم کریں' : 'Decrease quantity'}">−</button><input type="number" min="1" max="999" inputmode="numeric" aria-label="${UR ? 'مقدار' : 'Quantity'}"><button type="button" data-d="1" aria-label="${UR ? 'مقدار بڑھائیں' : 'Increase quantity'}">+</button></div><button type="button" class="link-btn" data-rm>${UR ? 'ہٹائیں' : 'Remove'}</button></div></div>`;
    (li.querySelector('img') as HTMLImageElement).src = p.thumb;
    li.querySelector('h3')!.textContent = p.name;
    li.querySelector('.v')!.textContent = v && p.variants.length > 1 ? `${UR ? 'ویریئنٹ' : 'Variant'}: ${v.label}` : '';
    (li.querySelector('.qty') as HTMLElement).setAttribute('dir', 'ltr');
    const input = li.querySelector('input') as HTMLInputElement;
    input.value = String(l.qty);
    const set = (q: number) => { const all = load(); if (q < 1) all.splice(idx, 1); else all[idx].qty = Math.min(999, q); save(all); render(); };
    li.querySelectorAll<HTMLButtonElement>('[data-d]').forEach((b) => b.addEventListener('click', () => set(l.qty + Number(b.dataset.d))));
    input.addEventListener('change', () => set(parseInt(input.value, 10) || 1));
    li.querySelector('[data-rm]')!.addEventListener('click', () => set(0));
    list.appendChild(li);
  });
  const has = lines.length > 0;
  if (empty) empty.hidden = has;
  if (form) form.hidden = !has;
  if (foot) foot.hidden = !has;
  if (send && has) send.href = `https://wa.me/${WA}?text=${encodeURIComponent(message(lines))}`;
}

export function addToBag(pid: string, vid: string, qty: number) {
  const lines = load();
  const hit = lines.find((l) => l.pid === pid && l.vid === vid);
  if (hit) hit.qty = Math.min(999, hit.qty + qty); else lines.push({ pid, vid, qty });
  save(lines);
  render();
}
(window as any).hsBag = { add: addToBag, open: () => dlg?.showModal() };

document.querySelectorAll('[data-open-bag]').forEach((b) => b.addEventListener('click', () => { render(); dlg?.showModal(); }));
document.querySelector('[data-close-bag]')?.addEventListener('click', () => dlg?.close());
dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
document.querySelector('[data-bag-clear]')?.addEventListener('click', () => { save([]); render(); });
dlg?.querySelectorAll('[data-f-name],[data-f-area],[data-f-note]').forEach((el) => el.addEventListener('input', render));
window.addEventListener('storage', render);
render();
