/**
 * Registro de notas – Claude para Usuarios (versión sesión 3)
 * Igual que antes, y además guarda en Google Drive los archivos del proyecto final.
 * Pega este código en Extensiones > Apps Script de tu hoja de Google Sheets (reemplaza el anterior).
 */
const CARPETA_ENTREGAS = 'Entregas proyecto final · Claude para Usuarios';

function carpeta_() {
  const it = DriveApp.getFoldersByName(CARPETA_ENTREGAS);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CARPETA_ENTREGAS);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const data = JSON.parse(e.postData.contents);
    // Archivos adjuntos (proyecto final): se guardan en Drive y en la hoja queda el enlace
    if (Array.isArray(data.archivos)) {
      const folder = carpeta_();
      const quien = String(data.nombre || 'sin nombre').replace(/[\\/:*?"<>|]/g, '');
      data.archivos.forEach(a => {
        const blob = Utilities.newBlob(Utilities.base64Decode(a.base64), a.tipo || 'application/octet-stream', quien + ' - ' + a.nombre);
        data[a.campo] = folder.createFile(blob).getUrl();
      });
      delete data.archivos;
    }
    const nombre = String(data.actividad || 'otros').replace(/[^a-z0-9_]/gi, '');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
    let headers = sh.getLastRow() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    const keys = Object.keys(data).filter(k => k !== 'actividad');
    keys.forEach(k => { if (headers.indexOf(k) === -1) headers.push(k); });
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.appendRow(headers.map(h => (data[h] === undefined ? '' : data[h])));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = e.parameter || {};
  let out = [];
  if (p.accion === 'ranking') {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(String(p.actividad || ''));
    if (sh && sh.getLastRow() > 1) {
      const rows = sh.getDataRange().getValues();
      const h = rows.shift();
      const iN = h.indexOf('nombre'), iP = h.indexOf('puntaje');
      const best = {};
      rows.forEach(r => {
        const n = r[iN], pts = Number(r[iP]) || 0;
        if (n && (best[n] === undefined || pts > best[n])) best[n] = pts;
      });
      out = Object.keys(best).map(n => ({ nombre: n, puntaje: best[n] })).sort((a, b) => b.puntaje - a.puntaje);
    }
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// Ejecuta esta función una vez desde el editor (botón Ejecutar) para autorizar el acceso a Drive.
function autorizarDrive() {
  carpeta_();
}
