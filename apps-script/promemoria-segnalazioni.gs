/**
 * PROMEMORIA SEGNALAZIONI SENZA CAMBIO DI STATO
 * ------------------------------------------------------------------
 * File da aggiungere al progetto Apps Script del portale (accanto a Codice.gs).
 * Usa le funzioni già presenti nel progetto: readRows_() per leggere i fogli
 * "Segnalazioni" e "Cantieri" dall'archivio indicato in SPREADSHEET_ID.
 *
 * Regola: ogni giorno controlla le segnalazioni "Aperto" e "In Lavorazione".
 * Se lo stato non cambia da almeno 7 giorni (campo aggiornatoIl, impostato
 * alla creazione e a ogni cambio di stato da editTicket_) invia un'email
 * all'indirizzo "Email Preposta Notifiche" del cantiere (campo email),
 * con l'elenco delle segnalazioni ferme. Il promemoria si ripete ogni 7 giorni
 * finché lo stato resta invariato.
 *
 * Attivazione:
 *   1. eseguire provaPromemoria()      → solo registro esecuzione, nessuna email
 *   2. eseguire installaPromemoria()   → controllo automatico ogni giorno alle 8
 * Disattivazione: disinstallaPromemoria()
 */

const PROMEMORIA_STATI = ['Aperto', 'In Lavorazione'];
const PROMEMORIA_GIORNI = 7;          // soglia e intervallo di ripetizione
const PROMEMORIA_ORA = 8;             // ora del controllo (fuso orario del progetto)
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

function eseguiPromemoria_(simulazione) {
  controllaSetup_();
  const props = PropertiesService.getScriptProperties();
  const registro = props.getProperties();
  const ora = new Date();
  const cantieri = {};
  readRows_('Cantieri').forEach(c => { cantieri[c.id] = c; });

  const daAvvisare = {};   // cantiereId -> elenco segnalazioni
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
    const oggetto = 'Promemoria: ' + voci.length + (voci.length === 1 ? ' segnalazione' : ' segnalazioni') +
      ' senza cambio di stato da almeno ' + PROMEMORIA_GIORNI + ' giorni — ' + c.nome;
    if (simulazione) {
      console.log('[PROVA] A: ' + c.email + ' | ' + voci.map(v => v.t.id + ' (' + v.t.stato + ', ' + v.giorni + ' gg)').join(', '));
      return;
    }
    try {
      MailApp.sendEmail({
        to: c.email,
        subject: oggetto,
        body: testoPromemoria_(c, voci),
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

function testoPromemoria_(c, voci) {
  const tz = Session.getScriptTimeZone();
  const righe = voci.map(v => [
    '- ' + v.t.id + ' | stato: ' + v.t.stato +
      ' | ultimo cambio di stato: ' + Utilities.formatDate(v.rif, tz, 'dd/MM/yyyy') +
      ' (' + v.giorni + ' giorni)',
    '  Luogo: ' + (v.t.luogo || '-'),
    '  Descrizione: ' + String(v.t.descrizione || '-').replace(/\s+/g, ' ').slice(0, 300)
  ].join('\n'));
  return [
    'Cantiere: ' + c.nome + ' (' + c.id + ')',
    '',
    'Le seguenti segnalazioni non hanno avuto un cambio di stato da almeno ' + PROMEMORIA_GIORNI + ' giorni:',
    '',
    righe.join('\n\n'),
    '',
    'Si chiede di aggiornarne lo stato nel gestionale.',
    '',
    'Messaggio automatico: il promemoria viene ripetuto ogni ' + PROMEMORIA_GIORNI +
      ' giorni finché lo stato delle segnalazioni non cambia.'
  ].join('\n');
}
