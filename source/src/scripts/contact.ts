// Builds a WhatsApp message from the form. Nothing is sent by this site; the visitor
// reviews and sends the message inside WhatsApp.
const form = document.querySelector<HTMLFormElement>('[data-contact]');
if (form) {
  const WA = '923212116197';
  const type = form.querySelector<HTMLSelectElement>('[name=type]')!;
  const status = document.querySelector<HTMLElement>('[data-status]')!;
  const UR = document.documentElement.lang.startsWith('ur');
  const label: Record<string, string> = UR
    ? { general: 'عمومی انکوائری', product: 'پروڈکٹ کی انکوائری', wholesale: 'ہول سیل / بلک انکوائری', refund: 'ریفنڈ میں مدد' }
    : { general: 'General inquiry', product: 'Product inquiry', wholesale: 'Wholesale / bulk inquiry', refund: 'Refund assistance' };
  const L = UR
    ? { hello: 'السلام علیکم HS Hygiene،', name: 'نام', phone: 'فون', product: 'پروڈکٹ', products: 'پروڈکٹس', biz: 'کاروبار کا نام', qty: 'مطلوبہ مقدار', area: 'ڈیلیوری ایریا', order: 'آرڈر کا حوالہ', reason: 'ریفنڈ کی درخواست کی وجہ', photos: '(جہاں ضروری ہو میں اسی چیٹ میں تصاویر بھیجوں گا/گی۔)', details: 'تفصیل', message: 'پیغام',
        open: 'واٹس ایپ آپ کے تیار پیغام کے ساتھ کھلنا چاہیے۔ جب تک آپ وہاں بھیجیں نہ دبائیں، کچھ نہیں بھیجا جاتا۔ اگر نہ کھلے تو ', tap: 'واٹس ایپ کھولنے کے لیے یہاں دبائیں', end: '۔' }
    : { hello: 'Assalam o Alaikum HS Hygiene,', name: 'Name', phone: 'Phone', product: 'Product', products: 'Products', biz: 'Business name', qty: 'Quantity needed', area: 'Delivery area', order: 'Order reference', reason: 'Reason for refund request', photos: '(I will send photos on this chat where applicable.)', details: 'Details', message: 'Message',
        open: 'WhatsApp should open with your message ready. Nothing is sent until you press send there. If it did not open, ', tap: 'tap here to open WhatsApp', end: '.' };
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
    const lines = [L.hello, `${label[t]}`, ''];
    const add = (k: string, l: string) => { if (g(k)) lines.push(`${l}: ${g(k)}`); };
    add('name', L.name); add('phone', L.phone);
    if (t === 'product') add('product', L.product);
    if (t === 'wholesale') { add('business', L.biz); add('product', L.products); add('quantity', L.qty); add('area', L.area); }
    if (t === 'refund') { add('order', L.order); add('product', L.product); add('reason', L.reason); lines.push(L.photos); }
    add('message', t === 'refund' ? L.details : L.message);
    const url = `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
    status.innerHTML = '';
    const p = document.createElement('span');
    p.textContent = L.open;
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = L.tap;
    status.append(p, a, L.end);
    window.open(url, '_blank', 'noopener');
  });
}
