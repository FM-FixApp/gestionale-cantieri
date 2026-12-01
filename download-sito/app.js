const page=document.body.dataset.page||'home';
const navs=[['home','Home','index.html'],['about','Chi siamo','chi-siamo.html'],['services','Servizi','servizi.html'],['references','Esperienze','esperienze.html'],['contact','Contatti','contatti.html']];
const logo=`<img src="assets/logo.png" alt="La Holding S.r.l. – Facility Management" width="320" height="100">`;
const brand=`<div class="brand-line" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
//const fmAccess=`<a class="btn outline fm-access" href="https://fm-fixapp.github.io/gestionale-cantieri/" target="_blank" rel="noopener noreferrer">Accedi a FMFixApp</a>`;
//const accessActions=`<div class="access-actions"><a class="btn" href="contatti.html#richiesta">Richiedi un sopralluogo</a>${fmAccess}</div>`;
const accessActions=`<div class="access-actions"><a class="btn" href="contatti.html#richiesta">Richiedi un sopralluogo</a></div>`;
const header=`<a class="skip" href="#main">Vai al contenuto</a><div class="topbar"><div class="wrap"><span>Facility Management · Al fianco di enti pubblici e imprese</span><div><a href="tel:+390802193226">080 219 32 26</a><a href="mailto:info@laholdingsrl.net">info@laholdingsrl.net</a></div></div></div><header class="header"><div class="wrap nav"><a class="logo" href="index.html" aria-label="La Holding – Home">${logo}</a><button class="menu" aria-expanded="false" aria-controls="navigation">Menu</button><nav class="links" id="navigation" aria-label="Navigazione principale">${navs.map(([id,label,url])=>`<a href="${url}" class="${page===id?'active':''}" ${page===id?'aria-current="page"':''}>${label}</a>`).join('')}<!-- <a class="mobile-fm-access" href="https://fm-fixapp.github.io/gestionale-cantieri/" target="_blank" rel="noopener noreferrer">Accedi a FMFixApp</a> --></nav>${accessActions}</div></header>`;
const footer=`<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a class="logo" href="index.html">${logo}</a><p>Persone, organizzazione e strumenti digitali<br>al servizio dei tuoi spazi.</p><a class="text-link" href="assets/brochure-la-holding.pdf" target="_blank" rel="noopener">Consulta la brochure aziendale</a></div><div><h3>Esplora La Holding</h3><div class="footer-links"><a href="chi-siamo.html">Chi siamo e i nostri valori</a><a href="servizi.html#pulizie">Pulizie professionali</a><a href="servizi.html#portierato">Portierato e reception</a><a href="esperienze.html">Esperienze e referenze</a><a href="chi-siamo.html#innovazione">FMFixApp</a></div></div><div><h3>Restiamo in contatto</h3><p>Via dei Vetrai, 9<br>70026 Modugno (BA)</p><div class="footer-links"><a href="tel:+390802193226">080 219 32 26</a><a href="mailto:info@laholdingsrl.net">info@laholdingsrl.net</a></div></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} La Holding S.r.l. · C.F. e P.IVA 08968900723</span><a href="privacy.html">Privacy e utilizzo del sito</a></div></div>${brand}</footer>`;
const cta=()=>`<section class="cta"><div class="wrap"><div><h2>Parliamo delle tue esigenze.</h2><p>Il primo passo è conoscere i tuoi spazi e il servizio di cui hai bisogno.</p></div>${accessActions}</div></section>`;
const pageHero=(eyebrow,title,text)=>`<section class="page-hero"><div class="wrap"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${text}</p></div></section>${brand}`;
/* ==========================================
   CERTIFICAZIONI E QUALIFICAZIONI
   ========================================== */

const certificationsData = [

    ['ISO', '9001', 'Qualità',
    'iso-9001', 'Certificazione ISO 9001'],

    ['ISO', '14001', 'Ambiente',
    'iso-14001', 'Certificazione ISO 14001'],

    ['ISO', '45001', 'Salute e sicurezza',
    'iso-45001', 'Certificazione ISO 45001'],

    ['ISO', '37001', 'Anticorruzione',
    'iso-37001', 'Certificazione ISO 37001'],

    ['UNI/PdR', '125:2022', 'Parità di genere',
    'uni-pdr-125', 'Certificazione parità di genere'],

    ['STANDARD', 'SA 8000', 'Responsabilità sociale',
    'sa-8000', 'Certificazione SA 8000'],

    ['ISCRIZIONE', 'WHITE LIST', 'Prevenzione antimafia',
    'white-list', 'Iscrizione alla White List'],

    // INSERIRE QUI EVENTUALI NUOVE CERTIFICAZIONI

];

const certs = () => `
<div class="lh-cert-carousel">

    <div class="lh-cert-track" tabindex="0"
         aria-label="Certificazioni e qualificazioni">

        ${certificationsData.map(([a,b,c,file,alt])=>`

            <div class="cert">
                <div class="cert-logo">
                    <img src="assets/certifications/${file}.png"
                         alt="${alt}"
                         loading="lazy"
                         width="144"
                         height="120">
                </div>

                <small>${a}</small>
                <b>${b}</b>
                <p>${c}</p>
            </div>

        `).join('')}

    </div>

    <div class="lh-cert-controls">
        <button type="button" class="lh-cert-prev">
            Precedente
        </button>

        <button type="button" class="lh-cert-next">
            Successivo
        </button>
    </div>

