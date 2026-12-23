// Contador regresivo para el cierre del proyecto final.
// Uso: <div data-contador="proyecto" data-link="proyecto/"></div>
// Opcionales: data-titulo, data-sub, data-boton, data-grande="1" (cronómetro grande)
(function () {
  const css = `
  .cd { background: var(--ink); color: var(--cream); border-radius: 14px; padding: 18px 20px; }
  .cd .cd-k { font-size: 12px; font-weight: bold; letter-spacing: .18em; text-transform: uppercase; color: var(--clay); }
  .cd .cd-t { font-family: var(--serif); font-size: 22px; margin: 6px 0 12px; }
  .cd .cd-n { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; max-width: 420px; }
  .cd .cd-n div { background: #2B2A28; border-radius: 10px; padding: 10px 4px; text-align: center; }
  .cd .cd-n b { display: block; font-family: var(--serif); font-size: 30px; color: var(--clay); line-height: 1.1; font-weight: normal; }
  .cd .cd-n span { font-size: 12px; color: #CFC5B5; }
  .cd .cd-f { margin: 12px 0 0; font-size: 14px; color: #CFC5B5; }
  .cd .btn { margin-top: 14px; }
  .cd.urg .cd-n b { color: #F2B8A2; }
  .cd.big { padding: 28px 24px; text-align: center; border: 3px solid var(--clay); }
  .cd.big .cd-k { font-size: 14px; }
  .cd.big .cd-t { font-size: 30px; margin: 8px 0 18px; }
  .cd.big .cd-n { max-width: 760px; margin: 0 auto; gap: 12px; }
  .cd.big .cd-n div { padding: 18px 4px; }
  .cd.big .cd-n b { font-size: clamp(44px, 11vw, 96px); }
  .cd.big .cd-n span { font-size: 15px; }
  .cd.big .cd-f { font-size: 16px; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const pad = n => String(n).padStart(2, '0');
  function montar(el) {
    const a = (window.CURSO && CURSO.actividades[el.dataset.contador]) || {};
    if (!a.cierra) return;
    const fin = Date.parse(a.cierra);
    const fecha = el.dataset.fecha || '';
    const hm = String(a.cierra).slice(11, 16);
    const hora = hm === '12:00' ? '12:00 del mediodía' : hm;
    const link = el.dataset.link;
    const q = (typeof UTIL !== 'undefined' && UTIL.preview) ? '?preview=1' : '';
    const titulo = el.dataset.titulo || 'Proyecto final';
    const subt = el.dataset.sub || 'Tiempo para entregar';
    const boton = el.dataset.boton || 'Entregar mi proyecto';
    el.innerHTML = `<div class="cd${el.dataset.grande ? ' big' : ''}"><div class="cd-k">${titulo}</div>
      <div class="cd-t">${subt}</div>
      <div class="cd-n"><div><b data-u="d">0</b><span>días</span></div><div><b data-u="h">00</b><span>horas</span></div><div><b data-u="m">00</b><span>minutos</span></div><div><b data-u="s">00</b><span>segundos</span></div></div>
      <p class="cd-f">${el.dataset.pie || `Cierra el ${fecha} a las ${hora} (hora de Bolivia).`}</p>
      ${link ? `<a class="btn" href="${link}${q}">${boton}</a>` : ''}</div>`;
    const box = el.querySelector('.cd');
    function tick() {
      let r = Math.max(0, fin - Date.now());
      if (r === 0) {
        box.innerHTML = `<div class="cd-k">${titulo}</div><div class="cd-t">Plazo cerrado</div><p class="cd-f">El plazo terminó el ${fecha} a las ${hora}.</p>`;
        clearInterval(iv); return;
      }
      const d = Math.floor(r / 864e5); r -= d * 864e5;
      const h = Math.floor(r / 36e5); r -= h * 36e5;
      const m = Math.floor(r / 6e4); r -= m * 6e4;
      const s = Math.floor(r / 1e3);
      box.querySelector('[data-u=d]').textContent = d;
      box.querySelector('[data-u=h]').textContent = pad(h);
      box.querySelector('[data-u=m]').textContent = pad(m);
      box.querySelector('[data-u=s]').textContent = pad(s);
      box.classList.toggle('urg', d === 0);
    }
    const iv = setInterval(tick, 1000); tick();
  }
  function init() { document.querySelectorAll('[data-contador]').forEach(montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
