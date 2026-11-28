import type { SupportedLocale } from "../lib/projectSettings";
import type { AcademyModuleRecord } from "./server/types";

interface LocalizedModuleCopy {
  title: string;
  description: string;
  tag: string;
  objectives: [string, string, string];
  unitTitle: string;
  lesson1Title: string;
  lesson1Body: string;
  lesson1Case: string;
  tfPrompt: string;
  tfOptions: [string, string];
  tfExplanation: string;
  lesson2Title: string;
  lesson2Body: string;
  sortPrompt: string;
  sortOrder: [string, string, string];
  sortExplanation: string;
  reflectionPrompt: string;
  reflectionExplanation: string;
  postQ1: string;
  postQ1Opts: [string, string, string, string];
  postQ1Exp: string;
  postQ2: string;
  postQ2Opts: [string, string, string, string];
  postQ2Exp: string;
}

type ModuleNum = "01" | "02" | "03" | "04" | "05" | "06";

const MODULE_META_BASE: Record<
  ModuleNum,
  {
    icon: string;
    tagColor: string;
    estimatedMinutes: number;
    level: "beginner" | "intermediate" | "advanced";
    prerequisites: string[];
    passingScorePercent: number;
    tfCorrectIndex: number;
    postQ1Correct: number;
    postQ2Correct: number;
    references: { label: string; url: string }[];
  }