</div>`;
 /* ==========================================
   ESPERIENZE PROFESSIONALI - MODIFICA MANUALE
   ==========================================

   image: percorso dell'immagine nella cartella assets
   logo: true per loghi, false per fotografie
   category: categoria del committente
   title: nome del committente
   description: descrizione del servizio

   Per aggiungere un cliente, duplicare una
   delle schede sottostanti.
*/

const referencesData = [

    // VILLA ADRIANA
    {
        image: 'clienti/villa-adriana.png',
        logo: false,
        category: 'Patrimonio culturale',
        title: 'Villa Adriana',
        description: 'Portierato, accoglienza e vigilanza non armata.'
    },

    // VILLA D'ESTE
    {
        image: 'clienti/villa-este.png',
        logo: false,
        category: 'Patrimonio culturale',
        title: 'Villa d’Este',
        description: 'Accoglienza e presidio degli accessi.'
    },
    // IIT
    {
        image: 'clienti/iit.png',
        logo: true,
        category: 'Enti Pubblici',
        title: 'Istituto Italiano di Tecnologia',
        description: 'Accoglienza e presidio degli accessi.'
    },

    // GIOCHI DEL MEDITERRANEO
    {
        image: 'clienti/taranto.png',
        logo: false,
        category: 'Grandi eventi',
        title: 'GdM - Taranto 2026',
        description: 'Accoglienza e controllo accessi per i XX Giochi del Mediterraneo.'
    },

    // KYMA MOBILITÀ
    {
        image: 'clienti/kyma.png',
        logo: true,
        category: 'Trasporto pubblico',
        title: 'Kyma Mobilità',
        description: 'Pulizia degli autobus e degli spazi ufficio.'
    },

    // PREFETTURA DI BRINDISI
    {
        image: 'clienti/interno.jpg',
        logo: true,
        category: 'Enti pubblici',
        title: 'Prefettura di Brindisi',
        description: 'Servizio di pulizia presso tutte le sedi di Carabinieri e Polizia di Stato della Provincia.',
        city: 'Brindisi'
    },
    // COMUNE DI ALTAMURA
    {
        image: 'clienti/Altamura.png',
        logo: true,
        category: 'Enti pubblici',
        title: 'Comune di Altamura',
        description: 'Servizio di gestione, manutenzione e pulizia dei bagni pubblici comunali',
        city: 'Altamura'
    },
    // AGENZIA DEL DEMANIO
    {
        image: 'clienti/agenziadeldemanio.png',
        logo: true,
        category: 'Enti pubblici',
        title: 'AGENZIA DEL DEMANIO - DR PUGLIA e BASILICATA',
        description: 'Affidamento dei servizi di Reception per le sedi di Bari, Lecce e Matera',
        city: 'Altamura'
    },

    // PREFETTURA DI FIRENZE
    {
         image: 'clienti/interno.jpg',
        logo: true,
        category: 'Enti pubblici',
        title: 'Prefettura di Firenze',
        description: 'Servizio di pulizia presso la Prefettura',
        city: 'Firenze'
    },

    // PROVINCIA DI CROTONE
    {
        image: 'clienti/provincia-crotone.png',
        logo: true,
        category: 'Enti pubblici',
        title: 'Provincia di Crotone',
        description: 'Servizio di portierato presso la sede della Provincia di Crotone'
    },

    // FONDAZIONE ONAOSI
    {
        image: 'clienti/onaosi.png',
        logo: true,
        category: 'Fondazioni',
        title: 'Fondazione ONAOSI',
        description: 'Servizi di portierato e pulizia presso le sedi distribuite in tutta Italia'
    },
    // PREFETTURA DI AVELLINO
        {
        image: 'clienti/interno.jpg',
        logo: true,
        category: 'Enti pubblici',
        title: 'Prefettura di Avellino',
        description: 'Servizio di pulizia presso tutte le Caserme del Comando dei Carabinieri della Provincia'
    },
    // CONSORZIO ASI TARANTO
        {
        image: 'clienti/consorzioASI.png',
        logo: true,
        category: 'Enti pubblici',
        title: 'Consorzio ASI Taranto',
        description: 'Servizio di vigilanza non armata e controllo accessi'
    },

    /* ======================================
       INSERIRE QUI LE NUOVE ESPERIENZE
       ====================================== */

];
const projects=()=>`<div class="ref-carousel" role="region" aria-roledescription="carosello" aria-label="Alcune esperienze e referenze">
 <div class="ref-track" id="reference-track" tabindex="0" aria-label="Referenze: scorri o usa i comandi">${referencesData.map((item,index)=>`<article class="ref-card" role="group" aria-roledescription="scheda" aria-label="${index+1} di ${referencesData.length}: ${item.title}">
 <div class="ref-media ${item.logo?'ref-logo':''} ${!item.image && item.city?'ref-institution':''}">${item.image?`<img src="assets/${item.image}" alt="${item.title}" loading="lazy">`:`<span>Prefettura</span><strong>${item.city}</strong><i aria-hidden="true"></i>`}</div>
 <div class="ref-caption"><small>${item.category}</small><h3>${item.title}</h3>${item.description?`<p>${item.description}</p>`:''}</div></article>`).join('')}</div>
 <div class="ref-controls"><span class="ref-count" aria-live="off"></span><div class="ref-buttons"><button type="button" class="ref-toggle" aria-controls="reference-track" hidden style="display:none">Pausa</button><button type="button" class="ref-prev" aria-controls="reference-track" aria-label="Referenza precedente">Precedente</button><button type="button" class="ref-next" aria-controls="reference-track" aria-label="Referenza successiva">Successivo</button></div></div></div>`;

const innovation=()=>`<section class="section app-panel" id="innovazione"><div class="wrap split"><div><div class="eyebrow">La gestione diventa digitale</div><h2>FMFixApp.</h2><p>Con <strong>FMFixApp</strong>, l’applicativo di proprietà di La Holding, il committente può segnalare anomalie, allegare fotografie e mantenere un collegamento diretto con l’organizzazione aziendale.</p><div class="pills"><span>Segnalazioni digitali</span><span>Allegati fotografici</span><span>Storico e report</span></div><p style="font-size:14px">Le segnalazioni vengono notificate via e-mail e raccolte in un archivio consultabile dall’azienda, con stato, filtri per cantiere e stampa dei report.</p></div><img class="app-image" src="assets/fmfixapp.png" alt="Presentazione di FMFixApp nella brochure aziendale" loading="lazy"></div></section>`;
/* ==========================================
   LA HOLDING - PRESENZA NAZIONALE
   ========================================== */
/* ==========================================
   APPALTI PER REGIONE - MODIFICA MANUALE
   ==========================================

   ente: nome del committente mostrato sul sito
   luogo: città o provincia
   regioni: una o più regioni (scrivere il nome
            esattamente come in regionIdMap)
   servizio: facoltativo, breve descrizione

   Le regioni colorate sulla cartina e il numero
   "Regioni servite" si calcolano da questo elenco.
   Per aggiungere un appalto, duplicare una riga;
   per toglierlo dalla cartina, eliminarla.
*/
const appaltiData = [
    {ente:'Agenzia del Demanio – DR Puglia e Basilicata', luogo:'Bari, Lecce e Matera', regioni:['Puglia','Basilicata'], servizio:'Reception'},
    {ente:'ARCA Sud Salento', luogo:'Lecce', regioni:['Puglia']},
    {ente:'Circolo Sottufficiali M.M. di Taranto', luogo:'Taranto', regioni:['Puglia']},
    {ente:'Circolo Ufficiali M.M. di Taranto', luogo:'Taranto', regioni:['Puglia']},
    {ente:'Comune di Altamura', luogo:'Altamura (BA)', regioni:['Puglia'], servizio:'Gestione, manutenzione e pulizia dei bagni pubblici'},
    {ente:'Comune di Bari – canile sanitario', luogo:'Bari', regioni:['Puglia']},
    {ente:'Comune di Binetto', luogo:'Binetto (BA)', regioni:['Puglia']},
    {ente:'Consorzio ASI di Taranto – Incubatore e Resider II', luogo:'Taranto', regioni:['Puglia'], servizio:'Vigilanza non armata e controllo accessi'},
    {ente:'Fondazione IIT', luogo:'Arnesano (LE)', regioni:['Puglia'], servizio:'Accoglienza e presidio degli accessi'},
    {ente:'Kyma Mobilità S.p.A.', luogo:'Taranto', regioni:['Puglia'], servizio:'Pulizia degli autobus e degli uffici'},
    {ente:'Prefettura di Brindisi – sedi Carabinieri', luogo:'Provincia di Brindisi', regioni:['Puglia'], servizio:'Pulizia'},
    {ente:'Prefettura di Brindisi – sedi Polizia di Stato', luogo:'Provincia di Brindisi', regioni:['Puglia'], servizio:'Pulizia'},
    {ente:'RGT Gestione Aree di Transito – Caserma Briscese', luogo:'Bari', regioni:['Puglia']},
    {ente:'Ingegnerie Toscane S.r.l. – 4° piano', luogo:'Pisa', regioni:['Toscana']},
    {ente:'Ingegnerie Toscane S.r.l. – 5° piano', luogo:'Pisa', regioni:['Toscana']},
    {ente:'Prefettura (CC) di Firenze', luogo:'Firenze', regioni:['Toscana'], servizio:'Pulizia'},
    {ente:'Scuola Marescialli e Brigadieri dei Carabinieri', luogo:'Firenze', regioni:['Toscana']},
    {ente:'Prefettura (CC) di Catanzaro', luogo:'Catanzaro', regioni:['Calabria']},
    {ente:'Provincia di Crotone', luogo:'Crotone', regioni:['Calabria'], servizio:'Portierato'},
    {ente:'UIEPE Catanzaro', luogo:'Catanzaro', regioni:['Calabria']},
    {ente:'ULEPE Cosenza', luogo:'Cosenza', regioni:['Calabria']},
    {ente:'AQP – Cassano Irpino e Caposele', luogo:'Provincia di Avellino', regioni:['Campania']},
    {ente:'Prefettura di Avellino – caserme Carabinieri', luogo:'Provincia di Avellino', regioni:['Campania'], servizio:'Pulizia'},
    {ente:'Stazione Zoologica Anton Dohrn', luogo:'Napoli', regioni:['Campania']},
    {ente:'Comune di Lauriano', luogo:'Lauriano (TO)', regioni:['Piemonte']},
    {ente:'Comune di Suno', luogo:'Suno (NO)', regioni:['Piemonte']},
    {ente:'Fondazione ONAOSI', luogo:'Torino', regioni:['Piemonte']},
    {ente:'Consorzio per lo Sviluppo Industriale della Provincia di Matera', luogo:'Matera', regioni:['Basilicata']},
    {ente:'Comune di Lauria', luogo:'Lauria (PZ)', regioni:['Basilicata']},
    {ente:'Comune di Capena', luogo:'Capena (RM)', regioni:['Lazio']},
    {ente:'Villa Adriana e Villa d’Este', luogo:'Tivoli (RM)', regioni:['Lazio'], servizio:'Portierato, accoglienza e vigilanza non armata'},
    {ente:'Comune di Seveso', luogo:'Seveso (MB)', regioni:['Lombardia']},
    {ente:'Fondazione ONAOSI', luogo:'Pavia', regioni:['Lombardia']},
    {ente:'CTM S.p.A.', luogo:'Cagliari', regioni:['Sardegna']},
    {ente:'CTM S.p.A. – uffici vigilanza', luogo:'Macchiareddu (CA)', regioni:['Sardegna']},
    {ente:'Fondazione ONAOSI – Montebello', luogo:'Perugia', regioni:['Umbria']},
    {ente:'Fondazione ONAOSI', luogo:'Perugia', regioni:['Umbria']},
    {ente:'Fondazione ONAOSI – Porto Verde', luogo:'Misano Adriatico (RN)', regioni:['Emilia-Romagna']},
    {ente:'Azienda Pubblica di Servizi alla Persona ITIS', luogo:'Trieste', regioni:['Friuli-Venezia Giulia']},
    {ente:'Comune di Filottrano', luogo:'Filottrano (AN)', regioni:['Marche']},
    {ente:'Prefettura (CC) di Campobasso', luogo:'Campobasso', regioni:['Molise']},
    {ente:'Fondazione ONAOSI', luogo:'Padova', regioni:['Veneto']},
    // INSERIRE QUI I NUOVI APPALTI
];
const regionIdMap = {
    "Abruzzo": "IT_65",
    "Basilicata": "IT-77",
    "Calabria": "IT-78",
    "Campania": "IT-72",
    "Emilia-Romagna": "IT-45",
    "Friuli-Venezia Giulia": "IT-36",
    "Lazio": "IT-62",
    "Liguria": "IT-42",
    "Lombardia": "IT-25",
    "Marche": "IT-57",
    "Molise": "IT-67",
    "Piemonte": "IT-21",
    "Puglia": "IT-75",
    "Sardegna": "IT-88",
    "Sicilia": "IT-82",
    "Toscana": "IT-52",
    "Trentino-Alto Adige": "IT-32",
    "Umbria": "IT-55",
    "Valle d’Aosta": "IT-23",
    "Veneto": "IT-34"
};
// Regioni servite e appalti per regione: calcolati da appaltiData, non modificare.
const appaltiPerRegione = {};
appaltiData.forEach(a => a.regioni.forEach(r => (appaltiPerRegione[r] = appaltiPerRegione[r] || []).push(a)));
const activeRegions = Object.keys(regionIdMap).filter(r => appaltiPerRegione[r]);
const escHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const companyNumbers = [
    {value:250, suffix:'+', label:'Addetti operativi'},
    {value:40, suffix:'+', label:'Commesse gestite'},
    {value:activeRegions.length, suffix:'', label:'Regioni servite'}
];
const nationalPresence = () => `
<section class="national-presence" aria-labelledby="presence-heading">
  <div class="wrap">
    <div class="presence-eyebrow">LA HOLDING · PRESENZA TERRITORIALE</div>
    <h2 id="presence-heading">Una presenza nazionale.</h2>
    <p class="presence-intro">Un’organizzazione operativa distribuita sul territorio italiano, pronta a rispondere alle esigenze di nuovi committenti.</p>
    <div class="presence-numbers">
      ${companyNumbers.map(item=>`<div class="presence-stat"><strong class="presence-counter" data-target="${item.value}" data-suffix="${item.suffix}">${item.value}${item.suffix}</strong><span>${item.label}</span></div>`).join('')}
    </div>
    <div class="presence-map-layout">
      <div class="presence-map-box">
        <div class="italy-map" role="group" aria-label="Cartina delle regioni servite: seleziona una regione per vedere gli appalti"><p>${activeRegions.join(', ')}</p></div>
        <div class="presence-map-key"><span class="map-scale-key">Appalti per regione <i class="map-scale" aria-hidden="true"><b style="background:#a9ddf3"></b><b style="background:#62c2ec"></b><b style="background:#1f9fd8"></b><b style="background:#007eb8"></b></i> 1 → 5+</span><span><i class="map-selected"></i>Selezionata</span><span><i class="map-inactive"></i>Nuove aree di intervento</span></div>
        <p class="presence-hint">Seleziona una regione sulla cartina o qui sotto per vedere gli appalti.</p>
        <div class="presence-chips" role="group" aria-label="Seleziona una regione">${activeRegions.map(r=>`<button type="button" data-regione="${escHtml(r)}" aria-pressed="false">${escHtml(r)} <b>${appaltiPerRegione[r].length}</b></button>`).join('')}</div>
      </div>
      <div class="presence-map-content">
        <div class="presence-detail" id="presence-detail" tabindex="-1" aria-live="polite" hidden></div>
        <div class="presence-default">
        <div class="presence-eyebrow">CAPACITÀ OPERATIVA</div>
        <h3>Vicini ai nostri clienti.<br>Ovunque in Italia.</h3>
        <p>La nostra organizzazione gestisce servizi di pulizia professionale, portierato, reception e vigilanza non armata in diverse regioni italiane.</p>
        <div class="presence-coverage"><strong>${activeRegions.length} su 20</strong><span>Regioni attualmente servite</span><div class="presence-progress" role="progressbar" aria-label="Regioni servite" aria-valuemin="0" aria-valuemax="20" aria-valuenow="${activeRegions.length}"><div style="width:${activeRegions.length/20*100}%"></div></div></div>
        <p>Disponibilità ad attivare nuovi servizi su tutto il territorio nazionale, isole comprese, attraverso una pianificazione dedicata delle risorse umane, tecniche e logistiche.</p>
        <a class="presence-btn" href="contatti.html#richiesta">Richiedi un sopralluogo</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

