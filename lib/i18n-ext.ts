import type { SupportedLocale } from "./projectSettings";

/**
 * Extended 5-Language UI & Compliance Dictionary (MP-02 & MP-03)
 * Covers:
 * - 8-Pillar Navigation & Dropdowns
 * - Breadcrumbs & Global Search
 * - Audience Pathways (Learn, Teach, Explore, Act)
 * - Module Player UI & Honest Preparation Statuses
 * - Resource Library, Media Centre, Policy & EU Rights, Legal/Safeguarding/Accessibility pages
 */
export interface ExtendedTranslations {
  nav8: {
    home: string;
    about: string;
    academy: string;
    educators: string;
    aiTools: string;
    community: string;
    resources: string;
    media: string;
    searchPlaceholder: string;
    searchBtn: string;
    accessibilityBtn: string;
    aboutSub: { overview: string; consortium: string; objectives: string; workPackages: string; timeline: string };
    academySub: { modules: string; activities: string; quizzes: string; progress: string; certificates: string };
    educatorsSub: { teaching: string; lessonPlans: string; workshop: string; training: string; schoolNetwork: string };
    aiSub: { awareness: string; counterNarrative: string; safeCoach: string; simulator: string };
    communitySub: { pact: string; ambassadors: string; actions: string; getInvolved: string };
    resourcesSub: { library: string; research: string; policy: string; euRights: string; helpCentre: string };
    mediaSub: { news: string; newsletters: string; podcasts: string; events: string; pressKit: string };
  };
  common: {
    home: string;
    statusPublished: string;
    statusInPrep: string;
    statusUnderReview: string;
    statusScheduled: string;
    statusDraftLegal: string;
    verifiedSource: string;
    viewSource: string;
    methodology: string;
    scope: string;
    noResults: string;
    close: string;
    backToAllModules: string;
    emergencyBanner: string;
  };
  pathways: {
    badge: string;
    title: string;
    sub: string;
    items: { role: string; verb: string; desc: string; cta: string; href: string }[];
  };
  modulePlayer: {
    allModules: string;
    moduleWord: string;
    sectionOf: string;
    previous: string;
    nextSection: string;
    takeQuiz: string;
    quizLabel: string;
    questionsWord: string;
    submitAnswers: string;
    retryQuiz: string;
    nextModule: string;
    correctOf: string;
    perfectMsg: string;
    goodMsg: string;
    keepLearningMsg: string;
    inPrepBadge: string;
    inPrepTitle: string;
    inPrepDesc: string;
    inPrepZeroProgress: string;
    englishSourceNotice: string;
  };
  mediaCentre: {
    badge: string;
    title: string;
    sub: string;
    filterLabel: string;
    tabs: { all: string; news: string; newsletters: string; podcasts: string; events: string; press: string };
    honestNotice: string;
    newsletterTitle: string;
    newsletterSub: string;
    newsletterPlaceholder: string;
    newsletterConsent: string;
    newsletterBtn: string;
    newsletterPendingNote: string;
  };
  resourcesHub: {
    badge: string;
    title: string;
    sub: string;
    searchPlaceholder: string;
    allTypes: string;
    allSources: string;
    projectOutput: string;
    officialEuRef: string;
    inPrepBtn: string;
    openExternalBtn: string;
  };
  policyHub: {
    badge: string;
    title: string;
    sub: string;
    scheduledTitle: string;
    scheduledDesc: string;
    euRightsTitle: string;
    euRightsSub: string;
    eduDisclaimer: string;
  };
}

