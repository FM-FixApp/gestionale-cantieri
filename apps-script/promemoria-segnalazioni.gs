/**
 * PROMEMORIA SEGNALAZIONI FERME
 * ------------------------------------------------------------------
 * Da incollare come nuovo file nel progetto Google Apps Script che
 * pubblica l'API del gestionale (lo stesso di API_URL).
 *
 * Ogni giorno controlla le segnalazioni in stato "Aperto" o
 * "In Lavorazione": se lo stato non cambia da almeno 7 giorni invia
 * un'email riepilogativa all'indirizzo "Email Preposta Notifiche" del
 * cantiere. Il promemoria si ripete ogni 7 giorni finché lo stato
 * resta invariato; un cambio di stato azzera il conteggio.
 *
 * INSTALLAZIONE
 * 1. Verificare CONFIG (nomi dei fogli e intestazioni delle colonne).
 * 2. Eseguire una volta  provaPromemoria()   → solo registro, nessun invio.
 * 3. Eseguire una volta  installaPromemoria() → crea l'attivatore giornaliero.
 * Per disattivarlo:       disinstallaPromemoria().
 */

const PROMEMORIA_CONFIG = {
  // Lasciare vuoto se lo script è collegato al foglio; altrimenti l'ID del file Google Sheets.
  spreadsheetId: '',

  // Nomi dei fogli: vengono cercati nell'ordine indicato (maiuscole/minuscole indifferenti).
  foglioCantieri: ['Cantieri'],
  foglioSegnalazioni: ['Tickets', 'Segnalazioni'],

  // Intestazioni di colonna accettate per ciascun dato (prima riga del foglio).
  colonneCantieri: {
    id: ['id', 'codice', 'codice cantiere'],
    nome: ['nome', 'nome cantiere'],
    email: ['email', 'email preposta', 'email notifiche', 'email preposta notifiche']
  },
  colonneSegnalazioni: {
    id: ['id'],
    cantiereId: ['cantiereid', 'codice cantiere', 'cantiere'],
    stato: ['stato'],
    data: ['data', 'data rilevamento'],
    creatoIl: ['creatoil', 'data ricezione'],
    aggiornatoIl: ['aggiornatoil', 'data aggiornamento'],
    luogo: ['luogo', 'area', 'area della non conformità'],
    descrizione: ['descrizione']
  },

  statiDaControllare: ['Aperto', 'In Lavorazione'],
  giorniSoglia: 7,        // giorni senza cambio di stato prima del primo promemoria
  giorniRipetizione: 7,   // intervallo tra un promemoria e il successivo
  oraInvio: 8,            // ora del controllo giornaliero (fuso orario del progetto)
  linkGestionale: ''      // facoltativo: URL di admin.html da riportare nell'email
};

const PROMEMORIA_PREFISSO = 'promemoria_ticket_';
const GIORNO_MS = 24 * 60 * 60 * 1000;

/** Funzione eseguita dall'attivatore giornaliero. */
function inviaPromemoriaSegnalazioni() {
  return eseguiPromemoria_(false);
}

/** Simulazione: scrive nel registro cosa verrebbe inviato, senza inviare e senza salvare nulla. */
function provaPromemoria() {
  return eseguiPromemoria_(true);
}

function installaPromemoria() {
  disinstallaPromemoria();
  ScriptApp.newTrigger('inviaPromemoriaSegnalazioni')
    .timeBased()
    .everyDays(1)
    .atHour(PROMEMORIA_CONFIG.oraInvio)
    .create();
  Logger.log('Attivatore giornaliero creato (ore ' + PROMEMORIA_CONFIG.oraInvio + ').');
}

function disinstallaPromemoria() {
  ScriptApp.getProjectTriggers()
    .filter(function (t) { return t.getHandlerFunction() === 'inviaPromemoriaSegnalazioni'; })
    .forEach(function (t) { ScriptApp.deleteTrigger(t); });
}