const home=`<section class="hero hero-modern" data-scene="pulizie"><div class="hero-background" aria-hidden="true"><img class="scene scene-cleaning" src="assets/pulizie.jpg" alt="" fetchpriority="high"><img class="scene scene-reception" src="assets/reception.jpg" alt=""></div><div class="wrap hero-layout"><div class="hero-content"><div class="eyebrow">La Holding · Facility Management</div><h1>Pulizie professionali.<br><span>Portierato e accoglienza.</span></h1><p>La cura degli ambienti e il presidio delle strutture.<br> Un unico interlocutore per enti pubblici e imprese.</p><div class="actions">${accessActions}<a class="btn outline" href="servizi.html">Scopri i servizi</a></div></div><div class="hero-selector" role="group" aria-label="Scegli l’immagine del servizio"><button type="button" class="scene-choice selected" data-scene="pulizie" aria-pressed="true"><span class="choice-kicker">CURA DEGLI AMBIENTI</span><span>Pulizie professionali</span></button><button type="button" class="scene-choice" data-scene="reception" aria-pressed="false"><span class="choice-kicker">PRESIDIO DELLE STRUTTURE</span><span>Portierato e reception</span></button></div><div class="hero-corner" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div></section>${brand}${nationalPresence()}<section class="section"><div class="wrap"><div class="section-top"><div><div class="eyebrow">Le nostre competenze</div><h2>I nostri servizi.</h2></div><p>Dalla pulizia degli ambienti alla gestione degli ingressi, un’organizzazione vicina alle necessità del cliente.</p></div><div class="cards-two"><article class="service"><div class="service-picture"><img src="assets/pulizie.jpg" alt="Addetti alla pulizia di un ufficio" loading="lazy"><span class="tag">PULIZIE PROFESSIONALI</span></div><div class="service-content"><h3>Pulizie professionali.</h3><p>Pulizia di uffici, condomìni e ambienti aziendali, con attività organizzate in funzione dell’utilizzo degli spazi e delle esigenze del committente.</p><a class="text-link" href="servizi.html#pulizie">Scopri i servizi di pulizia</a></div></article><article class="service"><div class="service-picture"><img src="assets/reception.jpg" alt="Servizio di reception e accoglienza" loading="lazy"><span class="tag orange">PORTIERATO E ACCOGLIENZA</span></div><div class="service-content"><h3>Portierato e reception.</h3><p>Portierato, reception e vigilanza non armata: accoglienza dei visitatori, gestione degli accessi e presidio quotidiano delle strutture.</p><a class="text-link" href="servizi.html#portierato">Scopri i servizi di portierato</a></div></article></div></div></section><section class="section soft"><div class="wrap split"><div class="about-visual"><img src="assets/reception.jpg" alt="Postazione di reception e accoglienza" loading="lazy"><div class="about-stamp"><span>LA HOLDING</span><strong>Organizzazione.<br>Presenza. Cura.</strong></div></div><div><div class="eyebrow">Chi siamo</div><h2>La Holding, al tuo fianco.</h2><p>Operiamo sul territorio nazionale unendo coordinamento operativo, personale qualificato e attenzione alle esigenze di ogni cliente.</p><div class="value-row"><span class="value-icon" aria-hidden="true">◇</span><div><b>Servizi pensati per ogni struttura</b><p>Modalità operative coerenti con gli spazi, gli orari e i flussi di persone.</p></div></div><div class="value-row"><span class="value-icon" aria-hidden="true">◇</span><div><b>Un rapporto diretto con il cliente</b><p>Verifiche operative e strumenti digitali a supporto della gestione.</p></div></div><a class="text-link" href="chi-siamo.html">Conosci La Holding</a></div></div></section><section class="section"><div class="wrap"><div class="section-top"><div><div class="eyebrow">Alcune nostre esperienze</div><h2>Tra i nostri partner:</h2></div><a class="text-link" href="esperienze.html">Esplora le nostre referenze</a></div>${projects()}</div></section>${innovation()}<section class="section"><div class="wrap"><div class="eyebrow">Qualità, sicurezza e responsabilità</div><h2>Le nostre certificazioni.</h2><p>Le certificazioni riportate nella nostra brochure aziendale.</p>${certs()}</div></section>${cta()}`;
const about=`${pageHero('Chi siamo','Persone, organizzazione.<br>La Holding.','Affianchiamo enti pubblici e imprese nella cura degli ambienti e nel presidio delle strutture, con un’organizzazione attenta alle esigenze di ogni cliente.')}<section class="section"><div class="wrap split"><div><h2>Vicini ai luoghi.<br>Attenti alle persone.</h2><p>La Holding opera nel facility management, con un’attenzione particolare ai servizi di pulizia professionale, portierato, reception, accoglienza e vigilanza non armata.</p><p>Definiamo modalità di servizio coerenti con le caratteristiche dei luoghi, gli orari di apertura e i flussi di persone. Coordinamento operativo, formazione e verifiche sul servizio accompagnano il lavoro quotidiano.</p><p>Le nostre persone rappresentano il primo punto di contatto con chi entra negli edifici. Per questo valorizziamo discrezione, capacità di relazione e senso di responsabilità.</p></div><div class="about-visual"><img src="assets/reception.jpg" alt="Postazione di reception e accoglienza" loading="lazy"><div class="about-stamp"><span>LA HOLDING</span><strong>Organizzazione.<br>Presenza. Cura.</strong></div></div></div></section><section class="section soft"><div class="wrap"><div class="eyebrow">I nostri valori</div><h2>Quello in cui crediamo,<br>nel lavoro di ogni giorno.</h2><div class="cards-two">${[['Affidabilità','Mantenere gli impegni, garantire continuità al presidio e gestire con attenzione ogni responsabilità affidata.'],['Rispetto delle persone','Accogliere ogni utente con cortesia, discrezione e disponibilità, valorizzando l’ascolto.'],['Sicurezza','Personale preparato, procedure chiare e segnalazioni tempestive, nel rispetto delle competenze assegnate.'],['Integrità e responsabilità','Valorizzare il lavoro, le pari opportunità e il rispetto dell’ambiente nei rapporti con clienti, collaboratori e fornitori.']].map(([t,p])=>`<div class="service-content service"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>${innovation()}<section class="section" id="certificazioni"><div class="wrap"><div class="eyebrow">Sistemi di gestione</div><h2>Le nostre certificazioni.</h2><p>Qualità, sicurezza, ambiente, etica ed efficienza: gli ambiti rappresentati dalle certificazioni della brochure.</p>${certs()}<div class="actions"><a class="btn outline" href="assets/brochure-la-holding.pdf" target="_blank" rel="noopener">Consulta la brochure</a></div></div></section>${cta()}`;
const services=`${pageHero('I nostri servizi','La cura e il presidio<br>dei tuoi spazi.','Pulizie professionali e portierato: due aree di competenza, coordinate per rispondere alle esigenze operative di enti pubblici e imprese.')}<section class="section" id="pulizie"><div class="wrap detail-grid"><div><div class="eyebrow">Pulizie professionali</div><h2>Ambienti ordinati,<br>curati, accoglienti.</h2><p>Ci occupiamo della pulizia di uffici, condomìni e ambienti aziendali. L’organizzazione del servizio parte dalla conoscenza degli spazi, delle modalità di utilizzo e delle attività richieste.</p><ul class="feature-list"><li>Pulizia degli ambienti di lavoro e degli spazi comuni.</li><li>Attività definite in base alle caratteristiche delle superfici.</li><li>Programmazione degli interventi e degli orari.</li><li>Coordinamento operativo e confronto con il referente del cliente.</li></ul><a class="btn" href="contatti.html?servizio=pulizie#richiesta">Richiedi un sopralluogo</a></div><img src="assets/pulizie.jpg" alt="Pulizia professionale in un ambiente di lavoro"></div></section><section class="section soft" id="portierato"><div class="wrap detail-grid"><img src="assets/reception.jpg" alt="Postazione per l’accoglienza dei visitatori" loading="lazy"><div><div class="eyebrow">Portierato, reception e vigilanza non armata</div><h2>Una presenza attenta.<br>Un’accoglienza professionale.</h2><p>Accogliamo i visitatori, orientiamo gli utenti e presidiamo gli ingressi, contribuendo al regolare svolgimento delle attività nelle strutture affidate.</p><ul class="feature-list"><li>Accoglienza, reception e orientamento dei visitatori.</li><li>Gestione degli accessi e dei flussi di persone.</li><li>Custodia delle chiavi secondo le procedure concordate.</li><li>Segnalazione tempestiva delle anomalie.</li><li>Supporto operativo e raccordo con il cliente.</li></ul><a class="btn" href="contatti.html?servizio=portierato#richiesta">Richiedi un sopralluogo</a></div></div></section><section class="section"><div class="wrap reading"><div class="eyebrow">Domande frequenti</div><h2>Costruiamo il servizio insieme.</h2><details class="accordion"><summary>Come si definisce il servizio più adatto?</summary><p>Partiamo dalle esigenze del committente e dalle caratteristiche della struttura. Il confronto iniziale e l’eventuale sopralluogo permettono di definire attività, orari e modalità di coordinamento.</p></details><details class="accordion"><summary>Posso richiedere sia pulizie sia portierato?</summary><p>Sì. Puoi indicare entrambi i servizi nella richiesta e descrivere le necessità dei tuoi spazi.</p></details><details class="accordion"><summary>Come si inviano le segnalazioni durante il servizio?</summary><p>FMFixApp è l’applicativo aziendale per le segnalazioni: consente al committente di descrivere una criticità e allegare fotografie attraverso un’interfaccia riservata, secondo le modalità di utilizzo concordate.</p></details></div></section>${cta()}`;
const references=`${pageHero('Esperienze e referenze','Luoghi diversi.<br>Responsabilità condivise.','Una selezione delle nostre esperienze nei servizi di pulizia, portierato, accoglienza e vigilanza non armata.')}<section class="section"><div class="wrap">${projects()}</div></section><section class="section soft"><div class="wrap"><div class="eyebrow">Enti e organizzazioni</div><h2>Alcune delle realtà<br>con cui collaboriamo.</h2><div class="partner-list">${['Provincia di Crotone','Università di Foggia','Istituto Italiano di Tecnologia','Agenzia del Demanio','Kyma Mobilità','Fondazione ONAOSI'].map(t=>`<div>${t}</div>`).join('')}</div><p style="margin-top:25px;font-size:14px">Referenze riportate nella brochure dei servizi di portierato.</p><a class="text-link" href="assets/brochure-la-holding.pdf" target="_blank" rel="noopener">Leggi la brochure completa</a></div></section>${cta()}`;
const contact=`${pageHero('Contatti','Cominciamo dai tuoi spazi.','Raccontaci ciò di cui hai bisogno. Possiamo valutare insieme il servizio e concordare un sopralluogo.')}<section class="section"><div class="wrap contact-grid"><div><div class="eyebrow">La Holding S.r.l.</div><h2>Un contatto diretto.</h2><div class="contact-block"><small>Telefono</small><p><a href="tel:+390802193226">080 219 32 26</a></p></div><div class="contact-block"><small>E-mail</small><p><a href="mailto:info@laholdingsrl.net">info@laholdingsrl.net</a></p></div><div class="contact-block"><small>Sede legale</small><p>Via dei Vetrai, 9<br>70026 Modugno (BA)</p></div><p style="font-size:14px">C.F. e P.IVA 08968900723</p></div><form id="richiesta"><h2>Richiedi un sopralluogo</h2><p>Compila i campi per preparare un’e-mail a La Holding. Potrai controllarla e inviarla dal tuo programma di posta; la data proposta sarà da concordare.</p><div class="form-grid"><div class="field"><label for="nome">Nome e cognome *</label><input id="nome" name="nome" autocomplete="name" required maxlength="100"></div><div class="field"><label for="ente">Azienda o ente</label><input id="ente" name="ente" autocomplete="organization" maxlength="150"></div></div><div class="form-grid"><div class="field"><label for="email">E-mail *</label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field"><label for="telefono">Telefono</label><input id="telefono" name="telefono" type="tel" autocomplete="tel"></div></div><div class="form-grid"><div class="field"><label for="servizio">Servizio di interesse *</label><select id="servizio" name="servizio" required><option value="">Seleziona un servizio</option value="pulizie">Pulizie professionali</option><option value="portierato">Portierato e reception</option><option value="entrambi">Pulizie e portierato</option></select></div><div class="field"><label for="data">Data preferita (facoltativa)</label><input id="data" name="data" type="date"></div></div><div class="field"><label for="messaggio">Descrivi la tua richiesta *</label><textarea id="messaggio" name="messaggio" required placeholder="Tipologia di struttura, località e necessità del servizio…" maxlength="3000"></textarea></div><label class="check"><input type="checkbox" required><span>Ho letto le <a href="privacy.html" target="_blank">informazioni sull’utilizzo del modulo</a>.</span></label><button class="btn" type="submit">Prepara la richiesta via e-mail</button><p id="form-status" role="status" aria-live="polite"></p></form></div></section>`;
const privacy=`${pageHero('Informazioni sul sito','Privacy e utilizzo del modulo.','Come funziona questa versione del sito e come contattare La Holding.')}<section class="section"><div class="wrap reading"><h2>Modulo di richiesta</h2><p>Il modulo prepara un messaggio nel programma di posta dell’utente, indirizzato a info@laholdingsrl.net. I dati digitati non vengono salvati dal modulo né inviati automaticamente: l’invio avviene solo quando l’utente lo conferma nel proprio programma di posta. Il gestore di posta utilizzato applica le proprie condizioni di trattamento.</p><h2>Contenuto della richiesta</h2><p>Inserisci solo le informazioni necessarie per descrivere il servizio richiesto. Una data indicata nel modulo è una preferenza e non costituisce conferma di prenotazione.</p><h2>Cookie e componenti della pagina</h2><p>Queste pagine non incorporano strumenti pubblicitari, analytics o mappe esterne. L’eventuale piattaforma di hosting e autenticazione applica le proprie informative e può utilizzare strumenti tecnici per rendere accessibile il sito.</p><h2>Contatti</h2><p>La Holding S.r.l., Via dei Vetrai, 9, 70026 Modugno (BA). Per informazioni: <a href="mailto:info@laholdingsrl.net">info@laholdingsrl.net</a>.</p><p>Questa pagina descrive il funzionamento dell’anteprima. L’informativa definitiva per il sito pubblico dovrà essere completata sulla base dei trattamenti e dei fornitori effettivamente adottati.</p></div></section>`;
const pages={home,about,services,references,contact,privacy};
document.body.innerHTML=header+`<main id="main">${pages[page]||home}</main>`+footer;
const menu=document.querySelector('.menu');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('.links').classList.toggle('open',open)});
if(page==='contact'){const form=document.querySelector('form');const service=new URLSearchParams(location.search).get('servizio');if(['pulizie','portierato','entrambi'].includes(service))form.servizio.value=service;document.querySelector('#data').min=new Date().toLocaleDateString('en-CA');form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const serviceText=form.servizio.options[form.servizio.selectedIndex].text;const body=`Buongiorno,\nvorrei richiedere informazioni e un sopralluogo per: ${serviceText}.\n\nNome: ${d.get('nome')}\nAzienda/ente: ${d.get('ente')}\nE-mail: ${d.get('email')}\nTelefono: ${d.get('telefono')}\nData preferita: ${d.get('data')||'Da concordare'}\n\n${d.get('messaggio')}\n\nGrazie.`;location.href=`mailto:info@laholdingsrl.net?subject=${encodeURIComponent('Richiesta sopralluogo – '+serviceText)}&body=${encodeURIComponent(body)}`;document.querySelector('#form-status').textContent='Richiesta preparata. Completa l’invio nel tuo programma di posta. Se non si apre, puoi scrivere direttamente a info@laholdingsrl.net. Il sopralluogo sarà confermato da La Holding.'})}
if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());