export const EXT_TRANSLATIONS: Record<SupportedLocale, ExtendedTranslations> = {
  en: {
    nav8: {
      home: "Home",
      about: "About",
      academy: "Academy",
      educators: "Educators",
      aiTools: "AI & Tools",
      community: "Community",
      resources: "Resources",
      media: "Media Centre",
      searchPlaceholder: "Search modules, EU rights, educator guides...",
      searchBtn: "Search",
      accessibilityBtn: "Accessibility",
      aboutSub: { overview: "Project Overview", consortium: "Consortium Partners", objectives: "Problem & Objectives", workPackages: "Work Packages (WP1–WP6)", timeline: "24-Month Timeline" },
      academySub: { modules: "Learning Modules (01–06)", activities: "Interactive Scenarios", quizzes: "Knowledge Checks", progress: "Learning Path", certificates: "Certificates Info" },
      educatorsSub: { teaching: "Teaching Overview", lessonPlans: "Lesson Plans", workshop: "Workshop Toolkit", training: "Self-Study & CPD", schoolNetwork: "Educator Community" },
      aiSub: { awareness: "Hate Speech Awareness Demo", counterNarrative: "Counter-Narrative Lab (Planned)", safeCoach: "Safe Response Coach (Planned)", simulator: "Scenario Simulator (Planned)" },
      communitySub: { pact: "Anti-Hate Pact", ambassadors: "Youth Participation", actions: "Community Actions", getInvolved: "Get Involved" },
      resourcesSub: { library: "Resource Library", research: "Research & Evidence", policy: "Policy Briefs", euRights: "EU Rights & DSA", helpCentre: "Safeguarding & Help" },
      mediaSub: { news: "Project News", newsletters: "Newsletter Centre", podcasts: "Podcast Series", events: "Events & Workshops", pressKit: "EU Visibility & Press" },
    },
    common: {
      home: "Home",
      statusPublished: "Published",
      statusInPrep: "In Preparation",
      statusUnderReview: "Under Consortium Review",
      statusScheduled: "Scheduled Deliverable",
      statusDraftLegal: "Draft Framework — Pending Consortium DPO & Legal Approval",
      verifiedSource: "Verified Official Source",
      viewSource: "Official Reference ↗",
      methodology: "Methodology",
      scope: "Scope",
      noResults: "No matching items found. Try another keyword or filter.",
      close: "Close",
      backToAllModules: "Back to Academy",
      emergencyBanner: "Emergency notice: SpeakUP is an educational platform, not a monitored 24/7 crisis line. In immediate danger call 112 (EU Emergency) or 116 111 (Child Helpline).",
    },
    pathways: {
      badge: "Choose Your Pathway",
      title: "Four Ways to Use SpeakUP",
      sub: "Tailored pathways for young people, educators, digital explorers, and community organisers across Europe.",
      items: [
        { role: "For Young People", verb: "Learn", desc: "Explore self-paced modules on recognising coded hate, protecting your digital rights, and responding safely.", cta: "Enter Academy →", href: "/learn" },
        { role: "For Teachers & Youth Workers", verb: "Teach", desc: "Access structured classroom curricula, facilitation frameworks, and safeguarding-ready educational guidance.", cta: "Educators Hub →", href: "/educators" },
        { role: "Interactive Demo", verb: "Explore", desc: "Practice distinguishing explicit hate, dog whistles, and protected political expression in our GDPR-safe demo.", cta: "Open AI Demo →", href: "/toolkit" },
        { role: "Civic Participation", verb: "Act", desc: "Review the 8 commitments of the European Anti-Hate Pact and connect with partner initiatives.", cta: "Community Hub →", href: "/community" },
      ],
    },
    modulePlayer: {
      allModules: "Academy Modules",
      moduleWord: "Module",
      sectionOf: "Section",
      previous: "← Previous",
      nextSection: "Next Section →",
      takeQuiz: "Take Knowledge Check ✅",
      quizLabel: "Knowledge Check",
      questionsWord: "questions",
      submitAnswers: "Check Answers",
      retryQuiz: "Retry Quiz",
      nextModule: "Next Module →",
      correctOf: "Correct",
      perfectMsg: "Excellent work! You answered all knowledge-check questions accurately.",
      goodMsg: "Good progress! Review any missed concepts in the lesson sections if needed.",
      keepLearningMsg: "Take your time reviewing the lesson sections and try the check again whenever ready.",
      inPrepBadge: "0% · Curriculum In Preparation (WP3)",
      inPrepTitle: "This Learning Module Is Currently in Consortium Preparation",
      inPrepDesc: "In accordance with SpeakUP quality and safeguarding standards, modules are published only after pedagogical review and multilingual verification across our consortium. No completion percentage is assigned before release.",
      inPrepZeroProgress: "0% — Not Yet Released",
      englishSourceNotice: "Translation status: English reference draft available for review; Polish, Romanian, Czech, and Estonian editions are in WP3 translation workflow.",
    },
    mediaCentre: {
      badge: "📰 WP6 Dissemination & Media Centre",
      title: "Media, Newsletters, Podcasts & Events",
      sub: "Official updates, upcoming newsletter and expert podcast infrastructure, and verified dissemination milestones of the SpeakUP against Hate consortium.",
      filterLabel: "Channel:",
      tabs: { all: "All Channels", news: "Project Updates", newsletters: "Newsletters", podcasts: "Podcasts", events: "Events", press: "Press & Brand" },
      honestNotice: "Transparency note: Only verified consortium milestones are marked Published. Upcoming WP6 outputs (Newsletter Issue 1, Podcast Episode 1, and transnational events) are shown with their transparent preparation status.",
      newsletterTitle: "Newsletter Issue 1 — Subscription Pre-Registration",
      newsletterSub: "Register interest for quarterly SpeakUP CERV briefings via your email client (automated double-opt-in mailing list activates in Phase V2 WP6).",
      newsletterPlaceholder: "your.email@organisation.eu",
      newsletterConsent: "I consent to contacting the SpeakUP coordinator to receive project updates in accordance with the Privacy Policy.",
      newsletterBtn: "Request Subscription via Email",
      newsletterPendingNote: "No personal data is stored on this static page; clicking opens a pre-addressed email request.",
    },
    resourcesHub: {
      badge: "📚 Resource Library & Reference Hub",
      title: "Educational Resources & Official EU Frameworks",
      sub: "Searchable directory distinguishing SpeakUP WP3/WP5 deliverables in preparation from verified, publicly available European anti-hate and digital rights frameworks.",
      searchPlaceholder: "Search by topic, audience, or keyword (e.g. DSA, ECRI, lesson plan)...",
      allTypes: "All Categories",
      allSources: "All Sources",
      projectOutput: "SpeakUP Deliverable (In Prep)",
      officialEuRef: "Official EU / CoE Reference",
      inPrepBtn: "In WP Preparation",
      openExternalBtn: "Open Official Source ↗",
    },
    policyHub: {
      badge: "⚖️ Policy, Research & EU Rights",
      title: "Policy Briefs & European Fundamental Rights Framework",
      sub: "Connecting upcoming SpeakUP transnational evidence (WP2/WP6) with binding European Union digital safety and non-discrimination instruments.",
      scheduledTitle: "Scheduled SpeakUP Policy Publications",
      scheduledDesc: "SpeakUP policy briefs will be published here strictly after empirical WP2 research completion and consortium peer review. No placeholder PDFs are distributed prior to formal approval.",
      euRightsTitle: "Verified European Legal & Rights Instruments",
      euRightsSub: "Authoritative primary sources from EUR-Lex, the EU Agency for Fundamental Rights (FRA), and the Council of Europe.",
      eduDisclaimer: "Educational notice: Information on this page is provided for civic education and media literacy only and does not constitute legal advice.",
    },
  },
  pl: {
    nav8: {
      home: "Start",
      about: "O projekcie",
      academy: "Akademia",
      educators: "Edukatorzy",
      aiTools: "AI i Narzędzia",
      community: "Społeczność",
      resources: "Zasoby",
      media: "Centrum Mediów",
      searchPlaceholder: "Szukaj modułów, praw UE, przewodników...",
      searchBtn: "Szukaj",
      accessibilityBtn: "Dostępność",
      aboutSub: { overview: "Przegląd projektu", consortium: "Konsorcjum partnerskie", objectives: "Problem i cele", workPackages: "Pakiety robocze (WP1–WP6)", timeline: "Harmonogram 24 mies." },
      academySub: { modules: "Moduły edukacyjne (01–06)", activities: "Scenariusze interaktywne", quizzes: "Testy wiedzy", progress: "Ścieżka nauki", certificates: "Informacje o certyfikatach" },
      educatorsSub: { teaching: "Dla nauczycieli", lessonPlans: "Scenariusze lekcji", workshop: "Zestaw warsztatowy", training: "Samokształcenie", schoolNetwork: "Społeczność edukatorów" },
      aiSub: { awareness: "Demo rozpoznawania nienawiści", counterNarrative: "Generator kontrnarracji (Plan)", safeCoach: "Trener bezpiecznej reakcji (Plan)", simulator: "Symulator scenariuszy (Plan)" },
      communitySub: { pact: "Pakt Antynienawiści", ambassadors: "Udział młodzieży", actions: "Działania lokalne", getInvolved: "Zaangażuj się" },
      resourcesSub: { library: "Biblioteka zasobów", research: "Badania i dowody", policy: "Rekomendacje polityczne", euRights: "Prawa UE i DSA", helpCentre: "Ochrona i wsparcie" },
      mediaSub: { news: "Aktualności projektu", newsletters: "Biuletyny (Newsletter)", podcasts: "Seria podcastów", events: "Wydarzenia i warsztaty", pressKit: "Widoczność UE i media" },
    },
    common: {
      home: "Start",
      statusPublished: "Opublikowano",
      statusInPrep: "W przygotowaniu",
      statusUnderReview: "W przeglądzie konsorcjum",
      statusScheduled: "Zaplanowany rezultat",
      statusDraftLegal: "Projekt ramowy — oczekuje na zatwierdzenie IOD i konsorcjum",
      verifiedSource: "Zweryfikowane oficjalne źródło",
      viewSource: "Oficjalne źródło ↗",
      methodology: "Metodologia",
      scope: "Zakres",
      noResults: "Brak pasujących wyników. Spróbuj innego słowa kluczowego.",
      close: "Zamknij",
      backToAllModules: "Powrót do Akademii",
      emergencyBanner: "Ważne: SpeakUP to platforma edukacyjna, a nie całodobowa linia interwencyjna. W nagłym zagrożeniu zadzwoń pod 112 lub 116 111 (Telefon Zaufania dla Dzieci i Młodzieży).",
    },
    pathways: {
      badge: "Wybierz swoją ścieżkę",
      title: "Cztery sposoby korzystania ze SpeakUP",
      sub: "Ścieżki dopasowane dla młodzieży, nauczycieli, odkrywców cyfrowych i organizatorów społecznych.",
      items: [
        { role: "Dla młodzieży", verb: "Ucz się", desc: "Poznaj moduły o rozpoznawaniu zakodowanej nienawiści, prawach cyfrowych i bezpiecznym reagowaniu.", cta: "Wejdź do Akademii →", href: "/learn" },
        { role: "Dla nauczycieli i edukatorów", verb: "Ucz innych", desc: "Korzystaj z programów lekcji, ram warsztatowych i wytycznych ochrony małoletnich.", cta: "Strefa edukatora →", href: "/educators" },
        { role: "Interaktywne demo", verb: "Odkrywaj", desc: "Ćwicz odróżnianie mowy nienawiści, dog whistles i dozwolonej krytyki w bezpiecznym demo RODO.", cta: "Otwórz demo AI →", href: "/toolkit" },
        { role: "Zaangażowanie obywatelskie", verb: "Działaj", desc: "Poznaj 8 zobowiązań Europejskiego Paktu Antynienawiści i inicjatywy partnerskie.", cta: "Społeczność →", href: "/community" },
      ],
    },
    modulePlayer: {
      allModules: "Moduły Akademii",
      moduleWord: "Moduł",
      sectionOf: "Sekcja",
      previous: "← Wstecz",
      nextSection: "Następna sekcja →",
      takeQuiz: "Rozwiąż test wiedzy ✅",
      quizLabel: "Sprawdzenie wiedzy",
      questionsWord: "pytań",
      submitAnswers: "Sprawdź odpowiedzi",
      retryQuiz: "Powtórz test",
      nextModule: "Następny moduł →",
      correctOf: "Poprawne",
      perfectMsg: "Świetna robota! Wszystkie odpowiedzi są poprawne.",
      goodMsg: "Dobry wynik! W razie potrzeby powtórz wybrane sekcje modułu.",
      keepLearningMsg: "Przejrzyj spokojnie treść modułu i spróbuj ponownie.",
      inPrepBadge: "0% · Moduł w opracowaniu (WP3)",
      inPrepTitle: "Ten moduł edukacyjny jest obecnie opracowywany przez konsorcjum",
      inPrepDesc: "Zgodnie ze standardami jakości SpeakUP moduły są publikowane wyłącznie po recenzji pedagogicznej i weryfikacji językowej. Przed publikacją nie jest naliczany postęp ukończenia.",
      inPrepZeroProgress: "0% — Przed publikacją",
      englishSourceNotice: "Status tłumaczenia: wersja referencyjna EN dostępna do przeglądu; wersje PL, RO, CS i ET są w procesie tłumaczenia WP3.",
    },
    mediaCentre: {
      badge: "📰 WP6 Upowszechnianie i Centrum Mediów",
      title: "Media, Biuletyny, Podcasty i Wydarzenia",
      sub: "Oficjalne informacje o projekcie, infrastruktura dla Biuletynu nr 1 i serii podcastów eksperckich oraz zweryfikowane działania konsorcjum.",
      filterLabel: "Kanał:",
      tabs: { all: "Wszystkie", news: "Aktualności", newsletters: "Biuletyny", podcasts: "Podcasty", events: "Wydarzenia", press: "Prasa i marka" },
      honestNotice: "Informacja o przejrzystości: wyłącznie zweryfikowane kamienie milowe mają status Opublikowano. Nadchodzące rezultaty WP6 (Biuletyn nr 1, Podcast nr 1) posiadają czytelny status przygotowania.",
      newsletterTitle: "Biuletyn nr 1 — Wstępne zgłoszenie subskrypcji",
      newsletterSub: "Zgłoś chęć otrzymywania kwartalnych biuletynów SpeakUP przez program pocztowy (automatyczny system double-opt-in zostanie uruchomiony w ramach WP6).",
      newsletterPlaceholder: "twoj.email@organizacja.pl",
      newsletterConsent: "Wyrażam zgodę na kontakt z koordynatorem SpeakUP w celu otrzymywania informacji o projekcie zgodnie z Polityką Prywatności.",
      newsletterBtn: "Zgłoś subskrypcję e-mailem",
      newsletterPendingNote: "Ta strona nie zapisuje danych w tle; kliknięcie otwiera gotową wiadomość e-mail.",
    },
    resourcesHub: {
      badge: "📚 Biblioteka Zasobów i Źródeł",
      title: "Zasoby Edukacyjne i Oficjalne Ramy UE",
      sub: "Przeszukiwalny katalog wyraźnie oddzielający opracowywane rezultaty SpeakUP (WP3/WP5) od zweryfikowanych dokumentów Unii Europejskiej i Rady Europy.",
      searchPlaceholder: "Szukaj według tematu, odbiorców lub słowa kluczowego (np. DSA, ECRI)...",
      allTypes: "Wszystkie kategorie",
      allSources: "Wszystkie źródła",
      projectOutput: "Rezultat SpeakUP (W przygotowaniu)",
      officialEuRef: "Oficjalne źródło UE / Rady Europy",
      inPrepBtn: "W opracowaniu WP",
      openExternalBtn: "Otwórz oficjalne źródło ↗",
    },
    policyHub: {
      badge: "⚖️ Polityki, Badania i Prawa UE",
      title: "Rekomendacje Polityczne i Prawa Podstawowe UE",
      sub: "Połączenie nadchodzących badań transnarodowych SpeakUP (WP2/WP6) z obowiązującymi aktami prawnymi UE w zakresie bezpieczeństwa cyfrowego.",
      scheduledTitle: "Zaplanowane publikacje polityczne SpeakUP",
      scheduledDesc: "Policy Briefs projektu SpeakUP zostaną opublikowane po zakończeniu badań empirycznych WP2 i recenzji partnerskiej. Przed zatwierdzeniem nie udostępniamy plików zastępczych.",
      euRightsTitle: "Zweryfikowane europejskie akty prawne i standardy praw człowieka",
      euRightsSub: "Oficjalne źródła EUR-Lex, Agencji Praw Podstawowych UE (FRA) oraz Rady Europy.",
      eduDisclaimer: "Informacja edukacyjna: treści na tej stronie służą wyłącznie edukacji obywatelskiej i nie stanowią porady prawnej.",
    },
  },
  ro: {
    nav8: {
      home: "Acasă",
      about: "Despre",
      academy: "Academie",
      educators: "Educatori",
      aiTools: "AI & Instrumente",
      community: "Comunitate",
      resources: "Resurse",
      media: "Centrul Media",
      searchPlaceholder: "Caută module, drepturi UE, ghiduri...",
      searchBtn: "Caută",
      accessibilityBtn: "Accesibilitate",
      aboutSub: { overview: "Prezentare generală", consortium: "Consorțiul partener", objectives: "Problemă și obiective", workPackages: "Pachete de lucru (WP1–WP6)", timeline: "Calendar 24 luni" },
      academySub: { modules: "Module de învățare (01–06)", activities: "Scenarii interactive", quizzes: "Teste de verificare", progress: "Traseu de învățare", certificates: "Despre certificate" },
      educatorsSub: { teaching: "Pentru educatori", lessonPlans: "Planuri de lecție", workshop: "Kit de atelier", training: "Studiu individual", schoolNetwork: "Comunitatea educatorilor" },
      aiSub: { awareness: "Demo recunoaștere ură", counterNarrative: "Contra-narațiuni (Planificat)", safeCoach: "Ghid răspuns sigur (Planificat)", simulator: "Simulator scenarii (Planificat)" },
      communitySub: { pact: "Pactul Anti-Ură", ambassadors: "Participarea tinerilor", actions: "Acțiuni comunitare", getInvolved: "Implică-te" },
      resourcesSub: { library: "Biblioteca de resurse", research: "Cercetare și dovezi", policy: "Documente de politici", euRights: "Drepturi UE & DSA", helpCentre: "Protecție și sprijin" },
      mediaSub: { news: "Știri proiect", newsletters: "Buletine informative", podcasts: "Serie podcast", events: "Evenimente și ateliere", pressKit: "Vizibilitate UE & presă" },
    },
    common: {
      home: "Acasă",
      statusPublished: "Publicat",
      statusInPrep: "În pregătire",
      statusUnderReview: "În revizuirea consorțiului",
      statusScheduled: "Livrabil planificat",
      statusDraftLegal: "Cadru preliminar — în așteptarea aprobării DPO și a consorțiului",
      verifiedSource: "Sursă oficială verificată",
      viewSource: "Sursă oficială ↗",
      methodology: "Metodologie",
      scope: "Acoperire",
      noResults: "Nu s-au găsit rezultate. Încercați un alt cuvânt cheie.",
      close: "Închide",
      backToAllModules: "Înapoi la Academie",
      emergencyBanner: "Notă de urgență: SpeakUP este o platformă educațională, nu o linie de urgență 24/7. În caz de pericol imediat apelați 112 sau 116 111 (Telefonul Copilului).",
    },
    pathways: {
      badge: "Alege traseul tău",
      title: "Patru moduri de a folosi SpeakUP",
      sub: "Trasee dedicate tinerilor, profesorilor, exploratorilor digitali și organizațiilor civice din Europa.",
      items: [
        { role: "Pentru tineri", verb: "Învață", desc: "Parcurge module despre recunoașterea urii codificate, drepturile digitale și răspunsul în siguranță.", cta: "Intră în Academie →", href: "/learn" },
        { role: "Pentru profesori și lucrători de tineret", verb: "Predă", desc: "Accesează structuri curriculare, ghiduri de facilitare și principii de protecție a minorilor.", cta: "Zona educatorilor →", href: "/educators" },
        { role: "Demonstrație interactivă", verb: "Explorează", desc: "Exersează diferențierea dintre discursul de ură, dog whistles și opinia politică legitimă.", cta: "Deschide demo AI →", href: "/toolkit" },
        { role: "Participare civică", verb: "Acționează", desc: "Consultă cele 8 angajamente ale Pactului Anti-Ură și inițiativele partenerilor.", cta: "Comunitate →", href: "/community" },
      ],
    },
    modulePlayer: {
      allModules: "Modulele Academiei",
      moduleWord: "Modulul",
      sectionOf: "Secțiunea",
      previous: "← Înapoi",
      nextSection: "Secțiunea următoare →",
      takeQuiz: "Verifică cunoștințele ✅",
      quizLabel: "Test de verificare",
      questionsWord: "întrebări",
      submitAnswers: "Verifică răspunsurile",
      retryQuiz: "Reia testul",
      nextModule: "Modulul următor →",
      correctOf: "Corecte",
      perfectMsg: "Excelent! Ai răspuns corect la toate întrebările.",
      goodMsg: "Progres bun! Poți revizui oricând secțiunile lecției.",
      keepLearningMsg: "Recitește secțiunile modulului și încearcă din nou când ești pregătit(ă).",
      inPrepBadge: "0% · Curriculum în pregătire (WP3)",
      inPrepTitle: "Acest modul de învățare este în curs de elaborare de către consorțiu",
      inPrepDesc: "Conform standardelor de calitate SpeakUP, modulele sunt publicate doar după revizuirea pedagogică și verificarea multilingvă. Nu se acordă procent de finalizare înainte de lansare.",
      inPrepZeroProgress: "0% — Înainte de publicare",
      englishSourceNotice: "Stadiu traducere: versiunea de referință EN este disponibilă; edițiile PL, RO, CS și ET sunt în fluxul de traducere WP3.",
    },
    mediaCentre: {
      badge: "📰 WP6 Diseminare & Centrul Media",
      title: "Media, Buletine Informative, Podcasturi & Evenimente",
      sub: "Actualizări oficiale, infrastructura pentru Newsletter Nr. 1 și seria de podcasturi cu experți ale consorțiului SpeakUP.",
      filterLabel: "Canal:",
      tabs: { all: "Toate canalele", news: "Știri proiect", newsletters: "Buletine", podcasts: "Podcasturi", events: "Evenimente", press: "Presă & Brand" },
      honestNotice: "Notă de transparență: doar etapele verificate apar ca Publicate. Livrabilele WP6 viitoare (Newsletter Nr. 1, Podcast Ep. 1) afișează stadiul real de pregătire.",
      newsletterTitle: "Newsletter Nr. 1 — Pre-înregistrare abonare",
      newsletterSub: "Solicită înscrierea la informările trimestriale SpeakUP prin clientul de e-mail (sistemul automat double-opt-in devine activ în WP6).",
      newsletterPlaceholder: "email@organizatie.ro",
      newsletterConsent: "Sunt de acord să contactez coordonatorul SpeakUP pentru actualizări ale proiectului, conform Politicii de Confidențialitate.",
      newsletterBtn: "Solicită abonarea prin e-mail",
      newsletterPendingNote: "Această pagină nu stochează date personale în fundal; butonul deschide un e-mail precompletat.",
    },
    resourcesHub: {
      badge: "📚 Biblioteca de Resurse & Referințe",
      title: "Resurse Educaționale & Cadre Oficiale UE",
      sub: "Director căutabil care distinge clar livrabilele SpeakUP aflate în pregătire (WP3/WP5) de instrumentele oficiale ale UE și Consiliului Europei.",
      searchPlaceholder: "Caută după subiect, public sau cuvânt cheie (ex. DSA, ECRI)...",
      allTypes: "Toate categoriile",
      allSources: "Toate sursele",
      projectOutput: "Livrabil SpeakUP (În pregătire)",
      officialEuRef: "Referință oficială UE / Consiliul Europei",
      inPrepBtn: "În pregătire WP",
      openExternalBtn: "Deschide sursa oficială ↗",
    },
    policyHub: {
      badge: "⚖️ Politici, Cercetare & Drepturi UE",
      title: "Documente de Politici & Drepturi Fundamentale UE",
      sub: "Conectarea cercetărilor transnaționale SpeakUP (WP2/WP6) cu legislația europeană privind siguranța digitală și nediscriminarea.",
      scheduledTitle: "Publicații de politici SpeakUP planificate",
      scheduledDesc: "Documentele de politici SpeakUP vor fi publicate exclusiv după finalizarea cercetării WP2 și aprobarea consorțiului, fără fișiere PDF demonstrative.",
      euRightsTitle: "Instrumente juridice și de drepturi europene verificate",
      euRightsSub: "Surse primare oficiale din EUR-Lex, Agenția UE pentru Drepturi Fundamentale (FRA) și Consiliul Europei.",
      eduDisclaimer: "Notă educațională: informațiile au scop exclusiv educativ și civic și nu reprezintă consultanță juridică.",
    },
  },
  cs: {
    nav8: {
      home: "Domů",
      about: "O projektu",
      academy: "Akademie",
      educators: "Pedagogové",
      aiTools: "AI a nástroje",
      community: "Komunita",
      resources: "Zdroje",
      media: "Mediální centrum",
      searchPlaceholder: "Hledat moduly, práva EU, metodiky...",
      searchBtn: "Hledat",
      accessibilityBtn: "Přístupnost",
      aboutSub: { overview: "Přehled projektu", consortium: "Partnerské konsorcium", objectives: "Problém a cíle", workPackages: "Pracovní balíčky (WP1–WP6)", timeline: "Harmonogram 24 měs." },
      academySub: { modules: "Výukové moduly (01–06)", activities: "Interaktivní scénáře", quizzes: "Ověření znalostí", progress: "Vzdělávací cesta", certificates: "Informace o certifikátech" },
      educatorsSub: { teaching: "Pro pedagogy", lessonPlans: "Plány hodin", workshop: "Workshopová sada", training: "Samostudium", schoolNetwork: "Komunita pedagogů" },
      aiSub: { awareness: "Demo rozpoznávání nenávisti", counterNarrative: "Tvorba protinarativů (Plán)", safeCoach: "Průvodce bezpečnou reakcí (Plán)", simulator: "Simulátor scénářů (Plán)" },
      communitySub: { pact: "Pakt proti nenávisti", ambassadors: "Zapojení mládeže", actions: "Komunitní akce", getInvolved: "Zapojte se" },
      resourcesSub: { library: "Knihovna zdrojů", research: "Výzkum a data", policy: "Politické dokumenty", euRights: "Práva EU a DSA", helpCentre: "Ochrana a pomoc" },
      mediaSub: { news: "Novinky projektu", newsletters: "Zpravodaje (Newsletter)", podcasts: "Série podcastů", events: "Akce a workshopy", pressKit: "Viditelnost EU a média" },
    },
    common: {
      home: "Domů",
      statusPublished: "Publikováno",
      statusInPrep: "V přípravě",
      statusUnderReview: "V recenzi konsorcia",
      statusScheduled: "Plánovaný výstup",
      statusDraftLegal: "Návrh rámce — čeká na schválení pověřence (DPO) a konsorcia",
      verifiedSource: "Ověřený oficiální zdroj",
      viewSource: "Oficiální zdroj ↗",
      methodology: "Metodika",
      scope: "Rozsah",
      noResults: "Nebyly nalezeny žádné položky. Zkuste jiné klíčové slovo.",
      close: "Zavřít",
      backToAllModules: "Zpět do Akademie",
      emergencyBanner: "Důležité upozornění: SpeakUP je vzdělávací platforma, nikoli nepřetržitá krizová linka. V případě ohrožení volejte 112 nebo 116 111 (Linka bezpečí).",
    },
    pathways: {
      badge: "Vyberte si svou cestu",
      title: "Čtyři způsoby využití platformy SpeakUP",
      sub: "Přehledné cesty pro mladé lidi, vyučující, digitální badatele i občanské iniciativy v Evropě.",
      items: [
        { role: "Pro mládež", verb: "Uč se", desc: "Projdi si moduly o rozpoznávání kódované nenávisti, digitálních právech a bezpečné reakci.", cta: "Vstoupit do Akademie →", href: "/learn" },
        { role: "Pro učitele a pracovníky s mládeží", verb: "Vyučuj", desc: "Využij připravené osnovy, facilitační rámce a metodiku ochrany dětí a mládeže.", cta: "Sekce pro pedagogy →", href: "/educators" },
        { role: "Interaktivní ukázka", verb: "Zkoumej", desc: "Procvič si rozlišování mezi nenávistným projevem, dog whistles a legitimní politickou kritikou.", cta: "Spustit AI demo →", href: "/toolkit" },
        { role: "Občanská participace", verb: "Jednej", desc: "Seznam se s 8 závazky Evropského paktu proti nenávisti a partnerskými aktivitami.", cta: "Komunitní centrum →", href: "/community" },
      ],
    },
    modulePlayer: {
      allModules: "Moduly Akademie",
      moduleWord: "Modul",
      sectionOf: "Část",
      previous: "← Předchozí",
      nextSection: "Další část →",
      takeQuiz: "Spustit ověření znalostí ✅",
      quizLabel: "Ověření znalostí",
      questionsWord: "otázek",
      submitAnswers: "Vyhodnotit odpovědi",
      retryQuiz: "Zkusit znovu",
      nextModule: "Další modul →",
      correctOf: "Správně",
      perfectMsg: "Výborně! Všechny otázky jste zodpověděl(a) správně.",
      goodMsg: "Dobrá práce! V případě potřeby se můžete vrátit k jednotlivým částem.",
      keepLearningMsg: "Projdete si znovu lekce modulu a zkuste test zopakovat.",
      inPrepBadge: "0% · Kurikulum v přípravě (WP3)",
      inPrepTitle: "Tento výukový modul v současnosti připravuje projektové konsorcium",
      inPrepDesc: "V souladu se standardy kvality SpeakUP jsou moduly zveřejňovány až po pedagogické recenzi a vícejazyčné kontrole. Před vydáním se nezapočítává žádné procento dokončení.",
      inPrepZeroProgress: "0% — Dosud nevydáno",
      englishSourceNotice: "Stav překladu: anglická referenční verze je k dispozici; verze PL, RO, CS a ET jsou v překladovém procesu WP3.",
    },
    mediaCentre: {
      badge: "📰 WP6 Šíření výsledků a Mediální centrum",
      title: "Média, Zpravodaje, Podcasty a Události",
      sub: "Oficiální aktuality projektu, příprava Zpravodaje č. 1 a série expertních podcastů konsorcia SpeakUP against Hate.",
      filterLabel: "Kanál:",
      tabs: { all: "Všechny kanály", news: "Aktuality", newsletters: "Zpravodaje", podcasts: "Podcasty", events: "Akce", press: "Tisk a značka" },
      honestNotice: "Poznámka k transparentnosti: jako Publikováno jsou označeny pouze ověřené milníky. Připravované výstupy WP6 (Zpravodaj č. 1, Podcast č. 1) zobrazují skutečný stav přípravy.",
      newsletterTitle: "Zpravodaj č. 1 — Předběžný zájem o odběr",
      newsletterSub: "Požádejte o zařazení do čtvrtletního zpravodaje SpeakUP prostřednictvím e-mailového klienta (automatický double-opt-in systém bude spuštěn ve WP6).",
      newsletterPlaceholder: "vas.email@organizace.cz",
      newsletterConsent: "Souhlasím s kontaktováním koordinátora SpeakUP za účelem zasílání novinek projektu v souladu se Zásadami ochrany soukromí.",
      newsletterBtn: "Požádat o odběr e-mailem",
      newsletterPendingNote: "Tato stránka neukládá osobní údaje na pozadí; kliknutím se otevře předvyplněný e-mail.",
    },
    resourcesHub: {
      badge: "📚 Knihovna zdrojů a referencí",
      title: "Vzdělávací zdroje a oficiální rámce EU",
      sub: "Prohledávatelný katalog jasně odlišující připravované výstupy SpeakUP (WP3/WP5) od ověřených dokumentů Evropské unie a Rady Evropy.",
      searchPlaceholder: "Hledat podle tématu, cílové skupiny nebo klíčového slova (např. DSA, ECRI)...",
      allTypes: "Všechny kategorie",
      allSources: "Všechny zdroje",
      projectOutput: "Výstup SpeakUP (V přípravě)",
      officialEuRef: "Oficiální zdroj EU / Rady Evropy",
      inPrepBtn: "V přípravě WP",
      openExternalBtn: "Otevřít oficiální zdroj ↗",
    },
    policyHub: {
      badge: "⚖️ Politiky, výzkum a práva EU",
      title: "Politické dokumenty a základní práva v EU",
      sub: "Propojení připravovaných nadnárodních zjištění SpeakUP (WP2/WP6) se závaznými předpisy EU o digitální bezpečnosti a nediskriminaci.",
      scheduledTitle: "Plánované politické publikace SpeakUP",
      scheduledDesc: "Politické dokumenty (Policy Briefs) budou zveřejněny po dokončení výzkumu WP2 a schválení konsorciem — bez fiktivních ukázkových PDF.",
      euRightsTitle: "Ověřené evropské právní předpisy a dokumenty o lidských právech",
      euRightsSub: "Primární zdroje z portálu EUR-Lex, Agentury EU pro základní práva (FRA) a Rady Evropy.",
      eduDisclaimer: "Vzdělávací upozornění: informace slouží výhradně pro občanské vzdělávání a nepředstavují právní poradenství.",
    },
  },
  et: {
    nav8: {
      home: "Avaleht",
      about: "Projektist",
      academy: "Akadeemia",
      educators: "Õpetajatele",
      aiTools: "AI ja tööriistad",
      community: "Kogukond",
      resources: "Ressursid",
      media: "Meediakeskus",
      searchPlaceholder: "Otsi mooduleid, EL-i õigusi, juhendeid...",
      searchBtn: "Otsi",
      accessibilityBtn: "Ligipääsetavus",
      aboutSub: { overview: "Projekti ülevaade", consortium: "Partnerkonsortsium", objectives: "Probleem ja eesmärgid", workPackages: "Tööpaketid (WP1–WP6)", timeline: "24 kuu ajakava" },
      academySub: { modules: "Õppemoodulid (01–06)", activities: "Interaktiivsed stsenaariumid", quizzes: "Teadmiste kontroll", progress: "Õpiteekond", certificates: "Tunnistuste info" },
      educatorsSub: { teaching: "Õpetajatele", lessonPlans: "Tunnikavad", workshop: "Töötoa komplekt", training: "Iseõpe", schoolNetwork: "Õpetajate võrgustik" },
      aiSub: { awareness: "Vaenukõne äratundmise demo", counterNarrative: "Vastunarratiivid (Plaanis)", safeCoach: "Turvalise reageerimise tugi (Plaanis)", simulator: "Stsenaariumi simulaator (Plaanis)" },
      communitySub: { pact: "Vaenuvastane pakt", ambassadors: "Noorte osalus", actions: "Kogukonnategevused", getInvolved: "Löö kaasa" },
      resourcesSub: { library: "Ressursikogu", research: "Uuringud ja tõendid", policy: "Poliitikadokumendid", euRights: "EL-i õigused ja DSA", helpCentre: "Laste kaitse ja abi" },
      mediaSub: { news: "Projekti uudised", newsletters: "Uudiskirjad", podcasts: "Taskuhäälingud", events: "Üritused ja töötoad", pressKit: "EL-i nähtavus ja press" },
    },
    common: {
      home: "Avaleht",
      statusPublished: "Avaldatud",
      statusInPrep: "Ettevalmistamisel",
      statusUnderReview: "Konsortsiumi ülevaatusel",
      statusScheduled: "Planeeritud väljund",
      statusDraftLegal: "Raamkavand — ootab andmekaitsespetsialisti (DPO) ja konsortsiumi kinnitust",
      verifiedSource: "Kinnitatud ametlik allikas",
      viewSource: "Ametlik allikas ↗",
      methodology: "Metoodika",
      scope: "Ulatus",
      noResults: "Sobivaid tulemusi ei leitud. Proovi teist märksõna.",
      close: "Sulge",
      backToAllModules: "Tagasi Akadeemiasse",
      emergencyBanner: "Oluline teade: SpeakUP on haridusplatvorm, mitte ööpäevaringne kriisiliin. Otsese ohu korral helista 112 või 116 111 (Lasteabi).",
    },
    pathways: {
      badge: "Vali oma teekond",
      title: "Neli viisi SpeakUP-i kasutamiseks",
      sub: "Selged teekonnad noortele, õpetajatele, digiuurijatele ja kogukonna eestvedajatele üle Euroopa.",
      items: [
        { role: "Noortele", verb: "Õpi", desc: "Läbi mooduleid kodeeritud vaenukõne märkamisest, digiõigustest ja turvalisest reageerimisest.", cta: "Ava Akadeemia →", href: "/learn" },
        { role: "Õpetajatele ja noorsootöötajatele", verb: "Õpeta", desc: "Kasuta struktureeritud tunnikavasid, aruteluraamistikke ja noorte kaitse põhimõtteid.", cta: "Õpetajate keskus →", href: "/educators" },
        { role: "Interaktiivne demo", verb: "Avasta", desc: "Harjuta otsese vaenukõne, dog whistle'ite ja lubatud kriitilise arvamuse eristamist.", cta: "Ava AI demo →", href: "/toolkit" },
        { role: "Kodanikuosalus", verb: "Tegutse", desc: "Tutvu Euroopa vaenuvastase pakti 8 põhimõtte ja partnerite algatustega.", cta: "Kogukonnakeskus →", href: "/community" },
      ],
    },
    modulePlayer: {
      allModules: "Akadeemia moodulid",
      moduleWord: "Moodul",
      sectionOf: "Osa",
      previous: "← Eelmine",
      nextSection: "Järgmine osa →",
      takeQuiz: "Ava teadmiste kontroll ✅",
      quizLabel: "Teadmiste kontroll",
      questionsWord: "küsimust",
      submitAnswers: "Kontrolli vastuseid",
      retryQuiz: "Proovi uuesti",
      nextModule: "Järgmine moodul →",
      correctOf: "Õigeid",
      perfectMsg: "Suurepärane! Vastasid kõigile küsimustele õigesti.",
      goodMsg: "Hea tulemus! Soovi korral saad mooduli osi uuesti vaadata.",
      keepLearningMsg: "Vaata õppetükid rahulikult üle ja proovi uuesti.",
      inPrepBadge: "0% · Õppekava ettevalmistamisel (WP3)",
      inPrepTitle: "Seda õppemoodulit valmistab konsortsium praegu ette",
      inPrepDesc: "Vastavalt SpeakUP kvaliteedistandarditele avaldatakse moodulid alles pärast pedagoogilist ülevaatust ja mitmekeelset kinnitamist. Enne avaldamist läbimisprotsenti ei arvestata.",
      inPrepZeroProgress: "0% — Veel avaldamata",
      englishSourceNotice: "Tõlke staatus: ingliskeelne alusversioon on ülevaatamiseks valmis; PL, RO, CS ja ET versioonid on WP3 tõlkevoos.",
    },
    mediaCentre: {
      badge: "📰 WP6 Teavitustegevus ja Meediakeskus",
      title: "Meedia, Uudiskirjad, Taskuhäälingud ja Üritused",
      sub: "SpeakUP against Hate konsortsiumi ametlikud teated, 1. uudiskirja ja eksperdipodcastide taristu ning kinnitatud tegevused.",
      filterLabel: "Kanal:",
      tabs: { all: "Kõik kanalid", news: "Projekti uudised", newsletters: "Uudiskirjad", podcasts: "Taskuhäälingud", events: "Üritused", press: "Press ja sümboolika" },
      honestNotice: "Läbipaistvusmärkus: märkega Avaldatud kuvatakse ainult kinnitatud teetähiseid. Ettevalmistatavad WP6 väljundid (Uudiskiri nr 1, Podcast nr 1) kuvavad tegelikku tööstaatust.",
      newsletterTitle: "Uudiskiri nr 1 — Eelliitumise soov",
      newsletterSub: "Avalda soovi kvartaliülevaadete saamiseks e-posti kliendi kaudu (automaatne double-opt-in nimekiri aktiveeritakse WP6 raames).",
      newsletterPlaceholder: "sinu.email@organisatsioon.ee",
      newsletterConsent: "Nõustun võtma ühendust SpeakUP koordinaatoriga projekti uudiste saamiseks vastavalt privaatsuspoliitikale.",
      newsletterBtn: "Saada liitumissoov e-postiga",
      newsletterPendingNote: "See leht ei salvesta taustal isikuandmeid; nupp avab eeltäidetud e-kirja.",
    },
    resourcesHub: {
      badge: "📚 Ressursikogu ja Allikad",
      title: "Õppematerjalid ja Ametlikud EL-i Raamistikud",
      sub: "Otsitav kataloog, mis eristab selgelt ettevalmistamisel olevaid SpeakUP materjale (WP3/WP5) Euroopa Liidu ja Euroopa Nõukogu ametlikest dokumentidest.",
      searchPlaceholder: "Otsi teema, sihtrühma või märksõna järgi (nt DSA, ECRI)...",
      allTypes: "Kõik kategooriad",
      allSources: "Kõik allikad",
      projectOutput: "SpeakUP väljund (Ettevalmistamisel)",
      officialEuRef: "Ametlik EL-i / Euroopa Nõukogu allikas",
      inPrepBtn: "WP ettevalmistuses",
      openExternalBtn: "Ava ametlik allikas ↗",
    },
    policyHub: {
      badge: "⚖️ Poliitika, Uuringud ja EL-i Õigused",
      title: "Poliitikadokumendid ja Euroopa Põhiõiguste Raamistik",
      sub: "SpeakUP riikidevaheliste uuringute (WP2/WP6) sidumine Euroopa Liidu digiohutuse ja mittediskrimineerimise õigusaktidega.",
      scheduledTitle: "Planeeritud SpeakUP poliitikaväljaanded",
      scheduledDesc: "SpeakUP poliitikadokumendid avaldatakse pärast WP2 uuringute valmimist ja konsortsiumi kinnitust — näidis-PDF-e enne kinnitamist ei levitata.",
      euRightsTitle: "Kinnitatud Euroopa õigusaktid ja inimõiguste raamistikud",
      euRightsSub: "Ametlikud algallikad EUR-Lexist, EL-i Põhiõiguste Ametist (FRA) ja Euroopa Nõukogust.",
      eduDisclaimer: "Hariduslik teade: lehel esitatud teave on mõeldud kodanikuhariduseks ega kujuta endast õigusabi.",
    },
  },
};
