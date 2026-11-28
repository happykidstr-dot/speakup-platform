/**
 * SpeakUP against Hate — Central Project Settings & Compliance Source of Truth (MP-02)
 *
 * Governance Rule (MP-00 & MP-02):
 * - Do not publish unverified claims or fabricated achievements.
 * - Every statistic requires source, publicationDate, geographicScope, methodology, referenceUrl, and verificationStatus.
 * - Distinguish verified project parameters from items awaiting formal Grant Agreement / DoA consortium sign-off.
 */

export type SupportedLocale = "en" | "pl" | "ro" | "cs" | "et";

export type PublicationStatus =
  | "Draft"
  | "Under Review"
  | "Translation Required"
  | "Approved"
  | "Scheduled"
  | "Published"
  | "Archived";

export interface CitedStatistic {
  id: string;
  value: string;
  icon: string;
  label: Record<SupportedLocale, string>;
  source: string;
  publicationDate: string;
  geographicScope: string;
  methodology: string;
  referenceUrl: string;
  verificationStatus: "Verified Official EU Source";
}

export interface PartnerDefinition {
  id: string;
  shortName: string;
  legalName: string;
  countryCode: "PL" | "EE" | "CZ" | "RO";
  countryName: Record<SupportedLocale, string>;
  flag: string;
  pic: string;
  role: "Coordinator" | "Partner";
  color: string;
  logoUrl: string;
  logoStatus: "Verified Asset" | "Placeholder SVG — Awaiting Official Emblem";
  contactEmail: string;
  contactVerification: "Pending Partner Confirmation" | "Verified";
}

export interface WorkPackageSummary {
  code: string;
  title: Record<SupportedLocale, string>;
  focus: Record<SupportedLocale, string>;
  verificationNote: string;
}