/* ==========================================
   HOME - CAMBIO AUTOMATICO IMMAGINI
   ========================================== */

if (page === 'home') {

    const hero = document.querySelector('.hero-modern');
    const buttons = document.querySelectorAll('.scene-choice');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let currentScene = 0;
    let timer;

    // TEMPO DI SCORRIMENTO AUTOMATICO
    const interval = 5000;

    function changeScene(index) {

        currentScene = index;

        hero.dataset.scene = buttons[index].dataset.scene;

        buttons.forEach((button, i) => {

            const selected = i === index;

            button.classList.toggle('selected', selected);
            button.setAttribute('aria-pressed', String(selected));

        });
    }

    function startAutoplay() {

        clearInterval(timer);

        if (reduced.matches || document.hidden) return;

        timer = setInterval(() => {

            const nextScene = (currentScene + 1) % buttons.length;

            changeScene(nextScene);

        }, interval);
    }

    // SELEZIONE MANUALE

    buttons.forEach((button, index) => {

        button.addEventListener('click', () => {

            changeScene(index);
            startAutoplay();

        });

    });

    document.addEventListener('visibilitychange', startAutoplay);
    reduced.addEventListener('change', startAutoplay);

    // AVVIO AUTOMATICO

    changeScene(0);
    startAutoplay();

}

