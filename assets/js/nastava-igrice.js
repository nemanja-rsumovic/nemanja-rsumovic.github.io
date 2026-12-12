/* ==========================================================================
   NASTAVA - IGRICE (nastava/igrice.html + kartica na nastava/index.html)

   Da dodas novu igricu:
     1. ubaci igricu u svoj folder na sajtu, npr.  /nova-igrica/index.html
     2. stavi sliku za pregled u  assets/img/igrice/nova-igrica.jpg
        (najbolje 960x540, snimak ekrana igrice)
     3. ovde dodaj jedan objekat u niz.

   Polja:
     naziv     - ime igrice
     ikona     - Font Awesome klasa (fontawesome.com/icons)
     slika     - preview, putanja relativna od nastava/
     href      - link ka igrici, relativno od nastava/
     opis      - 1-2 recenice o cemu je igrica
     teme      - teme iz gradiva (prikazuju se kao oznake)
     godina    - za koju godinu je igrica ("I godina", "III godina", "sve godine")
     trajanje  - okvirno vreme igranja
     oznake    - kratke dodatne oznake (broj nivoa, rezimi...)
     novo      - true da se prikaze oznaka "novo"
   ========================================================================== */
window.NASTAVA_IGRICE = [
  {
    naziv: "Vektori",
    ikona: "fa-solid fa-arrow-trend-up",
    slika: "../assets/img/igrice/vektori.jpg",
    href: "../vektori/index.html?pismo=lat",
    opis: "Animacije koje korak po korak objašnjavaju vektore, i igra sa 8 režima: mešani režim, crtanje vektora, koordinate i intenzitet, jednaki i suprotni vektori, sabiranje, oduzimanje, množenje brojem i svemirska misija.",
    teme: ["Vektori"],
    godina: "I godina",
    trajanje: "10-15 min",
    oznake: ["animacije", "8 režima", "rekordi"],
    novo: true,
  },
  {
    naziv: "Ulica zagonetki",
    ikona: "fa-solid fa-house-chimney",
    slika: "../assets/img/igrice/ulica-zagonetki.jpg",
    href: "../ulica-zagonetki/index.html?pismo=lat",
    opis: "Mini Ajnštajnove zagonetke: čitaj tragove, popunjavaj tabelu i otkrij ko živi u kojoj kući. Vežba logičkog zaključivanja.",
    teme: ["Logika"],
    godina: "sve godine",
    trajanje: "5-20 min",
    oznake: ["3 nivoa", "15 zagonetki"],
  },
];