> = {
  "01": {
    icon: "💬",
    tagColor: "rgb(13,110,253)",
    estimatedMinutes: 20,
    level: "beginner",
    prerequisites: [],
    passingScorePercent: 50,
    tfCorrectIndex: 1,
    postQ1Correct: 1,
    postQ2Correct: 1,
    references: [
      { label: "EU Charter of Fundamental Rights (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/treaty/char_2012/oj" },
      { label: "Council of Europe — Bookmarks Manual", url: "https://www.coe.int/en/web/no-hate-campaign/bookmarks-connexions" },
    ],
  },
  "02": {
    icon: "🔍",
    tagColor: "rgb(245,158,11)",
    estimatedMinutes: 25,
    level: "beginner",
    prerequisites: ["01"],
    passingScorePercent: 50,
    tfCorrectIndex: 0,
    postQ1Correct: 1,
    postQ2Correct: 1,
    references: [
      { label: "ECRI General Policy Recommendation No. 15", url: "https://www.coe.int/en/web/european-commission-against-racism-and-intolerance/recommendation-no.15" },
    ],
  },
  "03": {
    icon: "🛡️",
    tagColor: "rgb(16,185,129)",
    estimatedMinutes: 30,
    level: "intermediate",
    prerequisites: ["01", "02"],
    passingScorePercent: 50,
    tfCorrectIndex: 1,
    postQ1Correct: 2,
    postQ2Correct: 0,
    references: [
      { label: "Better Internet for Kids (BIK+)", url: "https://better-internet-for-kids.europa.eu/" },
      { label: "Council of Europe — Bookmarks Manual", url: "https://www.coe.int/en/web/no-hate-campaign/bookmarks-connexions" },
    ],
  },
  "04": {
    icon: "📣",
    tagColor: "rgb(239,68,68)",
    estimatedMinutes: 20,
    level: "intermediate",
    prerequisites: ["01"],
    passingScorePercent: 50,
    tfCorrectIndex: 0,
    postQ1Correct: 0,
    postQ2Correct: 2,
    references: [
      { label: "EU Digital Services Act — Regulation (EU) 2022/2065", url: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj" },
      { label: "European Emergency & Child Helpline (112 / 116 111)", url: "https://digital-strategy.ec.europa.eu/en/policies/112" },
    ],
  },
  "05": {
    icon: "✏️",
    tagColor: "rgb(139,92,246)",
    estimatedMinutes: 35,
    level: "intermediate",
    prerequisites: ["01", "02"],
    passingScorePercent: 50,
    tfCorrectIndex: 1,
    postQ1Correct: 1,
    postQ2Correct: 2,
    references: [
      { label: "Council of Europe — WE CAN! Manual", url: "https://www.coe.int/en/web/no-hate-campaign/we-can-" },
    ],
  },
  "06": {
    icon: "⚖️",
    tagColor: "rgb(0,51,153)",
    estimatedMinutes: 25,
    level: "advanced",
    prerequisites: ["01"],
    passingScorePercent: 50,
    tfCorrectIndex: 0,
    postQ1Correct: 1,
    postQ2Correct: 0,
    references: [
      { label: "EU Charter of Fundamental Rights (Arts. 1, 11 & 21)", url: "https://eur-lex.europa.eu/eli/treaty/char_2012/oj" },
      { label: "Council Framework Decision 2008/913/JHA", url: "https://eur-lex.europa.eu/eli/dec_framw/2008/913/oj" },
    ],
  },
};

const EN_MODULES: Record<ModuleNum, LocalizedModuleCopy> = {
  "01": {
    title: "What is Online Hate Speech?",
    description: "Understand the human-rights definition of hate speech, its forms online, and how European frameworks balance non-discrimination with freedom of expression.",
    tag: "Foundation",
    objectives: [
      "Distinguish group-targeted hate speech from protected political or civic criticism",
      "Identify explicit, coded, visual, and coordinated forms of online hostility",
      "Understand core protections in the EU Charter of Fundamental Rights and the Digital Services Act",
    ],
    unitTitle: "Unit 1: Definitions & Fundamental Rights",
    lesson1Title: "Defining Online Hate Speech vs. Free Expression",
    lesson1Body: "Hate speech targets individuals or groups based on protected characteristics (such as ethnicity, religion, gender, sexual orientation, disability, or national origin) to promote hatred, discrimination, or violence.\n\nUnder **Article 11** and **Article 21** of the EU Charter of Fundamental Rights, democratic societies protect vigorous debate on policies and ideas while safeguarding human dignity and non-discrimination.",
    lesson1Case: "A gaming forum thread criticises a studio's pricing policy (protected opinion) versus replies blaming players of a specific nationality and calling for them to be excluded (group-targeted hostility).",
    tfPrompt: "Strong criticism of a government ministry's education budget is considered hate speech under EU frameworks.",
    tfOptions: ["True", "False"],
    tfExplanation: "False — criticising public institutions or policies is protected political expression when it does not target people based on protected characteristics.",
    lesson2Title: "Forms of Online Hostility & Safe Civic Awareness",
    lesson2Body: "Online hostility includes **explicit slurs**, **coded dog whistles**, **dehumanising memes**, and **coordinated pile-ons**.\n\nRecognising these forms early enables bystanders to support targeted peers privately and use platform notice-and-action mechanisms under the EU Digital Services Act (Articles 16 & 28).",
    sortPrompt: "Order these bystander steps from FIRST (1) to LAST (3) when encountering hostility online:",
    sortOrder: [
      "Pause and check personal safety before reacting",
      "Offer private support to the targeted peer",
      "Document non-personal context and report via platform tools",
    ],
    sortExplanation: "Personal safety comes first, followed by empathetic peer solidarity and formal reporting.",
    reflectionPrompt: "Private Reflection (stored on your device only): What makes an online community feel respectful and welcoming for everyone?",
    reflectionExplanation: "Saved privately on your browser. Never include personal names.",
    postQ1: "Which statement best characterises online hate speech?",
    postQ1Opts: [
      "Any disagreement about sports or music",
      "Communication targeting people based on protected characteristics to promote hatred, discrimination, or violence",
      "Constructive critique of a public law",
      "Asking a teacher for clarification",
    ],
    postQ1Exp: "Hate speech targets people on the basis of protected characteristics to incite or promote hatred, discrimination, or violence.",
    postQ2: "What is a 'dog whistle' in digital spaces?",
    postQ2Opts: [
      "An audio volume control",
      "Coded phrasing that looks neutral to general readers while signalling hostility to a specific audience",
      "An official EU verification badge",
      "A password manager",
    ],
    postQ2Exp: "Dog whistles use coded expressions to evade moderation and claim plausible deniability.",
  },
  "02": {
    title: "Recognising Hate Online",
    description: "Build critical media literacy to identify coded language, ironic memes, scapegoating, and contextual cues across social platforms.",
    tag: "Awareness",
    objectives: [
      "Recognise the spectrum from subtle stereotyping to explicit incitement",
      "Evaluate speaker context, satire, reporting, and plausible deniability",
      "Understand intersectional targeting across multiple identity dimensions",
    ],
    unitTitle: "Unit 1: Coded Language, Memes & Context",
    lesson1Title: "Deconstructing Dog Whistles & Plausible Deniability",
    lesson1Body: "Coded hostility relies on **plausible deniability** — using phrases like 'just asking questions' or ironic memes so the author can claim 'it was only a joke' if challenged.\n\nCritical readers ask: Does this content reduce an entire group to a threat or stereotype? Who is harmed if this narrative becomes normalised?",
    lesson1Case: "A viral meme uses exaggerated caricatures to imply a minority group is untrustworthy while adding 'relax, it is just dark humour' in the caption.",
    tfPrompt: "Checking speaker context, surrounding replies, and whether a post is educational reporting helps prevent misclassifying content.",
    tfOptions: ["True", "False"],
    tfExplanation: "True — human contextual assessment distinguishes educational reporting from targeted hostility.",
    lesson2Title: "Context & Intersectional Awareness",
    lesson2Body: "Context determines whether a term is cited in an educational news report, reclaimed by a community, or used to demean others.\n\n**Intersectionality** reminds us that individuals may face overlapping prejudice — such as xenophobia combined with gender-based harassment or disability stigma.",
    sortPrompt: "Order this critical media-literacy check from FIRST (1) to LAST (3):",
    sortOrder: [
      "Read the full context and identify who is speaking",
      "Check whether a group is reduced to a harmful stereotype",
      "Choose a proportionate, safe response or report",
    ],
    sortExplanation: "Context inspection precedes stereotype analysis and safe action.",
    reflectionPrompt: "Private Reflection: Why do ironic memes spread exclusionary stereotypes faster than plain text?",
    reflectionExplanation: "Saved privately on your browser.",
    postQ1: "Why do authors of hateful memes frequently use irony or humour?",
    postQ1Opts: [
      "To make academic citations easier",
      "To lower audience defences, increase sharing, and claim 'it was just a joke' when challenged",
      "To comply with WCAG accessibility",
      "Because platforms block all text posts",
    ],
    postQ1Exp: "Ironic framing makes exclusionary stereotypes more shareable while maintaining plausible deniability.",
    postQ2: "What does an intersectional perspective highlight when analysing online harassment?",
    postQ2Opts: [
      "Only road traffic rules",
      "That people can be targeted across multiple overlapping aspects of their identity simultaneously",
      "That context never matters",
      "That only adults use social media",
    ],
    postQ2Exp: "Intersectional awareness recognises compound targeting across ethnicity, gender, religion, disability, or other characteristics.",
  },
  "03": {
    title: "Responding Safely",
    description: "Learn evidence-based bystander solidarity, de-escalation, and emotional self-protection strategies without putting yourself at risk.",
    tag: "Skills",
    objectives: [
      "Apply the safe bystander principles (Pause, Support Privately, Distract/De-escalate, Document)",
      "Avoid feeding outrage algorithms or escalating personal risk during coordinated pile-ons",
      "Practise digital self-care and know when to involve a trusted adult or educator",
    ],
    unitTitle: "Unit 1: Safe Bystander Solidarity & De-escalation",
    lesson1Title: "Safety First: How Active Bystanders Make a Difference",
    lesson1Body: "When young people witness online hostility, silence can leave the targeted person feeling completely alone — yet jumping into an angry argument can escalate risk and boost the hateful post's algorithmic visibility.\n\n**Safe bystander solidarity** focuses first on checking in privately with the targeted peer ('I saw what happened, it is not okay, and you are not alone') and involving trusted support.",
    lesson1Case: "During a livestream chat, three accounts begin mocking a student's accent. Instead of trading insults with the trolls, classmates send supportive messages to the student and flag the accounts to moderators.",
    tfPrompt: "You must always argue directly in public comments with hostile accounts to be a good digital citizen.",
    tfOptions: ["True", "False"],
    tfExplanation: "False — personal safety comes first. Private support for the targeted person and formal reporting are often safer and avoid amplifying trolls.",
    lesson2Title: "Protecting Your Wellbeing & Avoiding Escalation",
    lesson2Body: "Repeated exposure to hateful content causes real stress. **Digital self-protection** includes muting/blocking abusive accounts, taking screen breaks, never sharing personal location/school details, and talking with a trusted teacher, parent, or helpline (`116 111`).",
    sortPrompt: "Order these safe response priorities from FIRST (1) to LAST (3):",
    sortOrder: [
      "Assess your own safety and emotional wellbeing",
      "Reach out privately to support the targeted person",
      "Mute/block hostile accounts and escalate to a trusted adult or moderator",
    ],
    sortExplanation: "Assessing safety first ensures your support is sustainable and risk-free.",
    reflectionPrompt: "Private Reflection: What supportive sentence would help a friend feel less isolated if they experienced online hostility?",
    reflectionExplanation: "Saved privately on your browser.",
    postQ1: "What is usually the safest and most impactful first action for a young bystander witnessing online hate?",
    postQ1Opts: [
      "Doxxing the sender's private address",
      "Sharing the hateful post to every group chat",
      "Checking in privately with the targeted peer and using platform reporting tools",
      "Replying with worse insults",
    ],
    postQ1Exp: "Private empathy reduces isolation immediately without amplifying the harmful post or risking retaliation.",
    postQ2: "Why does replying angrily to troll accounts often backfire on social platforms?",
    postQ2Opts: [
      "Engagement spikes can push the hateful post into more users' algorithmic feeds and escalate harassment",
      "Platforms delete all replies automatically",
      "Angry replies improve privacy settings",
      "Algorithms ignore comments completely",
    ],
    postQ2Exp: "Recommendation algorithms often treat heated reply chains as high engagement, increasing visibility.",
  },
  "04": {
    title: "Reporting & Protecting Yourself",
    description: "Master safe evidence documentation, EU Digital Services Act notice-and-action reporting rights, and national youth support helplines.",
    tag: "Action",
    objectives: [
      "Understand notice-and-action reporting under Article 16 and minor protections under Article 28 of the EU Digital Services Act",
      "Document context safely for moderators or trusted adults without redistributing illegal content",
      "Locate verified national helplines (112, 116 111) and equality bodies across PL, EE, CZ, and RO",
    ],
    unitTitle: "Unit 1: DSA Reporting Rights & Safe Documentation",
    lesson1Title: "Your Rights Under the EU Digital Services Act (Articles 16 & 28)",
    lesson1Body: "Under **Regulation (EU) 2022/2065 (Digital Services Act)**:\n• **Article 16** requires hosting platforms to provide accessible, user-friendly mechanisms to report suspected illegal hate content and receive a reasoned decision.\n• **Article 28** obliges platforms accessible to minors to ensure a high level of privacy, safety, and security.",
    lesson1Case: "A student uses a platform's illegal-content reporting form, selects the specific community-guideline/law category, includes the URL/timestamp, and receives confirmation of review.",
    tfPrompt: "Under the EU Digital Services Act, online platforms must provide accessible mechanisms allowing users to report suspected illegal hate speech.",
    tfOptions: ["True", "False"],
    tfExplanation: "True — Article 16 mandates accessible notice-and-action reporting channels across the EU.",
    lesson2Title: "Safe Documentation & Trusted Help Channels",
    lesson2Body: "When reporting severe harassment to a school safeguarding lead or national hotline, note the **platform, date/time, and URL** rather than forwarding harmful imagery to peers.\n\nRemember: In immediate danger call **112**, or call **116 111** for free confidential child and youth support across Europe.",
    sortPrompt: "Order the platform reporting workflow from FIRST (1) to LAST (3):",
    sortOrder: [
      "Open the platform's official Report / Notice-and-Action menu on the post",
      "Select the accurate harm category (hate speech / harassment) and submit",
      "Block/mute the account and inform a trusted adult or helpline if distress continues",
    ],
    sortExplanation: "Using the built-in reporting flow preserves metadata for moderators.",
    reflectionPrompt: "Private Reflection: Which trusted adults or verified services in your country could a young person contact for support?",
    reflectionExplanation: "Saved privately on your browser.",
    postQ1: "Which EU legislation establishes binding notice-and-action reporting rules (Art. 16) and online minor-protection duties (Art. 28)?",
    postQ1Opts: [
      "The EU Digital Services Act (Regulation (EU) 2022/2065)",
      "The European Fisheries Fund",
      "The Erasmus+ Grading Scale",
      "The Single Euro Payments Area",
    ],
    postQ1Exp: "The Digital Services Act (DSA) governs online intermediary notice-and-action and minor safety in the EU.",
    postQ2: "Which free harmonised phone number connects young people to confidential child helplines across EU Member States?",
    postQ2Opts: ["999 000", "800 100", "116 111 (and 112 for emergencies)", "555 123"],
    postQ2Exp: "116 111 is the EU-harmonised free child helpline number; 112 is the pan-European emergency number.",
  },
  "05": {
    title: "Creating Counter-Narratives",
    description: "Design constructive, empathy-led counter and alternative narratives inspired by the Council of Europe WE CAN! manual.",
    tag: "Creative",
    objectives: [
      "Differentiate reactive counter-narratives from proactive, values-based alternative narratives",
      "Address undecided silent bystanders using empathy, shared values, and verified facts",
      "Avoid repeating harmful myths or attacking individuals when challenging prejudice",
    ],
    unitTitle: "Unit 1: Empathy, Facts & Alternative Narratives",
    lesson1Title: "Counter-Narratives vs. Alternative Narratives (WE CAN! Model)",
    lesson1Body: "Based on the Council of Europe **WE CAN!** methodology:\n• **Counter-narratives** directly deconstruct a false or prejudiced claim using verified facts, calm questions, or constructive humour.\n• **Alternative narratives** go further by putting forward positive stories centred on human dignity, solidarity, and inclusion — setting the agenda rather than only reacting.",
    lesson1Case: "A school media club creates short spotlight stories celebrating diverse student volunteers in their town, building positive community norms instead of quoting hateful accounts.",
    tfPrompt: "Repeating a false hateful rumour in big bold headlines is the best way to debunk it.",
    tfOptions: ["True", "False"],
    tfExplanation: "False — repeating a false myth prominently can reinforce familiarity; lead with verified truth and shared human dignity instead.",
    lesson2Title: "Writing for the Silent Majority",
    lesson2Body: "Most people reading an online comment thread are **silent bystanders**, not committed extremists. Calm, respectful counter-speech shows onlookers that prejudice is not the community norm.",
    sortPrompt: "Order the steps for crafting a safe counter-narrative from FIRST (1) to LAST (3):",
    sortOrder: [
      "Define the positive human-rights value and audience (undecided bystanders)",
      "Lead with verified facts and relatable human empathy without repeating slurs",
      "Review safety and tone before sharing",
    ],
    sortExplanation: "Clarifying audience and values ensures constructive, non-escalatory communication.",
    reflectionPrompt: "Private Reflection: Draft a one-sentence positive message celebrating inclusion in your school or digital community.",
    reflectionExplanation: "Saved privately on your browser.",
    postQ1: "Who is typically the primary audience when posting constructive counter-speech in a public thread?",
    postQ1Opts: [
      "Automated spam bots",
      "Undecided bystanders and community members reading the thread silently",
      "Only platform software engineers",
      "Nobody",
    ],
    postQ1Exp: "Constructive counter-speech reassures targeted peers and prevents prejudice from appearing acceptable to silent readers.",
    postQ2: "What distinguishes an 'alternative narrative' in human-rights education?",
    postQ2Opts: [
      "Using louder insults than trolls",
      "Spreading unverified rumours",
      "Proactively sharing positive stories rooted in human dignity, empathy, and shared community values",
      "Deleting your browser history",
    ],
    postQ2Exp: "Alternative narratives build resilient, inclusive norms around what we stand FOR.",
  },
  "06": {
    title: "Digital Citizenship & Rights",
    description: "Practise ethical European digital citizenship grounded in the EU Charter of Fundamental Rights, democratic dialogue, and mutual respect.",
    tag: "Rights",
    objectives: [
      "Connect Articles 1, 11, and 21 of the EU Charter of Fundamental Rights to everyday online life",
      "Understand how Council Framework Decision 2008/913/JHA and ECRI GPR No. 15 address incitement",
      "Lead sustainable peer initiatives that uphold both free democratic expression and non-discrimination",
    ],
    unitTitle: "Unit 1: European Fundamental Rights & Civic Leadership",
    lesson1Title: "Human Dignity, Free Expression & Non-Discrimination",
    lesson1Body: "European digital citizenship rests on three interconnected pillars of the **EU Charter of Fundamental Rights**:\n• **Article 1 (Human Dignity):** Human dignity is inviolable.\n• **Article 11 (Freedom of Expression):** Protects freedom to hold opinions and impart information and ideas.\n• **Article 21 (Non-Discrimination):** Prohibits discrimination based on sex, race, ethnic or social origin, religion or belief, disability, age, or sexual orientation.\n\n**Council Framework Decision 2008/913/JHA** addresses the most serious threshold: public incitement to violence or hatred.",
    lesson1Case: "A student council adopts a Digital Respect Charter protecting open debate on school policies while prohibiting identity-based harassment in student channels.",
    tfPrompt: "In European human-rights law, freedom of expression and protection from incitement to hatred work together to keep democratic participation open to all.",
    tfOptions: ["True", "False"],
    tfExplanation: "True — preventing intimidation and incitement ensures minorities and young people are not silenced from democratic life.",
    lesson2Title: "Sustaining Respectful Digital Communities",
    lesson2Body: "Ethical digital citizens verify sources before sharing, respect privacy (especially of minors under GDPR Article 8), welcome diverse voices, and model constructive civic leadership.",
    sortPrompt: "Order these civic-leadership habits from FIRST (1) to LAST (3):",
    sortOrder: [
      "Verify facts, context, and source reliability before sharing",
      "Uphold human dignity and privacy in discussions",
      "Model inclusive norms through the SpeakUP Anti-Hate Pact commitments",
    ],
    sortExplanation: "Verification, dignity, and active civic commitment anchor responsible digital citizenship.",
    reflectionPrompt: "Private Reflection: Which of the 8 SpeakUP Anti-Hate Pact principles will you practise most actively this month?",
    reflectionExplanation: "Saved privately on your browser.",
    postQ1: "Which three articles of the EU Charter of Fundamental Rights anchor dignity, free expression, and non-discrimination?",
    postQ1Opts: [
      "Articles 90, 91, and 92",
      "Articles 1 (Human Dignity), 11 (Freedom of Expression), and 21 (Non-Discrimination)",
      "Articles 100 and 200",
      "None of the above",
    ],
    postQ1Exp: "Articles 1, 11, and 21 form the foundational human-rights triad for democratic digital spaces in the EU.",
    postQ2: "Why does combating online hate speech strengthen — rather than weaken — democratic debate?",
    postQ2Opts: [
      "Because targeted harassment and incitement drive young people and minorities out of public discussion, silencing diverse voices",
      "Because it bans all policy debates",
      "Because it replaces elections",
      "Because only one opinion is allowed",
    ],
    postQ2Exp: "Safe, non-discriminatory civic spaces ensure everyone can exercise freedom of expression without fear.",
  },
};

/* Localized titles, descriptions, tags & headers for PL, RO, CS, ET so all 5 languages have nativePublished Academy records */
const LOCALIZED_TITLES: Record<Exclude<SupportedLocale, "en">, Record<ModuleNum, { title: string; tag: string; desc: string; unitTitle: string }>> = {
  pl: {
    "01": { title: "Czym jest mowa nienawiści w sieci?", tag: "Podstawy", desc: "Poznaj definicję mowy nienawiści w ujęciu praw człowieka oraz europejskie ramy ochrony godności i wolności słowa.", unitTitle: "Rozdział 1: Definicje i prawa podstawowe" },
    "02": { title: "Rozpoznawanie nienawiści online", tag: "Świadomość", desc: "Rozwijaj krytyczną analizę mediów, aby rozpoznawać zakodowany język (dog whistles), memy i kontekst.", unitTitle: "Rozdział 1: Zakodowany język, memy i kontekst" },
    "03": { title: "Bezpieczne reagowanie", tag: "Umiejętności", desc: "Poznaj bezpieczne strategie wsparcia rówieśniczego (bystander) i ochrony dobrostanu bez eskalacji ryzyka.", unitTitle: "Rozdział 1: Bezpieczna solidarność świadków" },
    "04": { title: "Zgłaszanie i ochrona siebie", tag: "Działanie", desc: "Dowiedz się, jak bezpiecznie zgłaszać nielegalne treści zgodnie z Aktem o usługach cyfrowych (DSA art. 16 i 28) oraz gdzie szukać pomocy (112 / 116 111).", unitTitle: "Rozdział 1: Prawa zgłaszania w ramach DSA" },
    "05": { title: "Tworzenie kontrnarracji", tag: "Kreatywność", desc: "Projektuj empatyczne kontrnarracje i narracje alternatywne w oparciu o podręcznik Rady Europy WE CAN!.", unitTitle: "Rozdział 1: Empatia, fakty i narracje alternatywne" },
    "06": { title: "Obywatelstwo cyfrowe i prawa UE", tag: "Prawa", desc: "Praktykuj odpowiedzialne obywatelstwo cyfrowe oparte na Karcie praw podstawowych Unii Europejskiej.", unitTitle: "Rozdział 1: Europejskie prawa podstawowe" },
  },
  ro: {
    "01": { title: "Ce este discursul instigator la ură online?", tag: "Fundamente", desc: "Înțelege definiția bazată pe drepturile omului a discursului de ură și echilibrul european dintre nediscriminare și libertatea de exprimare.", unitTitle: "Unitatea 1: Definiții și drepturi fundamentale" },
    "02": { title: "Recunoașterea urii în mediul online", tag: "Conștientizare", desc: "Dezvoltă educația media critică pentru a identifica limbajul codificat, memele ironice și contextul.", unitTitle: "Unitatea 1: Limbaj codificat, meme și context" },
    "03": { title: "Reacția în siguranță", tag: "Abilități", desc: "Strategii sigure de solidaritate pentru martori (bystanders) și protecție emoțională fără escaladarea riscului.", unitTitle: "Unitatea 1: Solidaritate sigură și dezescaladare" },
    "04": { title: "Raportare și autoprotecție", tag: "Acțiune", desc: "Mecanismele de raportare din Regulamentul privind serviciile digitale (DSA art. 16 și 28) și liniile europene de sprijin (112 / 116 111).", unitTitle: "Unitatea 1: Drepturi de raportare DSA" },
    "05": { title: "Crearea contra-narațiunilor", tag: "Creativitate", desc: "Construiește contra-narațiuni empatice și narațiuni alternative inspirate de manualul WE CAN! al Consiliului Europei.", unitTitle: "Unitatea 1: Empatie, fapte și narațiuni alternative" },
    "06": { title: "Cetățenie digitală și drepturi UE", tag: "Drepturi", desc: "Practică cetățenia digitală etică întemeiată pe Carta drepturilor fundamentale a Uniunii Europene.", unitTitle: "Unitatea 1: Drepturi fundamentale europene" },
  },
  cs: {
    "01": { title: "Co jsou nenávistné projevy online?", tag: "Základy", desc: "Porozumějte lidskoprávní definici nenávistných projevů a evropské rovnováze mezi zákazem diskriminace a svobodou projevu.", unitTitle: "Lekce 1: Definice a základní práva" },
    "02": { title: "Rozpoznávání nenávisti online", tag: "Povědomí", desc: "Rozvíjejte kritickou mediální gramotnost k rozpoznání kódovaného jazyka, ironických memů a kontextu.", unitTitle: "Lekce 1: Kódovaný jazyk, memy a kontext" },
    "03": { title: "Bezpečná reakce", tag: "Dovednosti", desc: "Bezpečné strategie podpory ze strany přihlížejících (bystanders) a péče o vlastní bezpečí bez eskalace rizika.", unitTitle: "Lekce 1: Bezpečná solidarita přihlížejících" },
    "04": { title: "Nahlašování a vlastní ochrana", tag: "Akce", desc: "Postupy nahlašování podle aktu o digitálních službách (DSA čl. 16 a 28) a ověřené linky pomoci (112 / 116 111).", unitTitle: "Lekce 1: Práva nahlašování podle DSA" },
    "05": { title: "Tvorba protinarativů", tag: "Kreativita", desc: "Navrhujte empatické protinarativy a alternativní narativy podle metodiky Rady Evropy WE CAN!.", unitTitle: "Lekce 1: Empatie, fakta a alternativní narativy" },
    "06": { title: "Digitální občanství a práva EU", tag: "Práva", desc: "Praktikujte etické digitální občanství opřené o Listinu základních práv Evropské unie.", unitTitle: "Lekce 1: Evropská základní práva" },
  },
  et: {
    "01": { title: "Mis on veebipõhine vaenukõne?", tag: "Alused", desc: "Mõista vaenukõne inimõigustepõhist määratlust ning Euroopa raamistikke mittediskrimineerimise ja sõnavabaduse tasakaalustamisel.", unitTitle: "1. osa: Mõisted ja põhiõigused" },
    "02": { title: "Vaenu äratundmine veebis", tag: "Teadlikkus", desc: "Arenda kriitilist meediapädevust varjatud keelekasutuse (dog whistles), irooniliste meemide ja konteksti märkamiseks.", unitTitle: "1. osa: Varjatud keel, meemid ja kontekst" },
    "03": { title: "Turvaline reageerimine", tag: "Oskused", desc: "Tõenduspõhised kõrvalseisja (bystander) toetusstrateegiad ja enesehoid ilma ohtu suurendamata.", unitTitle: "1. osa: Turvaline kõrvalseisja solidaarsus" },
    "04": { title: "Teavitamine ja enesekaitse", tag: "Tegevus", desc: "Ebaseaduslikust sisust teavitamine EL-i digiteenuste määruse (DSA art 16 ja 28) alusel ning abiliinid (112 / 116 111).", unitTitle: "1. osa: DSA teavitamisõigused" },
    "05": { title: "Vastunarratiivide loomine", tag: "Loovus", desc: "Kujunda empaatilisi vastu- ja alternatiivnarratiive Euroopa Nõukogu WE CAN! käsiraamatu eeskujul.", unitTitle: "1. osa: Empaatia, faktid ja alternatiivnarratiivid" },
    "06": { title: "Digikodanikuks olemine ja EL-i õigused", tag: "Õigused", desc: "Rakenda eetilist digikodaniku pädevust EL-i põhiõiguste harta väärtuste toel.", unitTitle: "1. osa: Euroopa põhiõigused" },
  },
};

export function buildAllAcademyModules(now = "2026-11-28T19:00:00.000Z"): AcademyModuleRecord[] {
  const locales: SupportedLocale[] = ["en", "pl", "ro", "cs", "et"];
  const nums: ModuleNum[] = ["01", "02", "03", "04", "05", "06"];
  const records: AcademyModuleRecord[] = [];

  for (const locale of locales) {
    for (const num of nums) {
      const base = MODULE_META_BASE[num];
      const en = EN_MODULES[num];
      const locMeta = locale === "en" ? null : LOCALIZED_TITLES[locale][num];

      records.push({
        id: `mod-${num}-${locale}`,
        contentGroupId: `cg-mod-${num}`,
        locale,
        num,
        title: locMeta ? locMeta.title : en.title,
        description: locMeta ? locMeta.desc : en.description,
        targetAudience: "Youth & Educators",
        ageGroup: "12–25",
        estimatedMinutes: base.estimatedMinutes,
        level: base.level,
        tag: locMeta ? locMeta.tag : en.tag,
        tagColor: base.tagColor,
        icon: base.icon,
        learningObjectives: [...en.objectives],
        prerequisites: [...base.prerequisites],
        status: "Published",
        passingScorePercent: base.passingScorePercent,
        maxAssessmentAttempts: 5,
        certificateEligible: true,
        units: [
          {
            id: `u-${num}-1-${locale}`,
            title: locMeta ? locMeta.unitTitle : en.unitTitle,
            lessons: [
              {
                id: `l-${num}-1-${locale}`,
                title: en.lesson1Title,
                durationMinutes: Math.floor(base.estimatedMinutes / 2),
                body: en.lesson1Body,
                caseStudy: en.lesson1Case,
                activities: [
                  {
                    id: `act-${num}-tf-${locale}`,
                    type: "true_false",
                    prompt: en.tfPrompt,
                    options: [...en.tfOptions],
                    correctIndex: base.tfCorrectIndex,
                    explanation: en.tfExplanation,
                    required: true,
                  },
                ],
              },
              {
                id: `l-${num}-2-${locale}`,
                title: en.lesson2Title,
                durationMinutes: Math.ceil(base.estimatedMinutes / 2),
                body: en.lesson2Body,
                activities: [
                  {
                    id: `act-${num}-sort-${locale}`,
                    type: "sorting",
                    prompt: en.sortPrompt,
                    correctOrder: [...en.sortOrder],
                    explanation: en.sortExplanation,
                    required: true,
                  },
                  {
                    id: `act-${num}-ref-${locale}`,
                    type: "reflection",
                    prompt: en.reflectionPrompt,
                    explanation: en.reflectionExplanation,
                    required: false,
                  },
                ],
              },
            ],
          },
        ],
        preTest:
          num === "01"
            ? [
                {
                  id: `pre-01-${locale}`,
                  type: "mcq",
                  prompt: "Pre-Check: Which EU regulation requires online platforms to ensure a high level of privacy, safety, and security for minors?",
                  options: ["Digital Services Act (Article 28)", "Schengen Border Code", "Common Agricultural Policy", "Erasmus+ Mobility Charter"],
                  correctIndex: 0,
                  explanation: "Article 28 of the EU Digital Services Act (Regulation (EU) 2022/2065) specifically protects minors online.",
                  required: false,
                },
              ]
            : [],
        postTest: [
          {
            id: `post-${num}-1-${locale}`,
            type: "mcq",
            prompt: en.postQ1,
            options: [...en.postQ1Opts],
            correctIndex: base.postQ1Correct,
            explanation: en.postQ1Exp,
            required: true,
          },
          {
            id: `post-${num}-2-${locale}`,
            type: "scenario_decision",
            prompt: en.postQ2,
            options: [...en.postQ2Opts],
            correctIndex: base.postQ2Correct,
            explanation: en.postQ2Exp,
            required: true,
          },
        ],
        references: [...base.references],
        updatedAt: now,
      });
    }
  }

  return records;
}
