import { aapne, nokkel } from './kode.js';

const form = document.querySelector('form');
const feedback = document.querySelector('[role=status]');
const button = form.querySelector('button[type=submit], button:not([type])');
const input = form.querySelector('input');
const root = new URL('./', location.href);
const show = form.querySelector('.vis');
// En åpen fane kan fortsatt ha den gamle siden uten visningsknapp.
if (show) {
  show.hidden = false;
  show.addEventListener('click', () => {
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    show.setAttribute('aria-pressed', String(visible));
  });
}
input.addEventListener('input', () => {
  if (input.hasAttribute('aria-invalid')) {
    input.removeAttribute('aria-invalid');
    feedback.textContent = '';
  }
});

async function start({ html, paths }, key) {
  const sw = navigator.serviceWorker;
  const id = crypto.randomUUID();
  sw.addEventListener('message', event => {
    if (event.data?.id === id && event.source === sw.controller) {
      event.ports[0].postMessage({ key, paths });
    }
  });
  addEventListener('pagehide', () => sw.controller?.postMessage({ close: id }));
  await sw.register(new URL('port.js', root), { scope: root.href, updateViaCache: 'none' });
  if (!sw.controller || !sw.controller.scriptURL.startsWith(root.href)) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Ingen arbeider')), 12000);
      sw.addEventListener('controllerchange', () => { clearTimeout(timer); resolve(); }, { once: true });
    });
  }
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const base = document.createElement('base');
  base.href = new URL('spill/' + id + '/', root);
  document.head.prepend(base);
  const entry = doc.querySelector('script[type=module]').getAttribute('src');
  const styles = [...doc.querySelectorAll('link[rel=stylesheet]')].map(link => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = link.getAttribute('href');
    const ready = new Promise((ok, fail) => { css.onload = ok; css.onerror = fail; });
    document.head.append(css);
    return ready;
  });
  await Promise.all(styles);
  document.querySelector('#portstil').remove();
  document.head.append(...doc.querySelectorAll('style,link[rel=icon]'));
  document.body.replaceChildren(...doc.body.childNodes);
  await import(new URL(entry, base.href).href);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (button.disabled) return;
  if (!navigator.serviceWorker || !crypto.subtle) {
    feedback.textContent = 'Åpne lenken i et vanlig nettleservindu med HTTPS.';
    return;
  }
  button.disabled = true;
  input.readOnly = true;
  input.removeAttribute('aria-invalid');
  feedback.textContent = 'Sjekker koden …';
  try {
    const key = await nokkel(input.value);
    const res = await fetch(new URL('start.bin', root), { cache: 'no-store' });
    if (!res.ok) throw new Error('Mangler spillpakke');
    const bytes = new Uint8Array(await res.arrayBuffer());
    let data;
    try {
      data = await aapne(key, 'start.bin', bytes);
    } catch {
      input.setAttribute('aria-invalid', 'true');
      feedback.textContent = 'Feil kode. Prøv igjen.';
      input.focus();
      input.select();
      return;
    }
    input.value = '';
    feedback.textContent = 'Åpner garasjen …';
    await start(JSON.parse(new TextDecoder().decode(data)), key);
  } catch (err) {
    console.error('Oppstart mislyktes', err);
    feedback.textContent = 'Kunne ikke åpne spillet. Last siden på nytt i et vanlig nettleservindu.';
    if (!form.isConnected) document.body.append(feedback);
  } finally {
    input.readOnly = false;
    button.disabled = false;
  }
});
button.disabled = false;
