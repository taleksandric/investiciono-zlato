export const faqSource =
  "https://investiciono-zlato.rs/najcesce-postavljana-pitanja-faq";
export const faqCategories = [
  {
    id: "kupovina",
    label: "Kupovina",
  },
  {
    id: "autenticnost",
    label: "Autentičnost",
  },
  {
    id: "placanje",
    label: "Plaćanje i dostava",
  },
  {
    id: "otkup",
    label: "Otkup",
  },
] as const;
export type FaqCategory = (typeof faqCategories)[number]["id"];
export type Faq = {
  id: string;
  category: FaqCategory;
  sourceNumber: number;
  question: string;
  answerHtml: string;
};
/** Reviewed, local original CMS HTML; never insert remote/user HTML here. */
export const faqs: Faq[] = [
  {
    sourceNumber: 28,
    question: "Da li mogu da kupim investiciono zlato online?",
    answerHtml:
      "<p>Da, proces je u potpunosti digitalizovan. Na našoj zvaničnoj e-commerce platformi <strong>investiciono-zlato.rs</strong> možete izvršiti porudžbinu 24/7. Nakon kreiranja porudžbine, na email dobijate profakturu za plaćanje preko računa, a fizičko preuzimanje zlata se obavlja lično, uz maksimalnu bezbednost, u našim prostorijama u Beogradu.</p>",
    id: "faq-28",
    category: "kupovina",
  },
  {
    sourceNumber: 32,
    question: "Da li moram da zakažem dolazak u vaše prostorije?",
    answerHtml:
      "<p>Da. Naš prioritet je apsolutna diskrecija i posvećenost svakom klijentu bez čekanja u redu. Zbog toga je dolazak u naše prostorije neophodno <strong>prethodno zakazati</strong> pozivom na naš kontakt telefon (+381 63 7709 128) ili slanjem upita putem emaila.</p>",
    id: "faq-32",
    category: "kupovina",
  },
  {
    sourceNumber: 13,
    question: "Šta je najisplativije kupovati?",
    answerHtml:
      "<p>Individualne okolnosti utvrđuju odgovor na ovo pitanje. Postoji pravilo da je jedinična cena investicionog zlata manja sa rastom težinske denominacije pločica/poluga (to jest, na primer: 1g investicionog zlata u pločici od 1g je dosta skuplji od 1g investicionog zlata u polugi od 100g). S druge strane, manje težinske denominacije (na primer 5g, 10g i 20g) su relativno likvidnije sa stanovišta naknadnog raspolaganja. Drugim rečima, prilikom kupovine za kupca je jedinična cena po gramu povoljnija u težim apoenima, nepovoljnija u lakšim, ali je pri prodaji efekat kupoprodaje obrnut.</p>",
    id: "faq-13",
    category: "kupovina",
  },
  {
    sourceNumber: 15,
    question:
      "Kako se formira cena? Kolika je razlika između vaših cena i cena u inostranstvu?",
    answerHtml:
      "<p>Veliki broj faktora utiče na formiranje cene, a polazi se od berzanske cene na globalnim tržištima. Na cenu utiče i format kupoprodaje, to jest da li se zlato kupuje sa našeg lagera (spot – odmah dostupno), ili avansno (fiksiranje cene odmah, a zlato dostupno u relativno kratkom vremenskom periodu). Ističemo da su kupoprodajne cene u slučaju avansne kupoprodaje povoljnije u odnosu na spot transakcije: pitajte svoj Zlatni Standard kontakt za detalje o avansnim kupoprodajama.</p>",
    id: "faq-15",
    category: "kupovina",
  },
  {
    sourceNumber: 2,
    question: "Kako se proizvodi investiciono zlato i gde?",
    answerHtml:
      "<p>Investiciono zlato, tačnije investicione zlatne pločice i poluge, proizvode se u strogo kontrolisanim uslovima uz najviše ekološke i tehnološke standarde propisane u procesu proizvodnje. Zlatne pločice i zlatne poluge koje prodaje Zlatni Standard imaju garantovanu finoću od 999,9 „Fine Gold“. Zlatni proizvodi iz naše ponude proizvode se u rafinerijama/livnicama koje se nalaze u EU i Švajcarskoj. Svi proizvodi iz naše ponude su LBMA Good Delivery standarda.</p>",
    id: "faq-2",
    category: "autenticnost",
  },
  {
    sourceNumber: 10,
    question: "Kada su osnovane rafinerije/livnice sa kojim radite?",
    answerHtml:
      "<p>Na vaš zahtev ćemo vam proslediti resurse individualnih proizvođača u smislu njihove statutarne dokumentacije i relevantnih sertifikata koje poseduju. Po pravilu, u pitanju su visoko reputabilna imena koja postoje i uspešno posluju decenijama ili stolećima.</p>",
    id: "faq-10",
    category: "autenticnost",
  },
  {
    sourceNumber: 19,
    question: "Mogu li da kupujem na rate?",
    answerHtml:
      "<p>Zlatni Standard ne nudi mogućnost kupovine investicionog zlata na rate.</p>",
    id: "faq-19",
    category: "placanje",
  },
  {
    sourceNumber: 20,
    question: "Mogu li da plaćam karticom?",
    answerHtml:
      "<p>Uzimajući u obzir da klijentima želimo da ponudimo najbolje kupoprodajne cene investicionog zlata, aktivno radimo na tome da optimizujemo našu troškovnu bazu pa s tim u skladu ne nudimo mogućnost korišćenja platnih/kreditnih kartica prilikom obavljanja kupoprodajnih transakcija.</p>",
    id: "faq-20",
    category: "placanje",
  },
  {
    sourceNumber: 21,
    question: "Da li mogu da vam platim iz inostranstva?",
    answerHtml:
      "<p>Individualne okolnosti lica, pre svega imigracioni status (npr. zaposlenje, boravak i adresa u inostranstvu), koje vrši kupovinu utvrđuju odgovor na ovo pitanje. Pitajte svoj Zlatni Standard kontakt za detalje.</p>",
    id: "faq-21",
    category: "placanje",
  },
  {
    sourceNumber: 30,
    question: "Da li vršite dostavu zlatnih poluga na kućnu adresu?",
    answerHtml:
      "<p>Zbog visokih bezbednosnih rizika i specifične prirode robe (plemeniti metali visoke vrednosti), kurirska dostava na kućnu adresu trenutno nije moguća. Preuzimanje investicionog zlata se obavlja isključivo lično, u našim diskretnim <strong>VIP kabinama u strogom centru Beograda (Balkanska 2)</strong>, gde se u sigurnom okruženju vrši i primopredaja prateće dokumentacije.</p>",
    id: "faq-30",
    category: "placanje",
  },
  {
    sourceNumber: 4,
    question: "Kako funkcioniše otkup?",
    answerHtml:
      '<p>Privredno društvo Zlatni Standard d.o.o. specijalizovano je za uvoz, prodaju i otkup investicionog zlata i srebra. </p> <p> Vršimo <strong>otkup isključivo investicionog zlata I srebra čije proizvode nudimo.</strong> </p> <p> Zlatni Standard će se u svakom trenutku potruditi da ponudi najbolje otkupno rešenje. </p> <p> Zamolićemo Vas da nas kontaktirate putem jedne od opcija opisanih na stranici <a href="https://investiciono-zlato.rs/contact">Kontakt,</a> kako biste najavili Vašu posetu. </p> <p> Prvi korak, kada nas posetite u našem poslovnom prostoru, je provera investicionog zlata koje želite da prodate. Veoma je važno da se pločice ne vade iz originalnog pakovanja koje je ujedno i sertifikat koji predstavlja garanciju porekla i kvaliteta. </p> <p> Nakon provere i dogovora, potpisaćemo <strong>Ugovor o otkupu investicionog zlata.</strong> Svojim potpisom, na Ugovor o otkupu, potvrđujete da je investiciono zlato, koje nam prodajete, Vaša lična imovina i da nije predmet nekog krivičnog dela. Za izradu Ugovora o otkupu, a po Zakonu o predmetima od dragocenih metala, biće nam neophodan Vaš lični dokument (lična karta ili pasoš) za potvrdu identiteta. </p> <p> Isplatu novca, za investiciono zlato koje nam prodajete, vršimo <strong> u dinarima na Vaš tekući račun .</strong></p>',
    id: "faq-4",
    category: "otkup",
  },
  {
    sourceNumber: 23,
    question:
      "Da li kupujete pločice/poluge koje je Zlatni Standard prodao, a donese neko drugo lice koje nema račun izdat prilikom kupovine od strane Zlatni Standarda?",
    answerHtml:
      "<p>Zlatni Standard radi otkup Fine Gold pločica/poluga. Zlatni Standard zadržava pravo da, po sopstvenom nahođenju, proceni, prihvati ili odbije bilo kakvu ponudu Fine Gold pločica/poluga. Pitajte svoj Zlatni Standard kontakt za detalje.</p>",
    id: "faq-23",
    category: "otkup",
  },
  {
    sourceNumber: 16,
    question: "Zašto postoji razlika između kupovne i prodajne cene?",
    answerHtml:
      "<p>Razlika između kupovne i otkupne cene je glavni transakcioni trošak trgovine sa market mejkerom, odnosno licem koje na tržištu u svakom trenutku daje dvostruku kotaciju: i cenu za tržišne učesnike koji žele da prodaju, i cenu za tržišne učesnike koji žele da kupe određenu robu, slično kao što je to na primer slučaj sa prodajnim i kupovnim kursom za strane valute u bankama i menjačnicama.</p>",
    id: "faq-16",
    category: "otkup",
  },
];