// Accessible carousel: native touch scrolling, manual controls and optional autoplay.
document.querySelectorAll('.ref-carousel').forEach(carousel=>{
 const track=carousel.querySelector('.ref-track');
 const cards=Array.from(track.children);
 const toggle=carousel.querySelector('.ref-toggle');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let playing=!reduced.matches, hovered=false, focused=false, visible=true, timer;
 const step=()=>cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:track.clientWidth;
 const position=()=>Math.round(track.scrollLeft/step());
 const maxPosition=()=>Math.max(0,Math.round((track.scrollWidth-track.clientWidth)/step()));
 const updateCount=()=>{const first=position()+1;const shown=Math.max(1,Math.round((track.clientWidth+parseFloat(getComputedStyle(track).gap))/step()));carousel.querySelector('.ref-count').textContent=`${shown===1?first:first+'–'+Math.min(cards.length,first+shown-1)} di ${cards.length}`;};
 const move=direction=>{let next=position()+direction;const max=maxPosition();if(next>max)next=0;if(next<0)next=max;track.scrollTo({left:next*step(),behavior:reduced.matches?'instant':'smooth'});};
 const schedule=()=>{clearInterval(timer);toggle.textContent=playing?'Pausa':'Riprendi';toggle.setAttribute('aria-label',playing?'Metti in pausa lo scorrimento automatico':'Avvia lo scorrimento automatico');if(playing&&!hovered&&!focused&&visible&&!document.hidden)timer=setInterval(()=>move(1),5000);};
 carousel.querySelector('.ref-prev').addEventListener('click',()=>{move(-1);schedule();});
 carousel.querySelector('.ref-next').addEventListener('click',()=>{move(1);schedule();});
 toggle.addEventListener('click',()=>{playing=!playing;schedule();});
 carousel.addEventListener('mouseenter',()=>{hovered=true;schedule();});
 carousel.addEventListener('mouseleave',()=>{hovered=false;schedule();});
 carousel.addEventListener('focusin',()=>{focused=true;schedule();});
 carousel.addEventListener('focusout',event=>{focused=carousel.contains(event.relatedTarget);schedule();});
 track.addEventListener('pointerdown',()=>{playing=false;schedule();},{passive:true});
 track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}if(['ArrowRight','ArrowLeft','Home','End'].includes(event.key)){playing=false;schedule();}if(event.key==='Home'||event.key==='End'){event.preventDefault();track.scrollTo({left:event.key==='Home'?0:track.scrollWidth,behavior:reduced.matches?'instant':'smooth'});}});
 track.addEventListener('scroll',updateCount,{passive:true});
 window.addEventListener('resize',updateCount);
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{if(reduced.matches)playing=false;schedule();});
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();},{threshold:0.15}).observe(carousel);
 updateCount();schedule();
});
/* ==========================================
   FUNZIONAMENTO CAROSELLO CERTIFICAZIONI
   ========================================== */


