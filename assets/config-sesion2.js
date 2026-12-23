// ===================================================================
// SESIÓN 2 – se suma a config.js (no reemplaza tu URL de Google Sheets)
// ===================================================================
(function () {
  const C = window.CURSO;
  Object.assign(C.actividades, {
    prompts:       { abre: '2026-12-09T18:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
    correo:        { abre: '2026-12-09T18:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
    recursos:      { abre: null, cierra: null },
    personalizado: { abre: '2026-12-09T20:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
  });
  // Área de Marketing en la lista de cargos (antes de "Otro")
  if (C.cargos.indexOf('Área de Marketing') === -1) {
    const i = C.cargos.indexOf('Otro');
    C.cargos.splice(i < 0 ? C.cargos.length : i, 0, 'Área de Marketing');
  }
  // El diagnóstico queda abierto hasta la sesión 3
  C.actividades.diagnostico.cierra = '2026-12-23T12:00:00-04:00';
  C.proximas = [
    { sesion: 3, fecha: 'Lunes 14 de diciembre', titulo: 'Documentos, datos y entregables' },
    { sesion: 4, fecha: 'Miércoles 16 de diciembre', titulo: 'Conectores, panorama y cierre' },
  ];
})();
