import { CitizenGuide } from './types';

export const CITIZEN_GUIDES: CitizenGuide[] = [
  {
    id: '1',
    slug: 'dosar-apia-teren-proprietate',
    title: 'Dosar APIA – Teren în proprietate',
    category: 'APIA',
    summary: 'Documentele și pașii necesari pentru cererea unică de plată pe suprafață dacă ești proprietarul terenului.',
    description: 'Ghid complet pentru fermierii și proprietarii de terenuri agricole din comuna Peretu și împrejurimi care doresc să solicite subvenția APIA pentru suprafețele deținute în proprietate.',
    whereToGo: 'Centrul Local APIA (sau depunere online prin platforma IPA Online, cu asistență la sediul Primăriei / Ghișeul AUR).',
    fees: 'Gratuit (nu se percep taxe de depunere către APIA).',
    estimatedTime: 'Campania anuală de primăvară (martie - mai / iunie conform calendarului oficial APIA).',
    observations: 'Terenul trebuie să fie lucrat și menținut în bune condiții agricole și de mediu (GAEC). Suprafața minimă eligibilă este de regulă 1 ha, formată din parcele de minimum 0,3 ha (sau 0,1 ha pentru vii/livezi).',
    lastVerifiedAt: 'Februarie 2026',
    active: true,
    requiredDocuments: [
      {
        name: 'Act de identitate (Carte de Identitate / Buletin)',
        description: 'În termen de valabilitate. Copie + original pentru conformitate.',
        mandatory: true,
      },
      {
        name: 'Dovadă cont bancar activ (Extras de cont)',
        description: 'Emis de bancă pe numele titularului cererii APIA, cu codul IBAN vizibil.',
        mandatory: true,
      },
      {
        name: 'Adeverință de la Primărie (Registrul Agricol)',
        description: 'Atestă înscrierea terenului în Registrul Agricol la zi (eliberată în anul curent de depunere).',
        mandatory: true,
      },
      {
        name: 'Documente de proprietate',
        description: 'Titlu de proprietate, contract de vânzare-cumpărare, certificat de moștenitor sau hotărâre judecătorească definitivă.',
        mandatory: true,
      },
      {
        name: 'Identificarea parcelelor pe hartă (digitizare)',
        description: 'Plan de încadrare sau localizarea parcelelor în blocul fizic APIA.',
        mandatory: true,
      },
      {
        name: 'Cod de exploatație ANSVSA (dacă dețineți și animale)',
        description: 'Necesar doar pentru schemele de sprijin cuplat în zootehnie.',
        mandatory: false,
      }
    ],
    steps: [
      {
        number: 1,
        title: 'Verifică înscrierea în Registrul Agricol',
        description: 'Mergi la Primăria comunei (ex. Primăria Peretu) și solicită adeverința pentru APIA. Asigură-te că datele din Registrul Agricol corespund exact cu actele tale de proprietate.',
        tip: 'Verifică dacă nu există suprapuneri sau diferențe de suprafață între act și registrul agricol.'
      },
      {
        number: 2,
        title: 'Pregătește extrasul de cont bancar',
        description: 'Asigură-te că deții un cont bancar deschis pe numele tău și că acesta este activ pentru primirea subvenției.',
        tip: 'Contul bancar trebuie să fie pe numele aceluiași titular ca în cererea unică.'
      },
      {
        number: 3,
        title: 'Identifică parcelele în aplicația IPA Online',
        description: 'Delimitează parcelele agricole lucrate pe blocurile fizice corespunzătoare.',
      },
      {
        number: 4,
        title: 'Depunerea și semnarea Cererii Unice de Plată',
        description: 'Depune dosarul complet la Centrul Local APIA arondat sau online cu confirmare de primire.',
        tip: 'Păstrează numărul de înregistrare și un exemplar semnat al cererii.'
      }
    ]
  },
  {
    id: '2',
    slug: 'dosar-apia-teren-arenda',
    title: 'Dosar APIA – Teren luat în arendă',
    category: 'APIA',
    summary: 'Documentele speciale și contractele de arendă înregistrate la Primărie necesare pentru a primi subvenția pe terenurile arendate.',
    description: 'Ghid destinat fermierilor și exploatațiilor agricole care utilizează terenuri agricole pe baza unor contracte de arendă încheiate cu proprietarii.',
    whereToGo: 'Centrul Local APIA și Biroul Registru Agricol din cadrul Primăriei locale unde este înregistrat contractul de arendă.',
    fees: 'Gratuit la depunerea APIA. (Înregistrarea arendei la primărie se face conform procedurii locale).',
    estimatedTime: 'Conform campaniei anuale de depunere a cererilor unice APIA.',
    observations: 'Contractul de arendare trebuie să fie valabil pe toată perioada campaniei și să fie înregistrat în Registrul Special de Arendă la Primărie.',
    lastVerifiedAt: 'Februarie 2026',
    active: true,
    requiredDocuments: [
      {
        name: 'Act de identitate arendaș (CI/BI sau CUI pentru firme)',
        description: 'Copie act identitate reprezentant / titular exploatație.',
        mandatory: true,
      },
      {
        name: 'Contracte de arendare încheiate și înregistrate',
        description: 'Trebuie să aibă număr de înregistrare la Consiliul Local / Primărie și să fie în vigoare.',
        mandatory: true,
      },
      {
        name: 'Tabel centralizator al contractelor de arendare',
        description: 'Tabel vizat de Primărie cuprinzând proprietarii, suprafețele, tarlaua, parcela și perioada de arendare.',
        mandatory: true,
      },
      {
        name: 'Adeverință de la Registrul Agricol pentru suprafața totală utilizată',
        description: 'Eliberată de primărie, confirmând suprafața totală luată în arendă și exploatată.',
        mandatory: true,
      },
      {
        name: 'Extras de cont bancar activ',
        description: 'Pe numele titularului exploatației/arendașului.',
        mandatory: true,
      }
    ],
    steps: [
      {
        number: 1,
        title: 'Verificarea valabilității contractelor de arendă',
        description: 'Asigură-te că toate contractele de arendă nu au expirat și că sunt înregistrate oficial la Primărie.',
        tip: 'Dacă un contract a expirat, semnează un act adițional de prelungire înainte de depunerea dosarului.'
      },
      {
        number: 2,
        title: 'Obținerea vizei și a adeverinței de la Primărie',
        description: 'Depune tabelul centralizator la Primărie pentru verificare și obținerea adeverinței de Registru Agricol.',
      },
      {
        number: 3,
        title: 'Completarea declarației de suprafață la APIA',
        description: 'Introduceți parcelele pe harta IPA Online și atașați datele contractelor de arendă.',
        tip: 'Evitați dubla declarare: asigurați-vă că proprietarul nu a depus cerere APIA pentru aceeași suprafață arendată.'
      },
      {
        number: 4,
        title: 'Înregistrarea și confirmarea dosarului APIA',
        description: 'Semnarea cererii finale și arhivarea dovezii de înregistrare.',
      }
    ]
  },
  {
    id: '3',
    slug: 'certificat-fiscal-primarie',
    title: 'Certificat de atestare fiscală de la Primărie',
    category: 'Primărie',
    summary: 'Actul oficial eliberat de Direcția de Taxe și Impozite Locale care atestă situația datoriilor fiscale ale persoanei fizice.',
    description: 'Document esențial solicitat la vânzarea-cumpărarea de imobile, terenuri sau autovehicule, la dezbaterea moștenirii (succesiune), la obținerea de credite ipotecare sau la diverse licitații.',
    whereToGo: 'Compartimentul Impozite și Taxe Locale din cadrul Primăriei de domiciliu (ex. Primăria Peretu).',
    fees: 'Conform HCL local (de regulă între 0 și 15 lei în funcție de regimul normal sau de urgență - informație în curs de verificare pentru Peretu).',
    estimatedTime: 'Între 24 de ore și 3-5 zile lucrătoare (valabilitate 30 de zile de la emitere pentru persoane fizice).',
    observations: 'Certificatul fiscal reflectă situația datoriilor la data emiterii. Pentru a fi eliberat fără debite, toate impozitele restante pe clădiri, terenuri, mașini și amenzile trebuie achitate.',
    lastVerifiedAt: 'Februarie 2026',
    active: true,
    requiredDocuments: [
      {
        name: 'Cerere tip pentru eliberarea certificatului fiscal',
        description: 'Completată cu datele solicitantului și motivul solicitării (ex: vânzare, succesiune, etc.).',
        mandatory: true,
      },
      {
        name: 'Actul de identitate al proprietarului / solicitantului',
        description: 'Carte de identitate în original și copie.',
        mandatory: true,
      },
      {
        name: 'Împuternicire / Procură notarială (dacă se depune prin mandatar)',
        description: 'Necesită și actul de identitate al persoanei împuternicite.',
        mandatory: false,
      },
      {
        name: 'Certificat de deces (dacă se solicită pentru succesiune)',
        description: 'Plus acte de stare civilă care atestă calitatea de moștenitor prezumtiv.',
        mandatory: false,
      },
      {
        name: 'Dovada achitării taxei de eliberare (dacă este cazul)',
        description: 'Chitanță de la casieria primăriei.',
        mandatory: false,
      }
    ],
    steps: [
      {
        number: 1,
        title: 'Verifică dacă ai amenzi sau impozite restante',
        description: 'Dacă ai amenzi de circulație neachitate sau impozite din anii anteriori, acestea vor apărea pe certificat ca debit restant.',
        tip: 'Poți achita debitele direct la casieria primăriei în momentul depunerii cererii.'
      },
      {
        number: 2,
        title: 'Completează cererea tip',
        description: 'La Ghișeul AUR sau la primărie, specifică clar scopul pentru care soliciți documentul (notariat, vânzare mașină, succesiune etc.).',
      },
      {
        number: 3,
        title: 'Depunerea actelor la ghișeul Taxe și Impozite',
        description: 'Prezinți cartea de identitate și cererea semnată. Primești număr de înregistrare.',
      },
      {
        number: 4,
        title: 'Ridicarea certificatului fiscal',
        description: 'Ridicarea documentului semnat și ștampilat de inspectorul fiscal și primar/secretar.',
        tip: 'Atenție: certificatul are valabilitate de 30 de zile pentru persoane fizice.'
      }
    ]
  },
  {
    id: '4',
    slug: 'adeverinta-registru-agricol',
    title: 'Adeverință din Registrul Agricol',
    category: 'Primărie',
    summary: 'Atestă datele privind gospodăria: suprafețele de teren deținute/lucrate, clădirile și efectivele de animale.',
    description: 'Document eliberat de Primărie, necesar pentru dosarul APIA, obținerea atestatului de producător și a carnetului de comercializare, dosare de ajutor social sau racordare la utilități.',
    whereToGo: 'Biroul Registru Agricol din cadrul Primăriei locale (ex. Primăria Peretu).',
    fees: 'Informație în curs de verificare conform HCL Peretu (în mod frecvent gratuită pentru proceduri APIA).',
    estimatedTime: '1 - 3 zile lucrătoare.',
    observations: 'Datele din adeverință trebuie să corespundă cu declarația anuală depusă de capul gospodăriei la Registrul Agricol (terenuri, culturi, animale).',
    lastVerifiedAt: 'Februarie 2026',
    active: true,
    requiredDocuments: [
      {
        name: 'Cerere scrisă adresată Primarului',
        description: 'În care se precizează scopul solicitării (APIA, medic veterinar, vânzare, ajutor social etc.).',
        mandatory: true,
      },
      {
        name: 'Act de identitate (CI/BI) al titularului de rol agricol',
        description: 'Copie și original.',
        mandatory: true,
      },
      {
        name: 'Actele de proprietate sau contractele de arendă/folosință',
        description: 'Dacă au intervenit modificări de suprafață față de anul precedent.',
        mandatory: false,
      },
      {
        name: 'Pașapoartele/formularele de identificare animale (pentru zootehnie)',
        description: 'Dacă se solicită adeverință pentru efectivele de animale (bovine, ovine, porcine etc.).',
        mandatory: false,
      }
    ],
    steps: [
      {
        number: 1,
        title: 'Verificarea poziției de rol agricol',
        description: 'Inspectorul de la Registrul Agricol identifică poziția gospodăriei tale în registrele comunei.',
      },
      {
        number: 2,
        title: 'Declararea actualizărilor (dacă este cazul)',
        description: 'Dacă ai cumpărat/vândut terenuri sau animale în ultimul an, adu documentele doveditoare pentru actualizarea rolului.',
        tip: 'Actualizarea rolului agricol este o obligație legală a oricărui deținător de terenuri sau animale.'
      },
      {
        number: 3,
        title: 'Completarea și înregistrarea cererii',
        description: 'Depunerea cererii la registratura primăriei.',
      },
      {
        number: 4,
        title: 'Eliberarea adeverinței oficiale',
        description: 'Semnată de agentul agricol, secretarul general și primar.',
      }
    ]
  },
  {
    id: '5',
    slug: 'extras-carte-funciara',
    title: 'Extras de Carte Funciară / Probleme de Cadastru',
    category: 'Cadastru',
    summary: 'Cum obții extrasul de carte funciară pentru informare sau autentificare și cum procedezi la neconcordanțe de suprafață.',
    description: 'Cartea Funciară dovedește dreptul de proprietate publicat și situația juridică a imobilului (ipoteci, sarcini, servituți, litigii).',
    whereToGo: 'Online pe portalul ANCPI (epay.ancpi.ro), la Biroul de Cadastru și Publicitate Imobiliară (BCPI) teritorial sau prin birouri notariale / topografi autorizați.',
    fees: '20 Lei (online pe epay.ancpi.ro) / 25 Lei (la ghișeu BCPI) pentru extras de informare. Extrasul de autentificare (pentru vânzare) se obține doar prin notar public.',
    estimatedTime: 'Instant până la câteva ore (pentru extras online cu număr cadastral valabil) / 2-3 zile lucrătoare la ghișeu.',
    observations: 'Pentru terenurile fără cadastru (neînscrise în Cartea Funciară), este necesară o documentație cadastrală întocmită de un inginer topograf autorizat sau înscrierea prin Cadastrul General gratuit (PNCCF) dacă se derulează în localitate.',
    lastVerifiedAt: 'Februarie 2026',
    active: true,
    requiredDocuments: [
      {
        name: 'Numărul Cadastral și Numărul de Carte Funciară',
        description: 'Găsite pe actul de intabulare sau încheierea de carte funciară anterioară.',
        mandatory: true,
      },
      {
        name: 'Numele și Prenumele / CNP-ul proprietarului',
        description: 'Pentru verificarea corectitudinii imobilului.',
        mandatory: true,
      },
      {
        name: 'Actul de identitate al solicitantului',
        description: 'Dacă se depune cerere fizică la ghișeul BCPI.',
        mandatory: false,
      },
      {
        name: 'Dovada plății tarifului ANCPI',
        description: 'Plată cu cardul pe site-ul ANCPI sau chitanță bancară.',
        mandatory: true,
      }
    ],
    steps: [
      {
        number: 1,
        title: 'Verifică dacă imobilul are număr cadastral',
        description: 'Dacă terenul are doar titlu vechi de proprietate fără număr cadastral (ex. 12345-C1), nu poți scoate extras direct online; este necesară întocmirea documentației cadastrale.',
        tip: 'Întreabă la Primărie dacă localitatea Peretu este inclusă în lucrările de Cadastru General gratuit.'
      },
      {
        number: 2,
        title: 'Alegerea modalității de obținere',
        description: 'Online (recomandat, cel mai rapid pe portalul oficial ANCPI epay.ancpi.ro cu plată cu cardul) sau fizic la oficiul de cadastru.',
      },
      {
        number: 3,
        title: 'Verificarea informațiilor din extras',
        description: 'Verifică dacă suprafața din partea I corespunde și dacă în partea a III-a (Sarcini) nu există interdicții de înstrăinare, sechestre sau ipoteci necunoscute.',
      },
      {
        number: 4,
        title: 'Rezolvarea erorilor sau suprapunerilor',
        description: 'În caz de suprapunere de teren sau neconcordanțe de suprafață, este necesară o expertiză tehnică topografică și o cerere de rectificare cadastrală la BCPI.',
      }
    ]
  }
];