/* Stili riservati esclusivamente al carosello certificazioni. */
const certificationStyles = document.createElement('style');
certificationStyles.textContent = `
.lh-cert-carousel {width:100%;max-width:100%;min-width:0;margin-top:20px;}
.lh-cert-carousel .lh-cert-track {display:flex;gap:16px;max-width:100%;min-width:0;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:5px 0 12px;align-items:stretch;}
.lh-cert-carousel .lh-cert-track::-webkit-scrollbar {display:none;}
.lh-cert-carousel .lh-cert-track > .cert {box-sizing:border-box;flex:0 0 calc((100% - 64px) / 5);min-width:0;margin:0;scroll-snap-align:start;text-align:center;}
.lh-cert-carousel .cert-logo {height:110px;display:flex;align-items:center;justify-content:center;}
.lh-cert-carousel .cert-logo img {width:100%;max-width:150px;max-height:100px;object-fit:contain;}
.lh-cert-carousel .lh-cert-controls {display:flex;justify-content:flex-end;gap:10px;margin-top:10px;}
.lh-cert-carousel .lh-cert-controls button {background:transparent;border:1px solid #007eb8;color:#007eb8;border-radius:6px;padding:8px 16px;font:inherit;font-size:13px;cursor:pointer;}
.lh-cert-carousel .lh-cert-controls button:hover {background:#007eb8;color:#fff;}
@media (max-width:1000px) {.lh-cert-carousel .lh-cert-track > .cert {flex-basis:calc((100% - 32px) / 3);}}
@media (max-width:600px) {.lh-cert-carousel .lh-cert-track > .cert {flex-basis:calc((100% - 16px) / 2);}}
`;
document.head.appendChild(certificationStyles);

document.querySelectorAll('.lh-cert-carousel').forEach(carousel => {

    const track = carousel.querySelector('.lh-cert-track');
    const prev = carousel.querySelector('.lh-cert-prev');
    const next = carousel.querySelector('.lh-cert-next');

    const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let timer;

    function step() {

        const cards = track.querySelectorAll('.cert');

        return cards.length > 1
            ? cards[1].offsetLeft - cards[0].offsetLeft
            : track.clientWidth;
    }

    function move(direction) {

        const max = Math.max(
            0, track.scrollWidth - track.clientWidth
        );

        let position = track.scrollLeft + step() * direction;

        if (direction > 0 && track.scrollLeft >= max - 1) position = 0;
        if (direction < 0 && track.scrollLeft <= 1) position = max;

        track.scrollTo({
            left: Math.max(0, Math.min(position, max)),
            behavior: reduced.matches ? 'instant' : 'smooth'
        });
    }

    function stop() {
        clearInterval(timer);
    }

    function start() {
        stop();

        if (!reduced.matches &&
            !document.hidden &&
            !carousel.matches(':hover') &&
            !carousel.matches(':focus-within')) {

            timer = setInterval(() => move(1), 5000);
        }
    }

    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', () => {
        requestAnimationFrame(start);
    });

    track.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight' ||
            event.key === 'ArrowLeft') {
            event.preventDefault();
            move(event.key === 'ArrowRight' ? 1 : -1);
        }
    });

    document.addEventListener('visibilitychange', start);
    reduced.addEventListener('change', start);

    start();

});
/* ==========================================
   PRESENZA NAZIONALE - STILI E FUNZIONAMENTO
   ========================================== */
