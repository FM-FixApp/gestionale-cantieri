/**
 * PROMEMORIA SEGNALAZIONI SENZA CAMBIO DI STATO
 * ------------------------------------------------------------------
 * File da aggiungere al progetto Apps Script del portale (accanto a Codice.gs),
 * cioè al progetto la cui distribuzione termina con ...ATqlSUE/exec.
 * Usa le funzioni già presenti in Codice.gs: controllaSetup_, readRows_, db_,
 * emailLayout_, emailRiga_, emailTesto_, emailStato_.
 *
 * Regola: ogni giorno controlla le segnalazioni "Aperto" e "In Lavorazione".
 * Se lo stato non cambia da almeno 7 giorni (colonna aggiornatoIl, scritta
 * alla creazione e a ogni cambio di stato da editTicket_) invia un'email
 * all'Email Preposta Notifiche del cantiere con l'elenco delle segnalazioni
 * ferme. Il promemoria si ripete ogni 7 giorni finché lo stato resta invariato.
 *
 * Uso:
 *   diagnosiPromemoria()      → mostra quale archivio legge e da quanti giorni è ferma ogni segnalazione
 *   provaPromemoria()         → mostra a chi andrebbe l'email, senza inviarla
 *   inviaPromemoriaSegnalazioni() → invio reale (è la funzione chiamata ogni giorno)
 *   installaPromemoria()      → attiva il controllo automatico giornaliero alle 8
 *   disinstallaPromemoria()   → lo disattiva
 */

const PROMEMORIA_STATI = ['Aperto', 'In Lavorazione'];
const PROMEMORIA_GIORNI = 7;               // soglia e intervallo di ripetizione
const PROMEMORIA_ORA = 8;                  // ora del controllo (fuso orario del progetto)
const PROMEMORIA_PREFISSO = 'PROMEMORIA_'; // chiavi nelle Proprietà script
const GIORNO_MS = 86400000;

function inviaPromemoriaSegnalazioni() { return eseguiPromemoria_(false); }
function provaPromemoria() { return eseguiPromemoria_(true); }

function installaPromemoria() {
  disinstallaPromemoria();
  ScriptApp.newTrigger('inviaPromemoriaSegnalazioni').timeBased().everyDays(1).atHour(PROMEMORIA_ORA).create();
  console.log('Promemoria attivato: controllo giornaliero alle ore ' + PROMEMORIA_ORA + '.');
}

function disinstallaPromemoria() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'inviaPromemoriaSegnalazioni')
    .forEach(t => ScriptApp.deleteTrigger(t));
}

function diagnosiPromemoria() {
  controllaSetup_();
  const ss = db_();
  console.log('Archivio letto: ' + ss.getName() + ' | ' + ss.getUrl());
  const righe = readRows_('Segnalazioni');
  console.log('Segnalazioni totali: ' + righe.length);
  const ora = new Date();
  righe.filter(t => PROMEMORIA_STATI.indexOf(t.stato) >= 0).forEach(t => {
    const rif = new Date(t.aggiornatoIl || t.creatoIl);
    const giorni = isNaN(rif.getTime()) ? 'DATA NON LEGGIBILE' : Math.floor((ora - rif) / GIORNO_MS) + ' gg';
    console.log(t.id + ' | cantiere: ' + t.cantiereId + ' | stato: ' + t.stato +
      ' | aggiornatoIl: "' + t.aggiornatoIl + '" | fermo da: ' + giorni);
  });
}

