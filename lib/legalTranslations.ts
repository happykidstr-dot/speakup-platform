import type { SupportedLocale } from "./projectSettings";

export interface LegalHubCopy {
  draftReviewBadge: string;
  cookies: {
    badge: string;
    title: string;
    sub: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2Body: string;
  };
  aiTransparency: {
    badge: string;
    title: string;
    sub: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2Bullets: [string, string, string];
  };
  terms: {
    title: string;
    sub: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2Bullets: [string, string, string];
    s3Title: string;
  };
  licensing: {
    title: string;
    sub: string;
    s1Title: string;
    s1Body: string;
    s2Title: string;
    s2Body: string;
  };
  privacySummary: {
    badge: string;
    title: string;
    sub: string;
    principles: [string, string, string, string];
  };
}

export const LEGAL_TRANSLATIONS: Record<SupportedLocale, LegalHubCopy> = {
  en: {
    draftReviewBadge: "Consortium Legal & DPO Governance Text (v2.0)",
    cookies: {
      badge: "🍪 Zero Advertising or Profiling Cookies",
      title: "Cookie & Local Storage Policy",
      sub: "SpeakUP against Hate operates on a strict Privacy-by-Design and Child-Safety-by-Design architecture (EU Digital Services Act Art. 28 & ePrivacy Directive Art. 5(3)).",
      s1Title: "1. Strictly Necessary Browser Storage Only",
      s1Body: "We never load advertising pixels, cross-site trackers, behavioural analytics cookies, or social-media beacons. Only strictly functional local preferences and authenticated staff session cookies are used:",
      s2Title: "2. Cookieless Aggregate Impact Measurement",
      s2Body: "Platform usage indicators increment daily non-personal counters without storing IP addresses, device fingerprints, or user identifiers.",
    },
    aiTransparency: {
      badge: "🤖 EU AI Act Transparency & Youth Safety Gate",
      title: "Responsible AI Transparency Statement",
      sub: "How SpeakUP against Hate governs educational AI tools (WP4) to protect young learners aged 12–18, prevent harmful content generation, and uphold human oversight.",
      s1Title: "1. Default Kill-Switch & Human Governance",
      s1Body: "All six interactive educational coaches (Tools A–F on /toolkit) are disabled by default behind a server-side Consortium Kill-Switch. Only an authenticated Project Coordinator or Super Admin can activate or suspend individual tools.",
      s2Title: "2. Zero Learner Prompt Storage & PII Blocking",
      s2Bullets: [
        "No prompt retention: Free-text educational scenarios submitted to /api/ai/assist are processed in memory only and never saved to any database or training set.",
        "Automatic PII & Abuse Rejection: Server-side guardrails block email addresses, phone numbers, @handles, prompt-injection commands, and slurs-generation requests.",
        "Limitations: Automated educational feedback can make mistakes, cannot judge full legal context, and never replaces teachers, legal counsel, or safeguarding services.",
      ],
    },
    terms: {
      title: "Terms of Educational Use & Disclaimer",
      sub: "Conditions governing use of the SpeakUP against Hate European digital learning hub (Grant Agreement 101292799).",
      s1Title: "1. Educational Purpose & Non-Legal-Advice Notice",
      s1Body: "All learning modules, policy summaries, EU rights explainers, and interactive scenarios are provided strictly for civic and human-rights education. Nothing on this website constitutes formal legal advice, law-enforcement reporting, or 24/7 crisis support.",
      s2Title: "2. Safe & Respectful Participation Rules",
      s2Bullets: [
        "Users must never submit personal data of minors, unlawful hate speech, harassment, or malicious payloads.",
        "Automated abuse, denial-of-service probing, or attempts to bypass rate limits and safety filters are prohibited.",
        "External institutional websites (EUR-Lex, Council of Europe, FRA, national equality bodies) operate under their own terms.",
      ],
      s3Title: "3. European Union Liability Disclaimer",
    },
    licensing: {
      title: "Open Educational Licensing & Intellectual Property",
      sub: "Ensuring 5+ year post-project open access for European schools, youth organisations, and educators under CERV sustainability principles.",
      s1Title: "1. SpeakUP Educational Outputs (CC BY-NC-SA 4.0)",
      s1Body: "Original educational materials produced by the SpeakUP against Hate consortium are shared under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) with attribution to the consortium and European Union co-funding.",
      s2Title: "2. Third-Party Institutional Materials & Trademarks",
      s2Body: "External reference manuals (Council of Europe, FRA, EUR-Lex), partner institutional emblems, and the European Union flag remain governed by their respective copyright and emblem rules.",
    },
    privacySummary: {
      badge: "🔒 GDPR & Child-Privacy-by-Design (Ages 12–18+)",
      title: "Privacy Policy & Data Minimisation Notice",
      sub: "Aligned with Regulation (EU) 2016/679 (GDPR Articles 5, 8, 12–22 & 25) for young learners, educators, and consortium stakeholders.",
      principles: [
        "Zero student accounts: Self-paced learning modules and quizzes run without registration; progress stays in your browser's localStorage.",
        "Zero minor PII in Anti-Hate Pact: Selecting Under 18 strips personal names on both client and server.",
        "Zero tracking cookies: No advertising or profiling trackers are used anywhere on the platform.",
        "Data Subject Rights (GDPR Arts. 15–22): Access, rectification, erasure, restriction, and withdrawal of newsletter consent are supported at any time.",
      ],
    },
  },
  pl: {
    draftReviewBadge: "Dokument nadzoru prawnego i RODO konsorcjum (v2.0)",
    cookies: {
      badge: "🍪 Brak plików cookie reklamowych i profilujących",
      title: "Polityka plików cookie i pamięci lokalnej",
      sub: "Platforma SpeakUP against Hate działa w oparciu o zasadę Privacy-by-Design oraz ochronę małoletnich (art. 28 aktu o usługach cyfrowych DSA i art. 5 ust. 3 dyrektywy ePrivacy).",
      s1Title: "1. Wyłącznie niezbędna pamięć przeglądarki",
      s1Body: "Nie ładujemy pikseli reklamowych, skryptów śledzących między witrynami ani ciasteczek behawioralnych. Wykorzystywane są wyłącznie lokalne ustawienia dostępności/języka oraz szyfrowana sesja administratora:",
      s2Title: "2. Bezciasteczkowy pomiar zagregowanego wpływu",
      s2Body: "Wskaźniki wykorzystania platformy zliczają dzienne wartości zagregowane bez zapisywania adresów IP, odcisków urządzeń ani identyfikatorów użytkowników.",
    },
    aiTransparency: {
      badge: "🤖 Przejrzystość AI (EU AI Act) i ochrona młodzieży",
      title: "Oświadczenie o przejrzystości odpowiedzialnej AI",
      sub: "Zasady nadzoru nad edukacyjnymi narzędziami AI (WP4) chroniące osoby w wieku 12–18 lat przed szkodliwymi treściami i naruszeniem prywatności.",
      s1Title: "1. Domyślny wyłącznik bezpieczeństwa (Kill-Switch) i nadzór człowieka",
      s1Body: "Wszystkie sześć narzędzi edukacyjnych AI (Narzędzia A–F na stronie /toolkit) jest domyślnie wyłączonych za serwerowym wyłącznikiem bezpieczeństwa. Aktywacji może dokonać wyłącznie Koordynator Projektu.",
      s2Title: "2. Brak zapisywania zapytań uczniów i blokada danych osobowych (PII)",
      s2Bullets: [
        "Zero retencji tekstów: Scenariusze wpisywane do /api/ai/assist są przetwarzane wyłącznie w pamięci operacyjnej i nigdy nie są zapisywane w bazie danych.",
        "Automatyczna blokada PII i nadużyć: Filtry serwerowe odrzucają adresy e-mail, numery telefonów, identyfikatory @handle oraz próby prompt-injection.",
        "Ograniczenia: Wskazówki edukacyjne AI mogą zawierać błędy i nigdy nie zastępują nauczyciela, porady prawnej ani służb pomocowych.",
      ],
    },
    terms: {
      title: "Warunki korzystania edukacyjnego i wyłączenie odpowiedzialności",
      sub: "Zasady korzystania z europejskiego centrum edukacyjnego SpeakUP against Hate (Umowa dotacji nr 101292799).",
      s1Title: "1. Cel edukacyjny i brak charakteru porady prawnej",
      s1Body: "Wszystkie moduły edukacyjne, analizy polityk i scenariusze służą wyłącznie edukacji obywatelskiej i praw człowieka. Żadna treść w serwisie nie stanowi formalnej porady prawnej ani całodobowej interwencji kryzysowej.",
      s2Title: "2. Zasady bezpiecznego i pełnego szacunku uczestnictwa",
      s2Bullets: [
        "Zabrania się przesyłania danych osobowych osób małoletnich, mowy nienawiści, nękania oraz złośliwych plików.",
        "Automatyczne skanowanie nadużyć i próby obchodzenia limitów zapytań lub filtrów bezpieczeństwa są zabronione.",
        "Zewnętrzne serwisy instytucjonalne (EUR-Lex, Rada Europy, FRA, rzecznicy praw) działają zgodnie z własnymi regulaminami.",
      ],
      s3Title: "3. Klauzula wyłączenia odpowiedzialności Unii Europejskiej",
    },
    licensing: {
      title: "Otwarte licencjonowanie edukacyjne i własność intelektualna",
      sub: "Zapewnienie co najmniej 5-letniego otwartego dostępu po zakończeniu projektu dla szkół, organizacji młodzieżowych i edukatorów w Europie.",
      s1Title: "1. Rezultaty edukacyjne SpeakUP (CC BY-NC-SA 4.0)",
      s1Body: "Autorskie materiały edukacyjne wypracowane przez konsorcjum SpeakUP against Hate są udostępniane na licencji Creative Commons Uznanie autorstwa – Użycie niekomercyjne – Na tych samych warunkach 4.0 (CC BY-NC-SA 4.0).",
      s2Title: "2. Materiały podmiotów trzecich i znaki urzędowe",
      s2Body: "Zewnętrzne podręczniki (Rada Europy, FRA, EUR-Lex), logotypy partnerów oraz emblemat Unii Europejskiej podlegają odrębnym przepisom o prawie autorskim.",
    },
    privacySummary: {
      badge: "🔒 RODO i ochrona prywatności młodzieży (12–18+)",
      title: "Polityka prywatności i minimalizacji danych",
      sub: "Zgodna z Rozporządzeniem (UE) 2016/679 (RODO art. 5, 8, 12–22 i 25) dla uczniów, nauczycieli i partnerów.",
      principles: [
        "Brak kont uczniowskich: Moduły Akademii działają bez rejestracji; postępy zapisywane są wyłącznie lokalnie w przeglądarce.",
        "Zero danych osobowych małoletnich w Pakcie: Wybór opcji poniżej 18 lat usuwa pole imienia po stronie klienta i serwera.",
        "Zero ciasteczek śledzących: Platforma nie stosuje profilowania ani skryptów reklamowych.",
        "Prawa osób, których dane dotyczą (art. 15–22 RODO): Prawo dostępu, sprostowania, usunięcia i wycofania zgody na newsletter w dowolnym momencie.",
      ],
    },
  },
  ro: {
    draftReviewBadge: "Text de guvernanță juridică și GDPR al consorțiului (v2.0)",
    cookies: {
      badge: "🍪 Fără cookie-uri publicitare sau de profilare",
      title: "Politica privind modulele cookie și stocarea locală",
      sub: "SpeakUP against Hate funcționează pe baza principiilor Privacy-by-Design și siguranței minorilor (art. 28 din Regulamentul DSA și art. 5 alin. (3) din Directiva ePrivacy).",
      s1Title: "1. Exclusiv stocare tehnică strict necesară",
      s1Body: "Nu încărcăm pixeli publicitari, trackere cross-site sau cookie-uri comportamentale. Sunt utilizate doar preferințele locale de limbă/accesibilitate și sesiunea criptată pentru administratori:",
      s2Title: "2. Măsurarea agregată a impactului fără cookie-uri",
      s2Body: "Indicatorii de utilizare înregistrează contoare zilnice non-personale fără a stoca adrese IP, amprente de dispozitiv sau identificatori individuali.",
    },
    aiTransparency: {
      badge: "🤖 Transparență AI (EU AI Act) și siguranța tinerilor",
      title: "Declarație de transparență privind IA responsabilă",
      sub: "Modul în care SpeakUP against Hate guvernează instrumentele educaționale AI (WP4) pentru protejarea tinerilor cu vârste între 12 și 18 ani.",
      s1Title: "1. Comutator de siguranță implicit (Kill-Switch) și supraveghere umană",
      s1Body: "Toate cele șase instrumente educaționale AI (Instrumentele A–F din /toolkit) sunt dezactivate implicit printr-un Kill-Switch pe server. Doar Coordonatorul de Proiect le poate activa.",
      s2Title: "2. Zero stocare a textelor introduse și blocarea datelor personale (PII)",
      s2Bullets: [
        "Fără retenția prompturilor: Scenariile trimise către /api/ai/assist sunt procesate doar în memorie și nu sunt salvate niciodată.",
        "Blocare automată PII și abuz: Filtrele serverului resping adresele de e-mail, numerele de telefon, conturile @handle și încercările de prompt-injection.",
        "Limitări: Răspunsurile automatizate pot conține erori și nu înlocuiesc profesorii, consilierea juridică sau serviciile de protecție.",
      ],
    },
    terms: {
      title: "Termeni de utilizare educațională și declinarea răspunderii",
      sub: "Condițiile aplicabile platformei educaționale europene SpeakUP against Hate (Acord de finanțare nr. 101292799).",
      s1Title: "1. Scop educațional — Nu reprezintă consultanță juridică",
      s1Body: "Toate modulele de învățare, sintezele legislative și scenariile au caracter exclusiv educațional civic. Nimic de pe acest site nu constituie consultanță juridică sau serviciu de urgență 24/7.",
      s2Title: "2. Reguli de participare sigură și respectuoasă",
      s2Bullets: [
        "Este interzisă trimiterea datelor cu caracter personal ale minorilor, a discursului instigator la ură sau a fișierelor malițioase.",
        "Abuzul automatizat și încercările de ocolire a filtrelor de siguranță sunt interzise.",
        "Site-urile instituționale externe (EUR-Lex, Consiliul Europei, FRA, CNCD) funcționează conform propriilor termeni.",
      ],
      s3Title: "3. Declinarea răspunderii Uniunii Europene",
    },
    licensing: {
      title: "Licențiere educațională deschisă și proprietate intelectuală",
      sub: "Asigurarea accesului deschis timp de cel puțin 5 ani după încheierea proiectului pentru școli, ONG-uri de tineret și educatori.",
      s1Title: "1. Rezultate educaționale SpeakUP (CC BY-NC-SA 4.0)",
      s1Body: "Materialele educaționale originale realizate de consorțiul SpeakUP against Hate sunt distribuite sub licența Creative Commons Atribuire - Necomercial - Distribuire în condiții identice 4.0 (CC BY-NC-SA 4.0).",
      s2Title: "2. Materiale ale terților și embleme oficiale",
      s2Body: "Manualele externe (Consiliul Europei, FRA, EUR-Lex), siglele partenerilor și emblema Uniunii Europene rămân protejate de regulile proprii de drept de autor.",
    },
    privacySummary: {
      badge: "🔒 GDPR și confidențialitate pentru tineri (12–18+)",
      title: "Politica de confidențialitate și minimizarea datelor",
      sub: "Aliniată la Regulamentul (UE) 2016/679 (GDPR art. 5, 8, 12–22 și 25) pentru tineri, profesori și parteneri.",
      principles: [
        "Fără conturi pentru elevi: Modulele Academiei rulează fără înregistrare; progresul rămâne exclusiv în browserul propriu.",
        "Zero date personale pentru minori în Pact: Opțiunea Sub 18 ani elimină câmpul numelui atât în interfață, cât și pe server.",
        "Zero cookie-uri de urmărire: Nu folosim trackere publicitare sau de profilare.",
        "Drepturile persoanelor vizate (GDPR art. 15–22): Acces, rectificare, ștergere și dezabonare cu un singur clic în orice moment.",
      ],
    },
  },
  cs: {
    draftReviewBadge: "Právní a GDPR dokumentace konsorcia (v2.0)",
    cookies: {
      badge: "🍪 Žádné reklamní ani profilovací soubory cookie",
      title: "Zásady používání souborů cookie a místního úložiště",
      sub: "Platforma SpeakUP against Hate uplatňuje zásady Privacy-by-Design a ochrany nezletilých (čl. 28 aktu o digitálních službách DSA a čl. 5 odst. 3 směrnice ePrivacy).",
      s1Title: "1. Pouze nezbytné technické úložiště prohlížeče",
      s1Body: "Nenačítáme žádné reklamní pixely, sledovací skripty třetích stran ani behaviorální cookies. Používají se pouze místní předvolby jazyka/přístupnosti a šifrovaná relace správce:",
      s2Title: "2. Agregované měření dopadu bez cookies",
      s2Body: "Ukazatele využití platformy ukládají pouze denní neosobní součty bez IP adres, otisků zařízení či identifikátorů uživatelů.",
    },
    aiTransparency: {
      badge: "🤖 Transparentnost AI (EU AI Act) a bezpečnost mládeže",
      title: "Prohlášení o transparentnosti odpovědné AI",
      sub: "Jak SpeakUP against Hate řídí vzdělávací nástroje AI (WP4) na ochranu mladých lidí ve věku 12–18 let.",
      s1Title: "1. Výchozí bezpečnostní vypínač (Kill-Switch) a lidský dohled",
      s1Body: "Všech šest vzdělávacích nástrojů AI (Nástroje A–F na stránce /toolkit) je ve výchozím stavu vypnuto za serverovým bezpečnostním vypínačem. Aktivovat je může pouze koordinátor projektu.",
      s2Title: "2. Nulové ukládání dotazů a blokování osobních údajů (PII)",
      s2Bullets: [
        "Žádné ukládání textů: Scénáře odeslané na /api/ai/assist jsou zpracovány pouze v paměti a nikdy se neukládají do databáze.",
        "Automatická blokace PII a zneužití: Serverové filtry odmítají e-maily, telefonní čísla, účty @handle i pokusy o prompt-injection.",
        "Omezení: Automatizovaná zpětná vazba se může mýlit a nikdy nenahrazuje pedagogy, právní poradenství ani krizové linky.",
      ],
    },
    terms: {
      title: "Podmínky vzdělávacího užití a vyloučení odpovědnosti",
      sub: "Podmínky používání evropského digitálního vzdělávacího centra SpeakUP against Hate (Grantová dohoda č. 101292799).",
      s1Title: "1. Vzdělávací účel — Nejedná se o právní poradenství",
      s1Body: "Všechny výukové moduly, přehledy politik a scénáře slouží výhradně k občanskému a lidskoprávnímu vzdělávání. Žádný obsah nepředstavuje právní poradenství ani nepřetržitou krizovou službu.",
      s2Title: "2. Pravidla bezpečné a respektující účasti",
      s2Bullets: [
        "Je zakázáno odesílat osobní údaje nezletilých, nenávistné projevy, obtěžování nebo škodlivé soubory.",
        "Automatizované zneužívání a pokusy obcházet limity či bezpečnostní filtry jsou zakázány.",
        "Externí institucionální weby (EUR-Lex, Rada Evropy, FRA, veřejný ochránce práv) se řídí vlastními podmínkami.",
      ],
      s3Title: "3. Vyloučení odpovědnosti Evropské unie",
    },
    licensing: {
      title: "Otevřené vzdělávací licence a duševní vlastnictví",
      sub: "Zajištění minimálně pětiletého otevřeného přístupu po skončení projektu pro evropské školy, mládežnické organizace a pedagogy.",
      s1Title: "1. Vzdělávací výstupy SpeakUP (CC BY-NC-SA 4.0)",
      s1Body: "Původní vzdělávací materiály vytvořené konsorciem SpeakUP against Hate jsou šířeny pod licencí Creative Commons Uveďte původ – Neužívejte komerčně – Zachovejte licenci 4.0 (CC BY-NC-SA 4.0).",
      s2Title: "2. Materiály třetích stran a oficiální znaky",
      s2Body: "Externí příručky (Rada Evropy, FRA, EUR-Lex), loga partnerů a znak Evropské unie podléhají příslušným pravidlům autorského práva.",
    },
    privacySummary: {
      badge: "🔒 GDPR a ochrana soukromí mládeže (12–18+)",
      title: "Zásady ochrany soukromí a minimalizace údajů",
      sub: "V souladu s nařízením (EU) 2016/679 (GDPR čl. 5, 8, 12–22 a 25) pro studující, vyučující a partnery.",
      principles: [
        "Žádné studentské účty: Moduly Akademie fungují bez registrace; postup zůstává pouze v úložišti vašeho prohlížeče.",
        "Nulové osobní údaje nezletilých v Paktu: Volba Pod 18 let odstraní pole jména na straně klienta i serveru.",
        "Žádné sledovací cookies: Nepoužíváme reklamní ani profilovací nástroje.",
        "Práva subjektů údajů (čl. 15–22 GDPR): Přístup, oprava, výmaz a odhlášení z odběru zpravodaje jedním kliknutím.",
      ],
    },
  },
  et: {
    draftReviewBadge: "Konsortsiumi õigus- ja GDPR-haldustekst (v2.0)",
    cookies: {
      badge: "🍪 Reklaami- ja profiiliküpsised puuduvad",
      title: "Küpsiste ja kohaliku salvestusruumi poliitika",
      sub: "SpeakUP against Hate lähtub lõimitud privaatsuse ja alaealiste kaitse põhimõtetest (EL-i digiteenuste määruse DSA art 28 ja e-privaatsuse direktiivi art 5 lg 3).",
      s1Title: "1. Ainult hädavajalik brauseri salvestusruum",
      s1Body: "Me ei laadi reklaamipiksleid, saitidevahelisi jälgijaid ega käitumuslikke küpsiseid. Kasutatakse üksnes keele- ja ligipääsetavuse eelistusi ning haldusliidese krüpteeritud seansiküpsist:",
      s2Title: "2. Küpsistevaba koondmõju mõõtmine",
      s2Body: "Platvormi kasutusnäitajad salvestavad igapäevaseid isikustamata koondarve ilma IP-aadresse, seadme sõrmejälgi või kasutajatunnuseid talletamata.",
    },
    aiTransparency: {
      badge: "🤖 Tehisintellekti läbipaistvus (EL AI määrus) ja noorte turvalisus",
      title: "Vastutustundliku tehisintellekti läbipaistvusavaldus",
      sub: "Kuidas SpeakUP against Hate juhib hariduslikke AI-tööriistu (WP4), et kaitsta 12–18-aastaseid õppijaid ja tagada inimjärelevalve.",
      s1Title: "1. Vaikimisi turvalüliti (Kill-Switch) ja inimjärelevalve",
      s1Body: "Kõik kuus hariduslikku AI-tööriista (Tööriistad A–F lehel /toolkit) on vaikimisi serveripoolse turvalülitiga välja lülitatud. Neid saab aktiveerida üksnes projektikoordinaator.",
      s2Title: "2. Õppija sisendite mittesalvestamine ja isikuandmete (PII) blokeerimine",
      s2Bullets: [
        "Sisendeid ei säilitata: /api/ai/assist päringuid töödeldakse ainult mälus ega salvestata kunagi andmebaasi.",
        "Automaatne PII ja väärkasutuse tõkestus: Serverifiltrid blokeerivad e-posti aadressid, telefoninumbrid, @kasutajanimed ja prompt-injection katsed.",
        "Piirangud: Automatiseeritud tagasiside võib eksida ega asenda õpetajat, õigusnõustamist ega lasteabiteenuseid.",
      ],
    },
    terms: {
      title: "Haridusliku kasutamise tingimused ja vastutuse välistamine",
      sub: "Euroopa digitaalse õppekeskkonna SpeakUP against Hate kasutustingimused (Toetusleping nr 101292799).",
      s1Title: "1. Hariduslik eesmärk — Ei ole õigusabi",
      s1Body: "Kõik õppemoodulid, poliitikaülevaated ja stsenaariumid on loodud üksnes kodaniku- ja inimõigushariduse eesmärgil. Ükski lehe osa ei kujuta endast juriidilist nõustamist ega ööpäevaringset kriisiabi.",
      s2Title: "2. Turvalise ja lugupidava osalemise reeglid",
      s2Bullets: [
        "Alaealiste isikuandmete, vaenukõne, ahistamise või pahatahtlike failide edastamine on keelatud.",
        "Automatiseeritud ründed ja turvafiltrite või päringupiirangute eiramine on keelatud.",
        "Välised ametlikud veebilehed (EUR-Lex, Euroopa Nõukogu, FRA, võrdõigusvolinik) toimivad oma tingimuste alusel.",
      ],
      s3Title: "3. Euroopa Liidu vastutuse välistamise klausel",
    },
    licensing: {
      title: "Avatud hariduslitsents ja intellektuaalomand",
      sub: "Vähemalt 5-aastase projektijärgse avatud juurdepääsu tagamine Euroopa koolidele, noorteühingutele ja haridustöötajatele.",
      s1Title: "1. SpeakUP-i hariduslikud väljundid (CC BY-NC-SA 4.0)",
      s1Body: "SpeakUP against Hate konsortsiumi loodud originaalsed õppematerjalid on kättesaadavad Creative Commons Autorile viitamine – Mitteäriline eesmärk – Jagamine samadel tingimustel 4.0 (CC BY-NC-SA 4.0) litsentsi alusel.",
      s2Title: "2. Kolmandate osapoolte materjalid ja sümboolika",
      s2Body: "Välised käsiraamatud (Euroopa Nõukogu, FRA, EUR-Lex), partnerite logod ja Euroopa Liidu embleem kuuluvad vastavate autoriõiguse reeglite alla.",
    },
    privacySummary: {
      badge: "🔒 GDPR ja noorte privaatsuskaitse (12–18+)",
      title: "Privaatsuspoliitika ja andmete minimeerimise teatis",
      sub: "Kooskõlas määrusega (EL) 2016/679 (GDPR art 5, 8, 12–22 ja 25) noortele õppijatele, õpetajatele ja partneritele.",
      principles: [
        "Õpilaskontosid ei ole: Akadeemia moodulid töötavad ilma registreerimiseta; edenemine salvestub vaid teie brauseris.",
        "Alaealiste isikuandmeid Paktis ei koguta: Valik Alla 18 eemaldab nimevälja nii kasutajaliideses kui ka serveris.",
        "Jälgimisküpsiseid ei kasutata: Platvormil puuduvad reklaami- ja profiilianalüütika jälgijad.",
        "Andmesubjekti õigused (GDPR art 15–22): Juurdepääsu-, parandamis-, kustutamis- ja uudiskirjast ühe klõpsuga loobumise õigus.",
      ],
    },
  },
};