export const PROJECT_SETTINGS = {
  officialTitle: "SpeakUP against Hate",
  acronym: "SpeakUP",
  grantAgreementNumber: "101292799",
  fundingProgramme: "Citizens, Equality, Rights and Values Programme (CERV)",
  callIdentifier: "CERV-2025-CHAR-LITI",
  startDate: "2026-07-01",
  endDate: "2028-06-30",
  durationMonths: 24,
  durationDisplay: "1 July 2026 – 30 June 2028",
  participatingCountriesCount: 4,
  consortiumPartnersCount: 5,
  supportedLanguagesCount: 5,
  plannedModulesCount: 6,
  metadataVerificationStatus: "Pending Formal Grant Agreement Sign-Off" as const,

  participatingCountries: ["Poland", "Estonia", "Czechia", "Romania"] as const,
  supportedLocales: ["en", "pl", "ro", "cs", "et"] as SupportedLocale[],

  contacts: {
    generalEmail: "contact@speakupagainsthate.eu",
    mediaEmail: "media@speakupagainsthate.eu",
    safeguardingEmail: "safeguarding@speakupagainsthate.eu",
    emergencyNotice:
      "SpeakUP against Hate is an educational project, not a 24/7 emergency or law-enforcement service. In immediate danger, call 112 (EU Emergency) or 116 111 (European Child Helpline).",
  },

  licensing: {
    educationalOutputsLicence: "CC BY-NC-SA 4.0",
    educationalOutputsUrl: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
    distinctionNotice: {
      en: "Eligible SpeakUP educational resources are shared under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0) unless otherwise stated. EU emblems, partner institutional trademarks, and third-party cited works remain the property of their respective owners.",
      pl: "Kwalifikujące się zasoby edukacyjne SpeakUP są udostępniane na licencji Creative Commons CC BY-NC-SA 4.0, o ile nie wskazano inaczej. Emblematy UE, znaki towarowe partnerów i cytowane materiały podmiotów trzecich pozostają własnością odpowiednich właścicieli.",
      ro: "Resursele educaționale eligibile SpeakUP sunt distribuite sub licența Creative Commons CC BY-NC-SA 4.0, cu excepția cazului în care se menționează altfel. Emblemele UE, mărcile partenerilor și lucrările terților rămân proprietatea titularilor respectivi.",
      cs: "Způsobilé vzdělávací zdroje SpeakUP jsou sdíleny pod licencí Creative Commons CC BY-NC-SA 4.0, není-li uvedeno jinak. Emblémy EU, ochranné známky partnerů a citovaná díla třetích stran zůstávají majetkem příslušných vlastníků.",
      et: "Abikõlblikud SpeakUP õppematerjalid on jagatud Creative Commons CC BY-NC-SA 4.0 litsentsi alusel, kui pole märgitud teisiti. EL-i embleemid, partnerite kaubamärgid ja kolmandate osapoolte viidatud teosed kuuluvad nende vastavatele omanikele.",
    } satisfies Record<SupportedLocale, string>,
  },

  euVisibility: {
    emblemPath: "/eu-cofunded-logo.svg",
    fundingStatement: {
      en: "Co-funded by the European Union",
      pl: "Współfinansowane przez Unię Europejską",
      ro: "Cofinanțat de Uniunea Europeană",
      cs: "Spolufinancováno Evropskou unií",
      et: "Kaasrahastab Euroopa Liit",
    } satisfies Record<SupportedLocale, string>,
    programmeLine: {
      en: "CERV Programme (CERV-2025-CHAR-LITI) · Project 101292799",
      pl: "Program CERV (CERV-2025-CHAR-LITI) · Projekt 101292799",
      ro: "Programul CERV (CERV-2025-CHAR-LITI) · Proiect 101292799",
      cs: "Program CERV (CERV-2025-CHAR-LITI) · Projekt 101292799",
      et: "CERV programm (CERV-2025-CHAR-LITI) · Projekt 101292799",
    } satisfies Record<SupportedLocale, string>,
    officialDisclaimer: {
      en: "Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA). Neither the European Union nor the granting authority can be held responsible for them.",
      pl: "Sfinansowane ze środków UE. Wyrażone poglądy i opinie są jedynie opiniami autora lub autorów i niekoniecznie odzwierciedlają poglądy i opinie Unii Europejskiej lub Europejskiej Agencji Wykonawczej ds. Edukacji i Kultury (EACEA). Unia Europejska ani EACEA nie ponoszą za nie odpowiedzialności.",
      ro: "Finanțat de Uniunea Europeană. Punctele de vedere și opiniile exprimate aparțin, însă, exclusiv autorului (autorilor) și nu reflectă neapărat punctele de vedere și opiniile Uniunii Europene sau ale Agenției Executive Europene pentru Educație și Cultură (EACEA). Nici Uniunea Europeană și nici autoritatea finanțatoare nu pot fi ținute răspunzătoare pentru acestea.",
      cs: "Financováno Evropskou unií. Vyjádřené názory a stanoviska představují názory a stanoviska autorů a nemusí nutně odrážet názory a stanoviska Evropské unie nebo Evropské výkonné agentury pro vzdělávání a kulturu (EACEA). Evropská unie ani poskytovatel grantu za ně nenesou odpovědnost.",
      et: "Rahastatud Euroopa Liidu poolt. Avaldatud seisukohad ja arvamused on ainult autori(te) omad ega pruugi kajastada Euroopa Liidu või Euroopa Hariduse ja Kultuuri Rakendusameti (EACEA) seisukohti ja arvamusi. Euroopa Liit ega toetust andev asutus ei vastuta nende eest.",
    } satisfies Record<SupportedLocale, string>,
  },

  partners: [
    {
      id: "feri",
      shortName: "FERI",
      legalName: "FUNDACJA EDUKACJI ROZWOJU I INNOWACJI FERI",
      countryCode: "PL",
      countryName: { en: "Poland", pl: "Polska", ro: "Polonia", cs: "Polsko", et: "Poola" },
      flag: "🇵🇱",
      pic: "909290805",
      role: "Coordinator",
      color: "rgb(0,51,153)",
      logoUrl: "/partner-feri.svg",
      logoStatus: "Placeholder SVG — Awaiting Official Emblem",
      contactEmail: "info@feri.org.pl",
      contactVerification: "Pending Partner Confirmation",
    },
    {
      id: "skill-empowerment",
      shortName: "Skill Empowerment",
      legalName: "Skill Empowerment Solutions OÜ",
      countryCode: "EE",
      countryName: { en: "Estonia", pl: "Estonia", ro: "Estonia", cs: "Estonsko", et: "Eesti" },
      flag: "🇪🇪",
      pic: "873858742",
      role: "Partner",
      color: "rgb(13,110,253)",
      logoUrl: "/partner-skill-empowerment.png",
      logoStatus: "Verified Asset",
      contactEmail: "info@skillempowerment.eu",
      contactVerification: "Pending Partner Confirmation",
    },
    {
      id: "mission-reconnect",
      shortName: "Mission: Reconnect",
      legalName: "Mission: Reconnect, z.s.",
      countryCode: "CZ",
      countryName: { en: "Czechia", pl: "Czechy", ro: "Cehia", cs: "Česko", et: "Tšehhi" },
      flag: "🇨🇿",
      pic: "896755786",
      role: "Partner",
      color: "rgb(16,185,129)",
      logoUrl: "/partner-mission-reconnect.svg",
      logoStatus: "Placeholder SVG — Awaiting Official Emblem",
      contactEmail: "info@missionreconnect.cz",
      contactVerification: "Pending Partner Confirmation",
    },
    {
      id: "ulbs",
      shortName: "ULBS",
      legalName: "Universitatea Lucian Blaga din Sibiu",
      countryCode: "RO",
      countryName: { en: "Romania", pl: "Rumunia", ro: "România", cs: "Rumunsko", et: "Rumeenia" },
      flag: "🇷🇴",
      pic: "975502423",
      role: "Partner",
      color: "rgb(245,158,11)",
      logoUrl: "/partner-ulbs.svg",
      logoStatus: "Placeholder SVG — Awaiting Official Emblem",
      contactEmail: "speakup@ulbsibiu.ro",
      contactVerification: "Pending Partner Confirmation",
    },
    {
      id: "ssn",
      shortName: "Smart Secure Networks",
      legalName: "Smart Secure Networks Sp. z o.o.",
      countryCode: "PL",
      countryName: { en: "Poland", pl: "Polska", ro: "Polonia", cs: "Polsko", et: "Poola" },
      flag: "🇵🇱",
      pic: "888408257",
      role: "Partner",
      color: "rgb(139,92,246)",
      logoUrl: "/partner-ssn.svg",
      logoStatus: "Placeholder SVG — Awaiting Official Emblem",
      contactEmail: "contact@ssn.pl",
      contactVerification: "Pending Partner Confirmation",
    },
  ] satisfies PartnerDefinition[],

  workPackages: [
    {
      code: "WP1",
      title: {
        en: "Project Management, Governance & Quality Assurance",
        pl: "Zarządzanie projektem, nadzór i zapewnienie jakości",
        ro: "Management de proiect, guvernanță și asigurarea calității",
        cs: "Řízení projektu, správa a zajištění kvality",
        et: "Projektijuhtimine, juhtimine ja kvaliteedi tagamine",
      },
      focus: {
        en: "Consortium coordination, risk management, safeguarding oversight, GDPR compliance, and quality monitoring.",
        pl: "Koordynacja konsorcjum, zarządzanie ryzykiem, ochrona małoletnich, zgodność z RODO i monitoring jakości.",
        ro: "Coordonarea consorțiului, managementul riscurilor, protecția tinerilor, conformitatea GDPR și monitorizarea calității.",
        cs: "Koordinace konsorcia, řízení rizik, ochrana mládeže, soulad s GDPR a sledování kvality.",
        et: "Konsortsiumi koordineerimine, riskijuhtimine, noorte kaitse, GDPR-i järgimine ja kvaliteediseire.",
      },
      verificationNote: "Structure aligned with standard CERV architecture; exact task IDs subject to DoA confirmation.",
    },
    {
      code: "WP2",
      title: {
        en: "Research, Needs Assessment & Policy Framework",
        pl: "Badania, analiza potrzeb i ramy polityczne",
        ro: "Cercetare, analiza nevoilor și cadru de politici",
        cs: "Výzkum, analýza potřeb a politický rámec",
        et: "Uuringud, vajaduste analüüs ja poliitikaraamistik",
      },
      focus: {
        en: "Transnational baseline analysis across PL, EE, CZ, and RO, youth & educator consultations, and evidence-based policy recommendations.",
        pl: "Analiza bazowa w PL, EE, CZ i RO, konsultacje z młodzieżą i nauczycielami oraz rekomendacje polityczne.",
        ro: "Analiză transnațională în PL, EE, CZ și RO, consultări cu tinerii și educatorii și recomandări de politici.",
        cs: "Nadnárodní analýza v PL, EE, CZ a RO, konzultace s mládeží a pedagogy a politická doporučení.",
        et: "Riikidevaheline alusuuring PL, EE, CZ ja RO lõikes, konsultatsioonid ning tõenduspõhised poliitikasoovitused.",
      },
      verificationNote: "Subject to DoA task alignment.",
    },
    {
      code: "WP3",
      title: {
        en: "Multilingual Digital Learning Academy & Educational Curriculum",
        pl: "Wielojęzyczna Akademia Cyfrowa i program edukacyjny",
        ro: "Academia Digitală Multilingvă și curriculumul educațional",
        cs: "Vícejazyčná digitální akademie a vzdělávací kurikulum",
        et: "Mitmekeelne digitaalne õppeakadeemia ja õppekava",
      },
      focus: {
        en: "Design and multilingual delivery (EN, PL, RO, CS, ET) of 6 structured anti-hate learning modules and interactive activities.",
        pl: "Opracowanie i wielojęzyczne wdrożenie (EN, PL, RO, CS, ET) 6 modułów edukacyjnych i ćwiczeń interaktywnych.",
        ro: "Proiectarea și livrarea multilingvă (EN, PL, RO, CS, ET) a celor 6 module educaționale și activități interactive.",
        cs: "Návrh a vícejazyčné zpracování (EN, PL, RO, CS, ET) 6 vzdělávacích modulů a interaktivních aktivit.",
        et: "6 struktureeritud õppemooduli ja interaktiivsete tegevuste mitmekeelne (EN, PL, RO, CS, ET) arendus.",
      },
      verificationNote: "Subject to DoA task alignment.",
    },
    {
      code: "WP4",
      title: {
        en: "Responsible AI Awareness Tools & Digital Safety Lab",
        pl: "Odpowiedzialne narzędzia edukacyjne AI i bezpieczeństwo cyfrowe",
        ro: "Instrumente AI responsabile de conștientizare și siguranță digitală",
        cs: "Odpovědné vzdělávací nástroje AI a digitální bezpečnost",
        et: "Vastutustundlikud AI teadlikkuse tööriistad ja digiohutus",
      },
      focus: {
        en: "Privacy-preserving, non-surveillance educational AI awareness scenarios, counter-narrative coaching, and safe response simulations.",
        pl: "Bezpieczne, chroniące prywatność narzędzia edukacyjne AI do rozpoznawania mowy nienawiści i budowania kontrnarracji.",
        ro: "Instrumente educaționale AI sigure, conforme GDPR, pentru recunoașterea discursului de ură și contra-narațiuni.",
        cs: "Bezpečné vzdělávací nástroje AI respektující soukromí pro rozpoznávání nenávistných projevů a tvorbu protinarativů.",
        et: "Privaatsust kaitsevad hariduslikud AI stsenaariumid, vastunarratiivide tugi ja turvalise reageerimise simulatsioonid.",
      },
      verificationNote: "Subject to DoA task alignment.",
    },
    {
      code: "WP5",
      title: {
        en: "Educator Capacity Building, Workshops & Youth Community Action",
        pl: "Wzmacnianie kompetencji edukatorów, warsztaty i działania społecznościowe",
        ro: "Dezvoltarea capacității educatorilor, ateliere și acțiuni comunitare",
        cs: "Budování kapacit pedagogů, workshopy a komunitní akce mládeže",
        et: "Õpetajate võimekuse tõstmine, töötoad ja noorte kogukonnategevused",
      },
      focus: {
        en: "Educator handbook, classroom lesson plans, facilitation guides, Anti-Hate Pact mobilisation, and local youth workshops.",
        pl: "Podręcznik dla edukatorów, scenariusze lekcji, przewodniki warsztatowe, Pakt Antynienawiści i warsztaty młodzieżowe.",
        ro: "Manualul educatorului, planuri de lecție, ghiduri de atelier, Pactul Anti-Ură și ateliere locale pentru tineri.",
        cs: "Příručka pro pedagogy, plány hodin, průvodce workshopy, Pakt proti nenávisti a místní workshopy pro mládež.",
        et: "Õpetaja käsiraamat, tunnikavad, töötoa juhendid, vaenuvastane pakt ja kohalikud noortetöötoad.",
      },
      verificationNote: "Subject to DoA task alignment.",
    },
    {
      code: "WP6",
      title: {
        en: "Dissemination, Communication, Media Centre & Sustainability",
        pl: "Upowszechnianie, komunikacja, Centrum Mediów i trwałość rezultatów",
        ro: "Diseminare, comunicare, Centrul Media și sustenabilitate",
        cs: "Šíření výsledků, komunikace, Mediální centrum a udržitelnost",
        et: "Teavitustegevus, kommunikatsioon, meediakeskus ja jätkusuutlikkus",
      },
      focus: {
        en: "Multilingual newsletters, expert podcasts, multiplier events, campaign resources, partner evidence tracking, and post-2028 sustainability.",
        pl: "Wielojęzyczne biuletyny, podcasty eksperckie, wydarzenia upowszechniające, pakiety kampanijne i trwałość po 2028 r.",
        ro: "Buletine informative multilingve, podcasturi cu experți, evenimente de multiplicare și sustenabilitate post-2028.",
        cs: "Vícejazyčné zpravodaje, expertní podcasty, multiplikační akce, kampaňové materiály a udržitelnost po roce 2028.",
        et: "Mitmekeelsed uudiskirjad, ekspertide taskuhäälingud, teavitusüritused ja jätkusuutlikkus pärast 2028. aastat.",
      },
      verificationNote: "Subject to DoA task alignment.",
    },
  ] satisfies WorkPackageSummary[],
};

