/* ==========================================================================
   MATEMATIKA - 1. GODINA  (Savremena gimnazija, Beograd)
   --------------------------------------------------------------------------
   ODELJENJA: navedi sva odeljenja kojima predaješ ove godine. Iz ovoga se
   prave i tabele sa ocenama i filter kod prezentacija.

   PREZENTACIJE: svaka stavka je { label, href, meta, odeljenja }.
     - "odeljenja" izostavi (ili navedi sva) ako gradivo važi za sve smerove
     - "odeljenja: ['I-1']" ako je specifično samo za taj smer
     - "href" moze biti fajl na sajtu ("../assets/docs/nastava/g1/skupovi.pdf")
       ili spoljni link (Google Drive, Dropbox...)

   OCENE: za svako odeljenje napravi Google Sheet, Share -> "Svako u
     Savremenoj gimnaziji sa linkom -> Pregled", pa nalepi link u "href".

   ZADACI: { label, href, meta } - meta npr. "zadaci", "rešenja", "sken".
   ========================================================================== */
window.NASTAVA_GODINA = {
  godina: "I godina",
  podnaslov: "Savremena gimnazija, Beograd - školska 2025/26.",

  odeljenja: ["OS", "DJ", "IT", "SP"],

  oceneNapomena:
    "Otvara samo školski Google nalog učenika (@savremena-gimnazija.edu.rs). Svako vidi samo svoje odeljenje.",
  ocene: [
    { odeljenje: "I-1", href: "https://docs.google.com/spreadsheets/d/1E5upxItauw06L7PgtYVeW9HUfUQbv82oYxnNhpiHEMk/edit?usp=sharing" },
    { odeljenje: "I-2", href: "https://docs.google.com/spreadsheets/d/1cE6Zd2ZxpB66qavQIxvQ15Ie5ooAbcCNBZDRTJYrtDg/edit?usp=sharing" },
    { odeljenje: "I-4", href: "https://docs.google.com/spreadsheets/d/1X2mbHiXQPsajld230lM2hO1LgMA8UJuQaOV03lqzKhc/edit?usp=sharing" },
    { odeljenje: "I-6", href: "https://docs.google.com/spreadsheets/d/1NOysM0RqW9cW35b7QM5qPQhJ-_SQ95XKw-14ATevcTI/edit?usp=sharing" },
  ],

  prezentacije: [
    { label: "Logika", href: "../assets/docs/nastava/godina-1/1. Логика.pdf", meta: "PDF", odeljenja: ["I-1", "I-2", "I-4", "I-6"]  },
    { label: "Kvantifikatori - dodatak", href: "../assets/docs/nastava/godina-1/1.1. Квантификатори - додатак.pdf", meta: "PDF", odeljenja: ["I-4", "I-6"]  },
    { label: "Skupovi", href: "../assets/docs/nastava/godina-1/2. Скупови.pdf", meta: "PDF" },
    { label: "Funkcije (uvod)", href: "../assets/docs/nastava/godina-1/3. Функције - увод.pdf", meta: "teorija" },
    { label: "Funkcije", href: "../assets/docs/nastava/godina-1/3. Функције [ДЈС].pdf", meta: "PDF", odeljenja: ["I-1", "I-2"]},
    { label: "Funkcije", href: "../assets/docs/nastava/godina-1/3. Функције [ОС].pdf", meta: "PDF", odeljenja: ["I-4", "I-6"] },
    { label: "Skupovi brojeva", href: "../assets/docs/nastava/godina-1/4. Реални бројеви.pdf", meta: "PDF" },
    { label: "Stepen i približna vrednost broja", href: "../assets/docs/nastava/godina-1/5. Степен и приближна вредност.pdf", meta: "PDF" },
    { label: "Proporcionalnost", href: "../assets/docs/nastava/godina-1/6. Пропорционалност.pdf", meta: "PDF" },
    { label: "Račun podele i mešanja", href: "../assets/docs/nastava/godina-1/7. Рачун поделе и мешања.pdf", meta: "PDF" },
    { label: "Procentni račun", href: "../assets/docs/nastava/godina-1/8. Процентни рачун.pdf", meta: "PDF" },
    { label: "Uvod u geometriju", href: "../assets/docs/nastava/godina-1/9. Увод у геометрију.pdf", meta: "PDF" },

    /*
    { label: "Proporcionalnost i primene", href: "#", meta: "PDF", odeljenja: ["I-1", "I-2", "I-4", "I-6"] },
    { label: "Kombinatorika — prošireno", href: "#", meta: "PDF", odeljenja: ["I-1"], icon: "fa-solid fa-lock" },
    { label: "Uvod u geometriju", href: "#", meta: "PDF" },
     */
  ],

  zadaci: [
    { label: "Logika - zadaci iz zbirke", href: "#", meta: "zadaci" },
    { label: "Inicijalni test", href: "../assets/docs/nastava/godina-1/Иницијални тест.pdf", meta: "test"}, 
    { label: "Skupovi - primeri zadataka", href: "../assets/docs/nastava/godina-1/2. Скупови - примери задатака.pdf", meta: "rešenja", icon: "fa-solid fa-square-check" },
    { label: "PRIPREMA ZA KONTROLNI - LOGIKA, SKUPOVI, FUNKCIJE", href: "../assets/docs/nastava/godina-1/контролни 1 - припрема.pdf", meta: "rešenja", icon: "fa-solid fa-square-check" },
    /*
    { label: "Realni brojevi — zadaci", href: "#", meta: "zadaci" },
    { label: "Kontrolni 1 — urađeno na tabli", href: "#", meta: "sken", icon: "fa-solid fa-camera" },
     */
  ],
};
