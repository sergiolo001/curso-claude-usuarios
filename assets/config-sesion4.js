// ===================================================================
// SESIÓN 4 – se suma a config.js, config-sesion2.js y config-sesion3.js
// (no toca tu URL de Google Sheets)
// ===================================================================
(function () {
  const C = window.CURSO;
  Object.assign(C.actividades, {
    // Último plazo: todas las actividades con nota cierran el miércoles 23/12 a las 12:00 (mediodía).
    // Si quieres darle más plazo a quien falte, cambia la fecha de "cierra".
    prueba: { abre: '2026-12-16T20:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
  });
  C.proximas = []; // ya no quedan sesiones

  // ===== DESCARGAS =====
  // Pega aquí el enlace de tu carpeta de Google Drive con las presentaciones y materiales,
  // entre las comillas. Si lo dejas vacío (''), el botón aparece como "Próximamente".
  C.descargas = 'https://drive.google.com/drive/folders/1rvVVR54E66VhIyASQT9XUbv177oIdY1K?usp=sharing';
})();