if (document.querySelector('.national-presence')) {
    const presenceStyles = document.createElement('style');
    presenceStyles.textContent = `
.national-presence{background:#123e58;color:#fff;padding:38px 0;overflow:hidden}
.national-presence .presence-eyebrow{color:#70ccef;font-size:11px;font-weight:700;letter-spacing:1.6px;margin-bottom:12px}
.national-presence h2{color:#fff;font-size:clamp(29px,3vw,38px);margin:0 0 12px;letter-spacing:-1px}
.national-presence .presence-intro{color:#d5e5ee;font-size:15px;line-height:1.6;max-width:780px;margin-bottom:24px}
.national-presence .presence-numbers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:26px}
.national-presence .presence-stat{border:1px solid #345569;background:rgba(255,255,255,.025);border-radius:8px;padding:20px 12px;text-align:center}
.national-presence .presence-stat strong{display:block;font-size:clamp(32px,4vw,48px);font-weight:700;color:#64c8f2;line-height:1.2;font-variant-numeric:tabular-nums;margin-bottom:6px}
.national-presence .presence-stat span{display:block;font-size:14px;color:#fff}
.national-presence .presence-map-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:40px;padding-top:24px;border-top:1px solid #345569}
.national-presence .presence-map-box{min-width:0;text-align:center}
.national-presence .italy-map{display:block;width:100%;max-width:360px;height:420px;margin:0 auto;border:0}
.national-presence .presence-map-key{display:flex;justify-content:center;flex-wrap:wrap;gap:12px 20px;margin-top:12px}
.national-presence .presence-map-key span{display:inline-flex;align-items:center;gap:7px;color:#d5e5ee;font-size:12px}
.national-presence .presence-map-key i{width:12px;height:12px;border-radius:3px;display:inline-block}
.national-presence .map-active{background:#34b6eb}.national-presence .map-inactive{background:#8496a3}
.national-presence .presence-map-content{min-width:0}
.national-presence .presence-map-content h3{color:#123e58;font-size:clamp(24px,2.5vw,32px);line-height:1.2;margin-bottom:16px;letter-spacing:-.5px}
.national-presence .presence-map-content p{color:#d5e5ee;font-size:15px;line-height:1.7;margin-bottom:18px}
.national-presence .presence-coverage{padding:18px;margin:20px 0;border:1px solid #345569;border-radius:8px;background:#173b50}
.national-presence .presence-coverage strong{display:block;font-size:28px;color:#64c8f2;margin-bottom:4px}
.national-presence .presence-coverage span{color:#fff;font-size:13px}
.national-presence .presence-progress{width:100%;height:6px;background:#345569;border-radius:10px;overflow:hidden;margin-top:14px}
.national-presence .presence-progress div{height:100%;background:#34b6eb;border-radius:10px}
.national-presence .presence-btn{display:inline-flex;align-items:center;justify-content:center;background:#007eb8;color:#fff;border:1px solid #007eb8;border-radius:6px;text-decoration:none;padding:12px 22px;font-size:13px;font-weight:600}
.national-presence .presence-btn:hover{background:#00699b;color:#fff}
@media(max-width:800px){.national-presence{padding:32px 0}.national-presence .presence-map-layout{gap:24px}.national-presence .italy-map{height:340px}.national-presence .presence-numbers{gap:12px}}
@media(max-width:600px){.national-presence{padding:28px 0}.national-presence .presence-map-layout{grid-template-columns:1fr;gap:24px}.national-presence .italy-map{height:330px;max-width:300px}.national-presence .presence-numbers{gap:8px}.national-presence .presence-stat{padding:14px 5px}.national-presence .presence-stat strong{font-size:28px}.national-presence .presence-stat span{font-size:11px}.national-presence .presence-map-content h3{font-size:25px}.national-presence .presence-map-content p{font-size:14px}}
`;
    document.head.appendChild(presenceStyles);
    // Colori della cartina: servita, passaggio del mouse, selezionata, non servita.
    const presenceRegions = {};
    let selectedRegion = null;
    // Intensità del blu in base al numero di appalti: 1, 2, 3-4, 5 o più.
    const presenceShades = ['#a9ddf3','#62c2ec','#1f9fd8','#007eb8'];
    const shadeFor = n => presenceShades[n>=5?3:n>=3?2:n-1];
    const presenceBadges = {};
    let presenceSvg = null;
    function paintRegion(name, hover=false){
        const region=presenceRegions[name]; if(!region)return;
        const active=activeRegions.includes(name);
        const selected=name===selectedRegion;
        const color=selected?'#123e58':active?(hover?'#8bdcff':shadeFor(appaltiPerRegione[name].length)):(hover?'#c9d4dc':'#dce4ea');
        region.style.setProperty('fill',color,'important');
        region.style.opacity=selectedRegion&&!selected?'.55':'1';
        region.style.transform=selected?'translateY(-4px)':hover&&active?'translateY(-2px)':'';
        region.style.filter=selected?'drop-shadow(0 8px 10px rgba(18,62,88,.35))':'';
        presenceBadges[name]?.classList.toggle('is-selected',selected);
        presenceBadges[name]?.classList.toggle('is-dim',!!selectedRegion&&!selected);
    }
    function selectRegion(name){
        selectedRegion=name;
        Object.keys(presenceRegions).forEach(r=>paintRegion(r));
        // La regione selezionata va in primo piano, i numeri restano sopra.
        const region=presenceRegions[name];
        if(region){region.parentNode.appendChild(region);const layer=presenceSvg?.querySelector('.presence-badges');if(layer)presenceSvg.appendChild(layer);}
        document.querySelectorAll('.presence-chips button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.regione===name)));
        const detail=document.getElementById('presence-detail');
        const fallback=document.querySelector('.presence-default');
        if(!detail||!fallback)return;
        if(!name){detail.hidden=true;fallback.hidden=false;return;}
        const list=appaltiPerRegione[name]||[];
        detail.innerHTML=`<div class="presence-detail-head"><button type="button" class="presence-back">← Tutte le regioni</button></div>
          <div class="presence-detail-title"><div><div class="presence-eyebrow">APPALTI IN CORSO</div><h3>${escHtml(name)}</h3></div><div class="presence-big"><strong>${list.length}</strong><span>${list.length===1?'appalto':'appalti'}</span></div></div>
          <ul class="presence-list">${list.map((a,i)=>`<li style="--i:${i}"><b>${escHtml(a.ente)}</b><span>${escHtml(a.luogo)}${a.servizio?' · '+escHtml(a.servizio):''}</span></li>`).join('')}</ul>
          <a class="presence-btn" href="contatti.html#richiesta">Richiedi un sopralluogo</a>`;
        detail.querySelector('.presence-back').addEventListener('click',()=>selectRegion(null));
        fallback.hidden=true; detail.hidden=false;
        // Su smartphone il pannello è sotto la cartina: lo porta in vista.
        const box=detail.getBoundingClientRect();
        if(box.top>window.innerHeight*0.8||box.bottom<0)detail.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
    }
    // Punto interno alla regione, il più possibile lontano dai bordi, per il numero.
    function regionAnchor(svg, el){
        const shapes=el instanceof SVGGeometryElement?[el]:[...el.querySelectorAll('path,polygon')];
        const area=x=>{const b=x.getBBox();return b.width*b.height};
        const shape=shapes.sort((a,b)=>area(b)-area(a))[0]; if(!shape)return null;
        const b=shape.getBBox(), cx=b.x+b.width/2, cy=b.y+b.height/2, pt=svg.createSVGPoint();
        const inside=(x,y)=>{pt.x=x;pt.y=y;return shape.isPointInFill?shape.isPointInFill(pt):true};
        let best={x:cx,y:cy}, score=-Infinity;
        const steps=16, m=Math.min(b.width,b.height)*0.14;
        for(let i=1;i<steps;i++)for(let j=1;j<steps;j++){
            const x=b.x+b.width*i/steps, y=b.y+b.height*j/steps;
            if(!inside(x,y))continue;
            const margin=[[m,0],[-m,0],[0,m],[0,-m],[m*.7,m*.7],[-m*.7,-m*.7],[m*.7,-m*.7],[-m*.7,m*.7]].filter(([dx,dy])=>inside(x+dx,y+dy)).length;
            const sc=margin*1000-Math.hypot(x-cx,y-cy);
            if(sc>score){score=sc;best={x,y};}
        }
        // Coordinate riportate nello spazio della cartina (gestisce eventuali gruppi trasformati).
        const ctm=svg.getCTM(), sctm=shape.getCTM();
        if(ctm&&sctm){pt.x=best.x;pt.y=best.y;const q=pt.matrixTransform(ctm.inverse().multiply(sctm));return {x:q.x,y:q.y};}
        return best;
    }
    function addPresenceBadges(svg){
        const NS='http://www.w3.org/2000/svg', vb=svg.viewBox.baseVal, unit=(vb&&vb.width?vb.width:610)/610;
        const layer=document.createElementNS(NS,'g'); layer.setAttribute('class','presence-badges'); layer.setAttribute('aria-hidden','true');
        activeRegions.forEach(name=>{
            const region=presenceRegions[name]; if(!region)return;
            const p=regionAnchor(svg,region); if(!p)return;
            const n=appaltiPerRegione[name].length, r=(n>=10?23:19)*unit;
            const g=document.createElementNS(NS,'g'); g.setAttribute('class','presence-badge'); g.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
            g.innerHTML=`<circle class="pulse" r="${r}"></circle><g class="pop"><circle class="dot" r="${r}"></circle><text dy="0.35em" text-anchor="middle" font-size="${(n>=10?20:22)*unit}">${n}</text></g>`;
            layer.appendChild(g); presenceBadges[name]=g;
        });
        svg.appendChild(layer);
    }
    // Ingresso: le regioni compaiono da nord a sud, poi i numeri.
    function playPresenceEntrance(svg, map){
        const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if(reduced||!('IntersectionObserver' in window)){svg.classList.add('is-in');return;}
        const regions=Object.values(presenceRegions).map(el=>({el,y:el.getBBox().y})).sort((a,b)=>a.y-b.y);
        regions.forEach(({el})=>{el.style.opacity='0';el.style.transform='translateY(12px)';});
        const io=new IntersectionObserver(entries=>{
            if(!entries[0].isIntersecting)return; io.disconnect();
            regions.forEach(({el},i)=>{el.style.transitionDelay=`${i*45}ms`;});
            requestAnimationFrame(()=>Object.keys(presenceRegions).forEach(r=>paintRegion(r)));
            const total=regions.length*45+400;
            setTimeout(()=>{regions.forEach(({el})=>el.style.transitionDelay='');svg.classList.add('is-in');},total);
        },{threshold:.25});
        io.observe(map);
    }
    document.querySelectorAll('.presence-chips button').forEach(b=>b.addEventListener('click',()=>selectRegion(selectedRegion===b.dataset.regione?null:b.dataset.regione)));
    document.querySelectorAll('.italy-map').forEach(map => {
        async function colorRegions() {
          try {
            const response = await fetch(new URL("assets/italy.svg", document.baseURI), {cache:"no-cache"});
            if (!response.ok) throw new Error("SVG HTTP " + response.status);
            const doc = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
            if (doc.documentElement?.localName !== 'svg' || doc.querySelector('parsererror')) throw new Error('SVG non valido');
            const svg = doc.documentElement;
            if (svg.getAttribute('data-lh-colored') === 'true') return;
            svg.setAttribute('viewBox','0 0 610.30981 792.58575');
            svg.setAttribute('width','100%');
            svg.setAttribute('height','100%');
            svg.setAttribute('preserveAspectRatio','xMidYMid meet');
            ['VA','SM','FR-H','MT'].forEach(id=>{const el=doc.getElementById(id);if(el)el.style.display='none';});
            Object.entries(regionIdMap).forEach(([name,id])=>{
                const region=doc.getElementById(id);
                if(!region)return;
                const active=activeRegions.includes(name);
                const n=active?appaltiPerRegione[name].length:0;
                region.style.setProperty('stroke','#0d293b','important');
                region.style.setProperty('stroke-width','1.5','important');
                region.style.transition='fill .2s ease, opacity .3s ease, transform .3s cubic-bezier(.2,.7,.2,1)';
                region.style.transformBox='fill-box';
                region.style.transformOrigin='center';
                const title=doc.createElementNS('http://www.w3.org/2000/svg','title');
                title.textContent=name+(active?` – ${n} ${n===1?'appalto':'appalti'}`:' – Disponibilità operativa');
                region.querySelector('title')?.remove();
                region.appendChild(title);
                presenceRegions[name]=region;
                paintRegion(name);
                region.addEventListener('mouseenter',()=>paintRegion(name,true));
                region.addEventListener('mouseleave',()=>paintRegion(name));
                if(!active)return;
                region.style.cursor='pointer';
                region.setAttribute('tabindex','0');
                region.setAttribute('role','button');
                region.setAttribute('aria-label',`${name}: ${n} ${n===1?'appalto':'appalti'}`);
                region.addEventListener('click',()=>selectRegion(selectedRegion===name?null:name));
                region.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectRegion(name);}});
                region.addEventListener('focus',()=>paintRegion(name,true));
                region.addEventListener('blur',()=>paintRegion(name));
            });
            svg.setAttribute('data-lh-colored','true');
            svg.style.display = 'block';
            svg.style.width = '100%';
            svg.style.height = '100%';
            map.replaceChildren(svg);
            presenceSvg = svg;
            addPresenceBadges(svg);
            playPresenceEntrance(svg, map);
          } catch (error) {
            console.error('Caricamento cartina La Holding:', error);
          }
        }
        colorRegions();
    });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
        const observer=new IntersectionObserver(entries=>{
            entries.forEach(entry=>{
                if(!entry.isIntersecting)return;
                const counter=entry.target;
                observer.unobserve(counter);
                const target=Number(counter.dataset.target), suffix=counter.dataset.suffix||'';
                let start;
                function tick(time){
                    if(start===undefined)start=time;
                    const progress=Math.min((time-start)/1500,1);
                    counter.textContent=Math.floor(target*(1-Math.pow(1-progress,3)))+suffix;
                    if(progress<1)requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            });
        },{threshold:.3});
        document.querySelectorAll('.national-presence .presence-counter').forEach(el=>observer.observe(el));
    }
}
/* ==========================================
   PRESENZA NAZIONALE - TEMA CHIARO
   ========================================== */

