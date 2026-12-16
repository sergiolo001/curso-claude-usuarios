// ===================================================================
// SESIÓN 4 – se suma a config.js, config-sesion2.js y config-sesion3.js
// (no toca tu URL de Google Sheets)
// ===================================================================
(function () {
  const C = window.CURSO;
  Object.assign(C.actividades, {
    // Prueba final: se habilita en clase y cierra el mismo miércoles a las 23:59.
    // Si quieres darle más plazo a quien falte, cambia la fecha de "cierra".
    prueba: { abre: '2026-12-16T20:30:00-04:00', cierra: '2026-12-16T23:59:00-04:00' },
  });
  C.proximas = []; // ya no quedan sesiones
})();
