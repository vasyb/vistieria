// =====================================================================
// SETĂRILE SITE-ULUI — doar acest fișier se modifică la o versiune nouă.
// =====================================================================
window.VISTIERIA = {
  // Contul și depozitul de pe GitHub unde sunt urcate programele (secțiunea „Releases”).
  // Exemplu: github.com/popescu/vistieria  →  utilizator: 'popescu', depozit: 'vistieria'
  utilizator: 'vasyb',
  depozit: 'vistieria',

  // Numele fișierelor urcate la fiecare versiune (păstrați aceleași nume de fiecare dată,
  // ca butoanele să descarce mereu ultima versiune).
  fisiere: {
    windows: 'Vistieria_Setup.exe',
    android: 'Vistieria.apk',
    androidVechi: 'Vistieria_telefoane_vechi.apk',
    casier: 'Vistieria_Casier.apk',
    casierVechi: 'Vistieria_Casier_telefoane_vechi.apk',
  },

  // Versiunea curentă (se afișează pe site).
  versiune: '3.4.1',
  dataVersiune: '29.12.2026',

  // Contact pentru licențe și ajutor (lăsați gol ce nu vreți să apară).
  contact: {
    nume: '',
    telefon: '',
    email: '',
  },

  // Ce s-a schimbat (cele mai noi primele).
  noutati: [
    {
      versiune: '3.4.1',
      data: '29.12.2026',
      lista: [
        'Vistieria Casier: programul separat pentru casierul care încasează contribuțiile pe teren.',
        'Chitanța pentru imprimanta termică se reglează cu previzualizare: mesaje, ștampilă și semnături mutate cu degetul.',
        'Registrul pangarului, tipăribil, cu cantități și valori.',
        'Fișa partenerului: balanța dintre facturi și plățile făcute pe ele.',
        'State de plată cu dispoziție de plată prin casierie.',
        'Facturile din SPV descărcate pe două dispozitive se unesc automat.',
      ],
    },
  ],
};
