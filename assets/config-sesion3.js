// ===================================================================
// SESIÓN 3 – se suma a config.js y config-sesion2.js (no toca tu URL de Google Sheets)
// ===================================================================
(function () {
  const C = window.CURSO;
  Object.assign(C.actividades, {
    kits:     { abre: '2026-12-14T18:30:00-04:00', cierra: null },
    proyecto: { abre: '2026-12-14T20:30:00-04:00', cierra: '2026-12-22T23:59:00-04:00' /* ampliado a pedido de iQuattro */ },
  });
  C.proximas = [
    { sesion: 4, fecha: 'Miércoles 16 de diciembre', titulo: 'Conectores, panorama y cierre' },
  ];
})();
