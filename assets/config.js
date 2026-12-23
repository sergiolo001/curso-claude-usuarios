// ===================================================================
// CONFIGURACIÓN DEL CURSO – lo único que necesitas editar
// ===================================================================
window.CURSO = {
  // Pega aquí la URL de tu Apps Script (Implementar > Aplicación web).
  // Mientras esté vacía, las actividades funcionan pero no envían notas.
  sheetsUrl: 'https://script.google.com/macros/s/AKfycbyEUVd8tGkG2Ed4UtbvsPA3urFt117lrl3tA9ecWHEXdwFcZwB9UtWxIz37fM8vm9t2/exec',

  // Horarios de Bolivia (UTC-4). Formato: AAAA-MM-DDTHH:MM:SS-04:00
  actividades: {
    cuestionario: { abre: '2026-12-07T18:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
    alucinacion:  { abre: '2026-12-07T18:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
    diagnostico:  { abre: '2026-12-07T20:30:00-04:00', cierra: '2026-12-23T12:00:00-04:00' },
  },

  // Sesiones futuras (se muestran con candado en la página principal)
  proximas: [
    { sesion: 2, fecha: 'Miércoles 9 de diciembre', titulo: 'Prompting y personalización' },
    { sesion: 3, fecha: 'Lunes 14 de diciembre', titulo: 'Documentos, datos y entregables' },
    { sesion: 4, fecha: 'Miércoles 16 de diciembre', titulo: 'Conectores, panorama y cierre' },
  ],

  cargos: [
    'Gerente Nacional de Cultura y Talento',
    'Jefe Nacional de Administración de Personal',
    'Analista de Administración de Personal',
    'Analista de Talento',
    'Analista de Capacitación y Desarrollo',
    'Asistente de Talento',
    'Subgerente Nacional de Contabilidad',
    'Supervisor Nacional de Contabilidad de Sucursales',
    'Supervisor Nacional de Impuestos y Oficina Nacional',
    'Analista Contable de Pagos a Proveedores',
    'Otro',
  ],
};
