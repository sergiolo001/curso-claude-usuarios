// Utilidades compartidas por todas las actividades
(function () {
  const C = window.CURSO;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('ccu_' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('ccu_' + k, JSON.stringify(v)); } catch (e) {} },
  };
  const preview = /[?&]preview=1/.test(location.search);

  function estado(id) {
    const a = C.actividades[id];
    const now = Date.now();
    if (preview) return { abierta: true };
    if (a.abre && now < Date.parse(a.abre)) return { abierta: false, motivo: 'pronto', fecha: new Date(a.abre) };
    if (a.cierra && now > Date.parse(a.cierra)) return { abierta: false, motivo: 'cerrada', fecha: new Date(a.cierra) };
    return { abierta: true };
  }
  function fmt(d) {
    return d.toLocaleString('es-BO', { timeZone: 'America/La_Paz', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  }

  // Formulario de identificación reutilizable
  function identidad(container, onReady) {
    const prev = store.get('alumno') || {};
    container.innerHTML = `
      <div class="card white">
        <h3>¿Quién eres?</h3>
        <p class="muted" style="margin:0">Tu nombre se usa solo para registrar tu nota.</p>
        <label for="nom">Nombre y apellido</label>
        <input id="nom" type="text" autocomplete="name" value="${(prev.nombre || '').replace(/"/g, '&quot;')}">
        <label for="car">Cargo</label>
        <select id="car"><option value="">Elige tu cargo</option>${C.cargos.map(c => `<option ${prev.cargo === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
        <div style="margin-top:18px"><button class="btn" id="go">Empezar</button></div>
        <p id="err" class="muted hidden" style="color:var(--bad)">Completa tu nombre y tu cargo.</p>
      </div>`;
    container.querySelector('#go').onclick = () => {
      const nombre = container.querySelector('#nom').value.trim();
      const cargo = container.querySelector('#car').value;
      if (nombre.length < 3 || !cargo) { container.querySelector('#err').classList.remove('hidden'); return; }
      const al = { nombre, cargo };
      store.set('alumno', al);
      onReady(al);
    };
  }

  // Envío a Google Sheets (Apps Script). No bloquea si falla.
  async function enviar(actividad, datos) {
    if (!C.sheetsUrl) return { ok: false, motivo: 'sin-url' };
    try {
      await fetch(C.sheetsUrl, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ actividad, fecha: new Date().toISOString(), ...datos }),
      });
      return { ok: true };
    } catch (e) { return { ok: false, motivo: 'red' }; }
  }
  async function ranking(actividad) {
    if (!C.sheetsUrl) return null;
    try {
      const r = await fetch(C.sheetsUrl + '?accion=ranking&actividad=' + encodeURIComponent(actividad));
      return await r.json();
    } catch (e) { return null; }
  }
  function bloqueo(container, est) {
    container.innerHTML = `<div class="card"><span class="tag lock">${est.motivo === 'pronto' ? 'Aún no disponible' : 'Cerrada'}</span>
      <h2 style="margin-top:12px">${est.motivo === 'pronto' ? 'Esta actividad se habilita el ' + fmt(est.fecha) : 'El plazo de esta actividad terminó el ' + fmt(est.fecha)}</h2>
      <p><a href="../">Volver a la página del curso</a></p></div>`;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  window.UTIL = { store, estado, fmt, identidad, enviar, ranking, bloqueo, esc, preview };
})();