function eseguiPromemoria_(simulazione) {
  controllaSetup_();
  const props = PropertiesService.getScriptProperties();
  const registro = props.getProperties();
  const ora = new Date();
  const cantieri = {};
  readRows_('Cantieri').forEach(c => { cantieri[c.id] = c; });

  const daAvvisare = {};   // cantiereId -> elenco segnalazioni ferme
  const attive = {};

  readRows_('Segnalazioni').forEach(t => {
    if (PROMEMORIA_STATI.indexOf(t.stato) < 0) return;
    attive[t.id] = true;
    const rif = new Date(t.aggiornatoIl || t.creatoIl);
    if (isNaN(rif.getTime())) { console.log(t.id + ': data non leggibile, saltata.'); return; }
    const giorni = Math.floor((ora - rif) / GIORNO_MS);
    if (giorni < PROMEMORIA_GIORNI) return;

    // Già avvisato dopo l'ultimo cambio di stato e da meno di 7 giorni (tolleranza 1 ora)?
    const ultimo = registro[PROMEMORIA_PREFISSO + t.id] ? new Date(registro[PROMEMORIA_PREFISSO + t.id]) : null;
    if (ultimo && ultimo > rif && (ora - ultimo) < PROMEMORIA_GIORNI * GIORNO_MS - 3600000) return;

    const c = cantieri[t.cantiereId];
    if (!c || !c.email) { console.log(t.id + ': cantiere ' + t.cantiereId + ' assente o senza email, saltata.'); return; }
    (daAvvisare[c.id] = daAvvisare[c.id] || []).push({t: t, giorni: giorni, rif: rif});
  });

  let inviate = 0;
  Object.keys(daAvvisare).forEach(id => {
    const c = cantieri[id];
    const voci = daAvvisare[id].sort((a, b) => b.giorni - a.giorni);
    if (simulazione) {
      console.log('[PROVA] A: ' + c.email + ' | ' + voci.map(v => v.t.id + ' (' + v.t.stato + ', ' + v.giorni + ' gg)').join(', '));
      return;
    }
    try {
      MailApp.sendEmail({
        to: c.email,
        subject: 'Promemoria: ' + voci.length + (voci.length === 1 ? ' segnalazione' : ' segnalazioni') +
          ' senza cambio di stato da almeno ' + PROMEMORIA_GIORNI + ' giorni — ' + c.nome,
        body: testoPromemoria_(c, voci),
        htmlBody: htmlPromemoria_(c, voci),
        name: 'La Holding S.r.l. - Segnalazioni'
      });
      const adesso = new Date().toISOString();
      voci.forEach(v => props.setProperty(PROMEMORIA_PREFISSO + v.t.id, adesso));
      inviate++;
    } catch (err) {
      console.error('Promemoria a ' + c.email + ' non inviato: ' + err);
    }
  });

  // Rimuove dal registro le segnalazioni chiuse o eliminate.
  if (!simulazione) {
    Object.keys(registro)
      .filter(k => k.indexOf(PROMEMORIA_PREFISSO) === 0 && !attive[k.slice(PROMEMORIA_PREFISSO.length)])
      .forEach(k => props.deleteProperty(k));
  }

  console.log((simulazione ? '[PROVA] ' : '') + 'Cantieri da avvisare: ' + Object.keys(daAvvisare).length +
    ' | email inviate: ' + inviate + ' | quota email residua: ' + MailApp.getRemainingDailyQuota());
  return inviate;
}

function dataPromemoria_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), 'dd/MM/yyyy');
}

/** Versione testuale, per i client che non mostrano l'HTML. */
function testoPromemoria_(c, voci) {
  const righe = voci.map(v => [
    '- ' + v.t.id + ' | stato: ' + v.t.stato +
      ' | ultimo cambio di stato: ' + dataPromemoria_(v.rif) + ' (' + v.giorni + ' giorni)',
    '  Area della non conformità: ' + (v.t.luogo || '-')
  ].join('\n'));
  return [
    'Cantiere: ' + c.nome + ' (' + c.id + ')',
    '',
    'Le seguenti segnalazioni non hanno avuto un cambio di stato da almeno ' + PROMEMORIA_GIORNI + ' giorni:',
    '',
    righe.join('\n\n'),
    '',
    'Si chiede di aggiornarne lo stato nel gestionale.',
    'Il promemoria viene ripetuto ogni ' + PROMEMORIA_GIORNI + ' giorni finché lo stato non cambia.'
  ].join('\n');
}

/** Versione HTML con lo stesso layout delle altre notifiche del portale. */
function htmlPromemoria_(c, voci) {
  const righe = emailRiga_('Cantiere', emailTesto_(c.nome)) +
    emailRiga_('Codice cantiere', emailTesto_(c.id)) +
    emailRiga_('Segnalazioni senza cambio di stato', emailTesto_(String(voci.length)));
  const cella = 'padding:10px;border-bottom:1px solid #e2e8f0;vertical-align:top;';
  const intestazione = 'text-align:left;padding:10px;background:#eff6ff;font-size:12px;';
  const tabella = '<tr><td style="padding:20px 28px 0">' +
    '<h2 style="font-size:14px;color:#334155;margin:0 0 10px">Segnalazioni da aggiornare</h2>' +
    '<table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr>' +
    '<th style="' + intestazione + '">ID</th><th style="' + intestazione + '">Stato</th>' +
    '<th style="' + intestazione + '">Ultimo cambio</th><th style="' + intestazione + '">Giorni</th>' +
    '<th style="' + intestazione + '">Area</th></tr></thead><tbody>' +
    voci.map(v => '<tr>' +
      '<td style="' + cella + 'font-family:monospace">' + emailTesto_(v.t.id) + '</td>' +
      '<td style="' + cella + '">' + emailStato_(v.t.stato) + '</td>' +
      '<td style="' + cella + '">' + dataPromemoria_(v.rif) + '</td>' +
      '<td style="' + cella + 'text-align:center;font-weight:700">' + v.giorni + '</td>' +
      '<td style="' + cella + '">' + emailTesto_(v.t.luogo || '-') + '</td></tr>').join('') +
    '</tbody></table>' +
    '<p style="margin:16px 0 0;font-size:13px;color:#334155">Si chiede di aggiornarne lo stato nel gestionale. ' +
    'Il promemoria viene ripetuto ogni ' + PROMEMORIA_GIORNI + ' giorni finché lo stato non cambia.</p>' +
    '</td></tr>';
  return emailLayout_('Promemoria segnalazioni',
    'Segnalazioni senza cambio di stato da almeno ' + PROMEMORIA_GIORNI + ' giorni', righe, tabella);
}
