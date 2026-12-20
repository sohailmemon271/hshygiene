// Builds a WhatsApp message from the form. Nothing is sent by this site; the visitor
// reviews and sends the message inside WhatsApp.
const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) {
  const WA = '923212116197';
  const type = form.querySelector<HTMLSelectElement>('[name=type]')!;
  const status = document.querySelector<HTMLElement>('[data-status]')!;
  const label: Record<string, string> = { general: 'General inquiry', product: 'Product inquiry', wholesale: 'Wholesale / bulk inquiry', refund: 'Refund assistance' };
  const toggle = () => {
    form.querySelectorAll<HTMLElement>('[data-for]').forEach((el) => {
      const show = (el.dataset.for || '').split(' ').includes(type.value);
      el.hidden = !show;
      el.querySelectorAll('input,select,textarea').forEach((i) => ((i as HTMLInputElement).disabled = !show));
    });
  };
  const wanted = new URLSearchParams(location.search).get('type');
  if (wanted && label[wanted]) type.value = wanted;
  type.addEventListener('change', toggle);
  toggle();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const g = (k: string) => String(d.get(k) ?? '').trim();
    const t = g('type');
    const lines = [`Assalam o Alaikum HS Hygiene,`, `${label[t]}`, ''];
    const add = (k: string, l: string) => { if (g(k)) lines.push(`${l}: ${g(k)}`); };
    add('name', 'Name'); add('phone', 'Phone');
    if (t === 'product') add('product', 'Product');
    if (t === 'wholesale') { add('business', 'Business name'); add('product', 'Products'); add('quantity', 'Quantity needed'); add('area', 'Delivery area'); }
    if (t === 'refund') { add('order', 'Order reference'); add('product', 'Product'); add('reason', 'Reason for refund request'); lines.push('(I will send photos on this chat where applicable.)'); }
    add('message', t === 'refund' ? 'Details' : 'Message');
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
    status.innerHTML = '';
    const p = document.createElement('span');
    p.textContent = 'WhatsApp should open with your message ready. Nothing is sent until you press send there. If it did not open, ';
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'tap here to open WhatsApp';
    status.append(p, a, '.');
    window.open(url, '_blank', 'noopener');
  });
}