const presenceLightStyle = document.createElement('style');

presenceLightStyle.textContent = `

.national-presence {
    background: #f2f6f9;
    color: #123e58;
}

.national-presence h2,
.national-presence h3 {
    color: #123e58;
}

.national-presence .presence-eyebrow {
    color: #007eb8;
}

.national-presence .presence-intro,
.national-presence .presence-map-content p {
    color: #526875;
}

.national-presence .presence-stat {
    background: #f2f6f9;
    border-color: #dce4ea;
}

.national-presence .presence-stat strong {
    color: #123e58;
}

.national-presence .presence-stat span {
    color: #123e58;
}

.national-presence .presence-map-layout {
    border-color: #dce4ea;
}

.national-presence .presence-map-key span {
    color: #526875;
}

.national-presence .presence-coverage {
    background: #f2f6f9;
    border-color: #dce4ea;
}

.national-presence .presence-coverage strong {
    color: #123e58;
}

.national-presence .presence-coverage span {
    color: #526875;
}

.national-presence .presence-progress {
    background: #dce4ea;
}

.national-presence .presence-progress div {
    background: #007eb8;
}

.national-presence .map-active {
    background: #007eb8;
}

.national-presence .map-inactive {
    background: #dce4ea;
}

.national-presence .presence-btn {
    background: #007eb8;
    color: #ffffff;
}

`;

document.head.appendChild(presenceLightStyle);

/* ==========================================
   PRESENZA NAZIONALE - APPALTI PER REGIONE
   ========================================== */
const presenceAppaltiStyle = document.createElement('style');
presenceAppaltiStyle.textContent = `
.national-presence .italy-map > p{color:#526875;font-size:14px}
.national-presence .presence-map-layout{align-items:start !important}
.national-presence .map-selected{background:#123e58}
.national-presence .map-scale-key{display:inline-flex;align-items:center;gap:8px}
.national-presence .map-scale{display:inline-flex !important;width:auto !important;height:auto !important;gap:2px;background:none !important}
.national-presence .map-scale b{display:block;width:14px;height:12px;border-radius:2px}
.national-presence .presence-hint{color:#526875;font-size:13px;margin:10px 0 0;text-align:center}
.national-presence .italy-map svg{overflow:visible}
.national-presence .italy-map [role="button"]{outline:none}
.national-presence .presence-badge{pointer-events:none}
.national-presence .presence-badge .dot{fill:#fff;stroke:#123e58;stroke-width:1.5}
.national-presence .presence-badge text{fill:#123e58;font-weight:700;font-family:inherit}
.national-presence .presence-badge .pop{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.6,.5,1),opacity .3s ease}
.national-presence .is-in .presence-badge .pop{transform:scale(1)}
.national-presence .presence-badge.is-dim .pop{opacity:.6}
.national-presence .presence-badge.is-selected .dot{fill:#ffd84a;stroke:#123e58}
.national-presence .presence-badge .pulse{fill:none;stroke:#ffd84a;stroke-width:3;opacity:0;transform-box:fill-box;transform-origin:center}
.national-presence .presence-badge.is-selected .pulse{animation:presencePulse 1.8s ease-out infinite}
@keyframes presencePulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(2.2)}}
.national-presence .presence-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:16px}
.national-presence .presence-chips button{font:inherit;font-size:13px;color:#123e58;background:#fff;border:1px solid #dce4ea;border-radius:999px;padding:6px 12px;cursor:pointer;min-height:36px}
.national-presence .presence-chips button b{color:#007eb8;margin-left:4px}
.national-presence .presence-chips button:hover{border-color:#007eb8}
.national-presence .presence-chips button[aria-pressed="true"]{background:#123e58;border-color:#123e58;color:#fff}
.national-presence .presence-chips button[aria-pressed="true"] b{color:#8bdcff}
.national-presence .presence-chips button:focus-visible,.national-presence .presence-back:focus-visible{outline:3px solid #8bdcff;outline-offset:2px}
.national-presence .italy-map [role="button"]:focus{outline:none}
.national-presence .presence-map-content{position:sticky;top:96px}
.national-presence .presence-detail{scroll-margin-top:90px;background:#fff;border:1px solid #dce4ea;border-radius:12px;padding:22px 24px;box-shadow:0 10px 30px rgba(18,62,88,.08);animation:presenceIn .35s ease both}
.national-presence .presence-detail:focus{outline:none}
.national-presence .presence-detail-title{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding-bottom:14px;border-bottom:3px solid #007eb8}
.national-presence .presence-detail h3{margin:0 !important}
.national-presence .presence-big{text-align:right;line-height:1}
.national-presence .presence-big strong{display:block;font-size:44px;font-weight:800;color:#007eb8;letter-spacing:-1px}
.national-presence .presence-big span{font-size:13px;color:#526875}
.national-presence .presence-list li{animation:presenceIn .35s ease both;animation-delay:calc(var(--i,0) * 40ms)}
@keyframes presenceIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media(max-width:600px){.national-presence .presence-map-content{position:static}.national-presence .presence-big strong{font-size:36px}}
@media(prefers-reduced-motion:reduce){.national-presence .presence-detail,.national-presence .presence-list li{animation:none}.national-presence .presence-badge.is-selected .pulse{animation:none}.national-presence .presence-badge .pop{transition:none}}
.national-presence .presence-back{font:inherit;font-size:13px;font-weight:600;color:#007eb8;background:none;border:0;padding:0;margin-bottom:16px;cursor:pointer}
.national-presence .presence-count{margin-bottom:12px !important}
.national-presence .presence-list{list-style:none;margin:0 0 20px;padding:0;max-height:380px;overflow-y:auto}
.national-presence .presence-list li{padding:11px 0;border-bottom:1px solid #dce4ea}
.national-presence .presence-list li:last-child{border-bottom:0}
.national-presence .presence-list b{display:block;color:#123e58;font-size:15px;line-height:1.35}
.national-presence .presence-list span{display:block;color:#526875;font-size:13px;margin-top:2px}
@media(max-width:600px){.national-presence .presence-list{max-height:none}}
`;
document.head.appendChild(presenceAppaltiStyle);