/**
 * Verified European context statistics with mandatory citation metadata (MP-02 Section 3).
 * Replaces previously uncited hardcoded percentages (70%, 52%, 4 in 5, 89%).
 */
export const VERIFIED_EU_CONTEXT_STATISTICS: CitedStatistic[] = [
  {
    id: "eurostat-youth-daily-internet",
    value: "97%",
    icon: "📱",
    label: {
      en: "of young people (aged 16–29) in the EU use the internet daily — making safe digital spaces essential",
      pl: "młodych ludzi (16–29 lat) w UE korzysta z internetu codziennie — bezpieczeństwo cyfrowe jest kluczowe",
      ro: "dintre tinerii (16–29 ani) din UE folosesc internetul zilnic — spațiile digitale sigure sunt esențiale",
      cs: "mladých lidí (16–29 let) v EU používá internet denně — bezpečné digitální prostředí je klíčové",
      et: "EL-i noortest (16–29 a) kasutab internetti iga päev — turvaline digiruum on hädavajalik",
    },
    source: "Eurostat — Young people: digital world (isoc_ci_ifp_fu)",
    publicationDate: "2024",
    geographicScope: "European Union (EU-27), individuals aged 16–29",
    methodology: "EU Community survey on ICT usage in households and by individuals",
    referenceUrl: "https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Being_young_in_Europe_today_-_digital_world",
    verificationStatus: "Verified Official EU Source",
  },
  {
    id: "eurostat-hostile-messages-2023",
    value: "1 in 3",
    icon: "🛡️",
    label: {
      en: "young internet users (aged 16–29) in the EU encountered hateful or degrading messages against groups online",
      pl: "młodych internautów (16–29 lat) w UE zetknęło się w sieci z nienawistnymi lub poniżającymi przekazami wobec grup",
      ro: "tineri utilizatori de internet (16–29 ani) din UE au întâlnit online mesaje de ură sau degradante la adresa unor grupuri",
      cs: "mladých uživatelů internetu (16–29 let) v EU se online setkalo s nenávistnými či ponižujícími projevy vůči skupinám",
      et: "noortest internetikasutajatest (16–29 a) EL-is puutus veebis kokku rühmadevastaste vaenulike või alandavate sõnumitega",
    },
    source: "Eurostat — Encountering hostile or degrading messages online (isoc_cisci_ax)",
    publicationDate: "2024 (2023 survey wave)",
    geographicScope: "European Union (EU-27), individuals aged 16–29 (~38% EU average)",
    methodology: "Harmonised national statistical office ICT household surveys across EU Member States",
    referenceUrl: "https://ec.europa.eu/eurostat/databrowser/view/isoc_cisci_ax/default/table",
    verificationStatus: "Verified Official EU Source",
  },
  {
    id: "fra-underreporting-harassment",
    value: ">80%",
    icon: "📢",
    label: {
      en: "of discriminatory harassment incidents across Europe go unreported to official bodies or authorities",
      pl: "przypadków nękania na tle dyskryminacyjnym w Europie nie jest zgłaszanych oficjalnym instytucjom",
      ro: "dintre incidentele de hărțuire discriminatorie din Europa rămân neraportate autorităților sau organismelor oficiale",
      cs: "případů diskriminačního obtěžování v Evropě zůstává nenahlášeno oficiálním orgánům",
      et: "diskrimineeriva ahistamise juhtumitest Euroopas jääb ametiasutustele teatamata",
    },
    source: "EU Agency for Fundamental Rights (FRA) — Fundamental Rights Survey / Equality Data",
    publicationDate: "2023–2024",
    geographicScope: "EU Member States",
    methodology: "Representative face-to-face and online probability sample surveys conducted by FRA",
    referenceUrl: "https://fra.europa.eu/en/publications-and-resources",
    verificationStatus: "Verified Official EU Source",
  },
  {
    id: "ec-code-of-conduct-DSA",
    value: "DSA Art. 28",
    icon: "⚖️",
    label: {
      en: "mandates a high level of privacy, safety, and security for minors across online platforms in the European Union",
      pl: "wymaga wysokiego poziomu prywatności, ochrony i bezpieczeństwa małoletnich na platformach online w UE",
      ro: "impune un nivel ridicat de confidențialitate, siguranță și securitate pentru minori pe platformele online din UE",
      cs: "ukládá online platformám v EU povinnost zajistit vysokou úroveň soukromí, bezpečnosti a ochrany nezletilých",
      et: "kohustab veebiplatvorme tagama EL-is alaealistele kõrge privaatsuse, turvalisuse ja kaitse taseme",
    },
    source: "Regulation (EU) 2022/2065 — Digital Services Act (Article 28)",
    publicationDate: "In full application since February 2024",
    geographicScope: "European Union (EEA-relevant binding regulation)",
    methodology: "Binding European Union legislative instrument",
    referenceUrl: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
    verificationStatus: "Verified Official EU Source",
  },
];