function eseguiPromemoria_(simulazione) {
  const cfg = PROMEMORIA_CONFIG;
  const ss = cfg.spreadsheetId ? SpreadsheetApp.openById(cfg.spreadsheetId) : SpreadsheetApp.getActiveSpreadsheet();
  const cantieri = leggiFoglio_(ss, cfg.foglioCantieri, cfg.colonneCantieri, ['id', 'email']);
  const segnalazioni = leggiFoglio_(ss, cfg.foglioSegnalazioni, cfg.colonneSegnalazioni, ['id', 'cantiereId', 'stato']);

  const cantieriPerId = {};
  cantieri.forEach(function (c) { cantieriPerId[String(c.id).trim()] = c; });

  const props = PropertiesService.getScriptProperties();
  const registro = props.getProperties();
  const ora = new Date();
  const perCantiere = {};
  const idAttivi = {};

  segnalazioni.forEach(function (t) {
    const id = String(t.id).trim();
    if (!id || cfg.statiDaControllare.indexOf(String(t.stato).trim()) === -1) return;
    idAttivi[id] = true;

    // Riferimento: ultimo cambio di stato; se assente, data di ricezione.
    const riferimento = leggiData_(t.aggiornatoIl) || leggiData_(t.creatoIl) || leggiData_(t.data);
    if (!riferimento) {
      Logger.log('Segnalazione ' + id + ': data non leggibile, saltata.');
      return;
    }
    const giorniFermo = Math.floor((ora - riferimento) / GIORNO_MS);
    if (giorniFermo < cfg.giorniSoglia) return;

    // Già avvisato dopo l'ultimo cambio di stato e da meno di giorniRipetizione?
    const ultimoInvio = registro[PROMEMORIA_PREFISSO + id] ? new Date(registro[PROMEMORIA_PREFISSO + id]) : null;
    if (ultimoInvio && ultimoInvio > riferimento && (ora - ultimoInvio) < cfg.giorniRipetizione * GIORNO_MS - 60 * 60 * 1000) return;

    const cantiere = cantieriPerId[String(t.cantiereId).trim()];
    if (!cantiere || !String(cantiere.email || '').trim()) {
      Logger.log('Segnalazione ' + id + ': cantiere ' + t.cantiereId + ' senza Email Preposta, saltata.');
      return;
    }
    const chiave = String(cantiere.id).trim();
    if (!perCantiere[chiave]) perCantiere[chiave] = { cantiere: cantiere, voci: [] };
    perCantiere[chiave].voci.push({ t: t, id: id, giorni: giorniFermo, riferimento: riferimento });
  });

  let inviate = 0;
  Object.keys(perCantiere).forEach(function (chiave) {
    const gruppo = perCantiere[chiave];
    const destinatario = String(gruppo.cantiere.email).trim();
    const oggetto = 'Promemoria: ' + gruppo.voci.length + ' segnalazion' + (gruppo.voci.length === 1 ? 'e' : 'i') +
      ' senza cambio di stato da almeno ' + cfg.giorniSoglia + ' giorni – ' + (gruppo.cantiere.nome || chiave);
    if (simulazione) {
      Logger.log('[SIMULAZIONE] A: ' + destinatario + ' | ' + oggetto + ' | ' + gruppo.voci.map(function (v) { return v.id + ' (' + v.giorni + ' gg)'; }).join(', '));
      return;
    }
    try {
      MailApp.sendEmail({ to: destinatario, subject: oggetto, htmlBody: corpoEmail_(gruppo) });
      const adesso = new Date().toISOString();
      gruppo.voci.forEach(function (v) { props.setProperty(PROMEMORIA_PREFISSO + v.id, adesso); });
      inviate++;
    } catch (err) {
      Logger.log('Invio a ' + destinatario + ' non riuscito: ' + err.message);
    }
  });

  // Pulizia: rimuove il registro delle segnalazioni chiuse o eliminate.
  if (!simulazione) {
    Object.keys(registro).forEach(function (k) {
      if (k.indexOf(PROMEMORIA_PREFISSO) === 0 && !idAttivi[k.substring(PROMEMORIA_PREFISSO.length)]) props.deleteProperty(k);
    });
  }

  Logger.log((simulazione ? '[SIMULAZIONE] ' : '') + 'Cantieri da avvisare: ' + Object.keys(perCantiere).length + ', email inviate: ' + inviate +
    '. Quota email residua oggi: ' + MailApp.getRemainingDailyQuota());
  return inviate;
}

function corpoEmail_(gruppo) {
  const cfg = PROMEMORIA_CONFIG;
  const tz = Session.getScriptTimeZone();
  const righe = gruppo.voci
    .sort(function (a, b) { return b.giorni - a.giorni; })
    .map(function (v) {
      return '<tr>' +
        '<td style="padding:6px;border:1px solid #ddd;font-family:monospace">' + escHtml_(v.id) + '</td>' +
        '<td style="padding:6px;border:1px solid #ddd">' + escHtml_(v.t.stato) + '</td>' +
        '<td style="padding:6px;border:1px solid #ddd">' + Utilities.formatDate(v.riferimento, tz, 'dd/MM/yyyy') + '</td>' +
        '<td style="padding:6px;border:1px solid #ddd;text-align:center"><strong>' + v.giorni + '</strong></td>' +
        '<td style="padding:6px;border:1px solid #ddd">' + escHtml_(v.t.luogo || '-') + '</td>' +
        '<td style="padding:6px;border:1px solid #ddd">' + escHtml_(String(v.t.descrizione || '').substring(0, 200)) + '</td>' +
        '</tr>';
    }).join('');
  return '<p>Buongiorno,</p>' +
    '<p>per il cantiere <strong>' + escHtml_(gruppo.cantiere.nome || gruppo.cantiere.id) + '</strong> (' + escHtml_(gruppo.cantiere.id) + ') ' +
    'le seguenti segnalazioni non hanno avuto un cambio di stato da almeno ' + cfg.giorniSoglia + ' giorni:</p>' +
    '<table style="border-collapse:collapse;font-size:13px">' +
    '<tr style="background:#f1f5f9"><th style="padding:6px;border:1px solid #ddd">ID</th><th style="padding:6px;border:1px solid #ddd">Stato</th>' +
    '<th style="padding:6px;border:1px solid #ddd">Ultimo cambio di stato</th><th style="padding:6px;border:1px solid #ddd">Giorni</th>' +
    '<th style="padding:6px;border:1px solid #ddd">Area</th><th style="padding:6px;border:1px solid #ddd">Descrizione</th></tr>' +
    righe + '</table>' +
    '<p>Si chiede di aggiornarne lo stato nel gestionale.' +
    (cfg.linkGestionale ? ' <a href="' + cfg.linkGestionale + '">Apri il gestionale</a>.' : '') + '</p>' +
    '<p style="color:#64748b;font-size:12px">Messaggio automatico: il promemoria viene ripetuto ogni ' + cfg.giorniRipetizione +
    ' giorni finché lo stato delle segnalazioni non cambia.</p>';
}

/* ---------------- utilità ---------------- */

function leggiFoglio_(ss, nomiPossibili, mappaColonne, obbligatorie) {
  const fogli = ss.getSheets();
  const foglio = fogli.filter(function (s) {
    return nomiPossibili.some(function (n) { return s.getName().toLowerCase() === n.toLowerCase(); });
  })[0];
  if (!foglio) throw new Error('Foglio non trovato: ' + nomiPossibili.join(' / ') + '. Correggere PROMEMORIA_CONFIG.');

  const valori = foglio.getDataRange().getValues();
  if (valori.length < 2) return [];
  const intestazioni = valori[0].map(function (h) { return String(h).trim().toLowerCase(); });
  const indici = {};
  Object.keys(mappaColonne).forEach(function (campo) {
    const pos = mappaColonne[campo].map(function (a) { return intestazioni.indexOf(a.toLowerCase()); })
      .filter(function (i) { return i !== -1; })[0];
    if (pos !== undefined) indici[campo] = pos;
  });
  obbligatorie.forEach(function (campo) {
    if (indici[campo] === undefined) {
      throw new Error('Foglio "' + foglio.getName() + '": colonna per "' + campo + '" non trovata. Intestazioni presenti: ' + valori[0].join(', '));
    }
  });
  return valori.slice(1).map(function (riga) {
    const obj = {};
    Object.keys(indici).forEach(function (campo) { obj[campo] = riga[indici[campo]]; });
    return obj;
  });
}

/** Accetta Date, ISO (2026-12-03T10:00:00Z / 2026-12-03) o formato italiano 03/12/2026[ 10:00[:00]]. */
function leggiData_(v) {
  if (!v) return null;
  if (Object.prototype.toString.call(v) === '[object Date]') return isNaN(v) ? null : v;
  const s = String(v).trim();
  const it = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ ,T]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (it) return new Date(+it[3], +it[2] - 1, +it[1], +(it[4] || 0), +(it[5] || 0), +(it[6] || 0));
  const d = new Date(s);
  return isNaN(d) ? null : d;
}

function escHtml_(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}
