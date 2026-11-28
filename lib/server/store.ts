import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getDatabase } from "@netlify/database";
import { buildAllAcademyModules } from "../curriculumData";
import type { CmsDatabaseSchema, AuditLogEntry, UserRole, PartnerId } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "cms-db.json");

function createInitialSeed(): CmsDatabaseSchema {
  const now = "2026-11-28T16:00:00.000Z";
  return {
    schemaVersion: 1,
    runtimeConfig: {
      sustainabilityArchiveMode: false,
      allowLocalDemoLogin: process.env.NODE_ENV !== "production",
      activeOpenLicence: "CC BY-NC-SA 4.0",
      updatedAt: now,
    },
    users: [
      { id: "u-super", email: "admin@speakupagainsthate.eu", displayName: "System Super Admin", role: "super_admin", partnerId: "feri", assignedLocales: ["en", "pl", "ro", "cs", "et"], assignedWps: ["WP1", "WP2", "WP3", "WP4", "WP5", "WP6"], active: true },
      { id: "u-coord", email: "coordinator@feri.org.pl", displayName: "FERI Project Coordinator", role: "project_coordinator", partnerId: "feri", assignedLocales: ["en", "pl"], assignedWps: ["WP1", "WP6"], active: true },
      { id: "u-ee", email: "partner@skillempowerment.eu", displayName: "Skill Empowerment Admin (EE)", role: "partner_admin", partnerId: "skill-empowerment", assignedLocales: ["en", "et"], assignedWps: ["WP3", "WP6"], active: true },
      { id: "u-cz", email: "partner@missionreconnect.cz", displayName: "Mission: Reconnect WP Manager (CZ)", role: "wp_manager", partnerId: "mission-reconnect", assignedLocales: ["en", "cs"], assignedWps: ["WP5", "WP6"], active: true },
      { id: "u-ro", email: "research@ulbsibiu.ro", displayName: "ULBS Quality Reviewer (RO)", role: "quality_reviewer", partnerId: "ulbs", assignedLocales: ["en", "ro"], assignedWps: ["WP2", "WP6"], active: true },
      { id: "u-ssn", email: "editor@ssn.pl", displayName: "SSN Technical Content Editor (PL)", role: "content_editor", partnerId: "ssn", assignedLocales: ["en", "pl"], assignedWps: ["WP4", "WP6"], active: true },
      { id: "u-trans", email: "translator@speakupagainsthate.eu", displayName: "Consortium Linguist", role: "translator", partnerId: "ulbs", assignedLocales: ["en", "ro", "cs", "et", "pl"], assignedWps: ["WP3", "WP6"], active: true },
      { id: "u-edu", email: "educator@speakupagainsthate.eu", displayName: "Pilot Educator Lead", role: "educator", partnerId: "mission-reconnect", assignedLocales: ["en", "cs"], assignedWps: ["WP5"], active: true },
      { id: "u-analytics", email: "observatory@speakupagainsthate.eu", displayName: "Impact Observatory Viewer", role: "analytics_viewer", partnerId: "feri", assignedLocales: ["en"], assignedWps: ["WP1", "WP6"], active: true },
    ],
    pages: [
      {
        id: "page-campaign-hub-en",
        contentGroupId: "cg-campaign-welcome",
        slug: "digital-respect-guide",
        locale: "en",
        title: "Standing Up for Digital Respect in Everyday Spaces",
        summary: "Dynamic block-built reference page demonstrating SpeakUP Admin Studio publishing, accessibility metadata, and multilingual version tracking.",
        status: "Published",
        sourceVersion: 1,
        translatedFromVersion: 1,
        isOutdated: false,
        ownerPartnerId: "feri",
        assignedTranslator: "translator@speakupagainsthate.eu",
        reviewer: "research@ulbsibiu.ro",
        blocks: [
          {
            id: "blk-1",
            type: "hero_banner",
            order: 1,
            visible: true,
            locale: "en",
            status: "Published",
            a11yAriaLabel: "Digital respect overview banner",
            heading: "Words Matter: Building Respectful Online Communities",
            subheading: "A practical block-based guide managed directly through SpeakUP Admin Studio without source-code edits.",
            ctaLabel: "Explore Learning Academy",
            ctaHref: "/learn",
          },
          {
            id: "blk-2",
            type: "rich_text",
            order: 2,
            visible: true,
            locale: "en",
            status: "Published",
            heading: "Three Principles for Safe Bystander Solidarity",
            body: "1. Prioritise personal safety and never share identifying details of minors.\n2. Support targeted peers privately so nobody faces online hostility alone.\n3. Use platform notice-and-action tools under the EU Digital Services Act and challenge stereotypes with calm, factual counter-narratives.",
          },
          {
            id: "blk-3",
            type: "eu_funding_acknowledgement",
            order: 3,
            visible: true,
            locale: "en",
            status: "Published",
            heading: "Co-funded by the European Union",
            body: "CERV Programme (CERV-2025-CHAR-LITI) · Project 101292799",
          },
        ],
        updatedAt: now,
        updatedBy: "coordinator@feri.org.pl",
      },
      {
        id: "page-campaign-hub-pl",
        contentGroupId: "cg-campaign-welcome",
        slug: "digital-respect-guide",
        locale: "pl",
        title: "Szacunek Cyfrowy w Codziennych Przestrzeniach Online",
        summary: "Strona referencyjna zbudowana z dynamicznych bloków w SpeakUP Admin Studio.",
        status: "Translation Required",
        sourceVersion: 1,
        translatedFromVersion: 1,
        isOutdated: false,
        ownerPartnerId: "feri",
        assignedTranslator: "translator@speakupagainsthate.eu",
        blocks: [
          {
            id: "blk-pl-1",
            type: "hero_banner",
            order: 1,
            visible: true,
            locale: "pl",
            status: "Draft",
            heading: "Słowa mają znaczenie: Budowanie bezpiecznych społeczności online",
            subheading: "Przewodnik zarządzany bezpośrednio z poziomu SpeakUP Admin Studio.",
            ctaLabel: "Przejdź do Akademii",
            ctaHref: "/learn",
          },
        ],
        updatedAt: now,
        updatedBy: "coordinator@feri.org.pl",
      },
    ],
    revisions: [],
    glossary: [
      {
        id: "gl-1",
        termEn: "Hate speech",
        translations: { en: "Hate speech", pl: "Mowa nienawiści", ro: "Discurs de ură", cs: "Nenávistné projevy", et: "Vaenukõne" },
        category: "Core Legal & Educational",
        notes: "Align with ECRI GPR No. 15 and Council Framework Decision 2008/913/JHA.",
        updatedAt: now,
      },
      {
        id: "gl-2",
        termEn: "Counter-narrative",
        translations: { en: "Counter-narrative", pl: "Kontrnarracja", ro: "Contra-narațiune", cs: "Protinarativ", et: "Vastunarratiiv" },
        category: "Pedagogy",
        notes: "Align with Council of Europe WE CAN! manual terminology.",
        updatedAt: now,
      },
      {
        id: "gl-3",
        termEn: "Child safeguarding",
        translations: { en: "Child safeguarding", pl: "Ochrona małoletnich", ro: "Protecția copilului", cs: "Ochrana dětí a mládeže", et: "Laste ja noorte kaitse" },
        category: "Safeguarding & Trust",
        notes: "Covers preventive safety-by-design for ages 12–18.",
        updatedAt: now,
      },
    ],
    media: [
      {
        id: "med-1",
        filename: "speakup-logo.svg",
        folder: "brand",
        category: "Brand Identity",
        tags: ["logo", "official"],
        visibility: "public",
        mimeType: "image/svg+xml",
        sizeBytes: 2480,
        locale: "en",
        altText: "SpeakUP against Hate official speech-bubble emblem",
        copyrightHolder: "SpeakUP Consortium",
        licence: "All Rights Reserved (Project Trademark)",
        approvalStatus: "Published",
        url: "/speakup-logo.svg",
        uploadedBy: "coordinator@feri.org.pl",
        uploadedAt: now,
      },
      {
        id: "med-2",
        filename: "eu-cofunded-logo.svg",
        folder: "eu-visibility",
        category: "EU Emblem",
        tags: ["EU", "CERV", "co-funded"],
        visibility: "public",
        mimeType: "image/svg+xml",
        sizeBytes: 1920,
        locale: "en",
        altText: "Co-funded by the European Union emblem",
        copyrightHolder: "European Union",
        licence: "EU Official Emblem Rules",
        approvalStatus: "Published",
        url: "/eu-cofunded-logo.svg",
        uploadedBy: "coordinator@feri.org.pl",
        uploadedAt: now,
      },
    ],
    academyModules: buildAllAcademyModules(now),
    resources: [
      {
        id: "res-speakup-lesson-plan-pdf",
        contentGroupId: "cg-res-lesson-plan",
        title: "SpeakUP 60-Minute Classroom Lesson Plan & Safeguarding Checklist (v2.0)",
        description: "Open-licensed classroom facilitation guide and youth safeguarding checklist aligned with SpeakUP Academy Modules 01–06.",
        resourceType: "PDF",
        locale: "en",
        targetAudience: "Educators",
        ageGroup: "Educators/Adults",
        topic: "Classroom Facilitation",
        authorOrPartner: "SpeakUP Consortium (WP5)",
        partnerId: "feri",
        wpCode: "WP5",
        publicationDate: "2026-11-28",
        version: "2.0",
        licence: "CC BY-NC-SA 4.0",
        fileSizeLabel: "PDF (~2 KB)",
        accessibilityInfo: "Searchable text PDF + HTML Lesson Player",
        status: "Published",
        sourceUrl: "/downloads/speakup-educator-lesson-plan-v2.pdf",
        isOfficialExternal: false,
        views: 0,
        downloads: 0,
      },
      {
        id: "res-speakup-bystander-pdf",
        contentGroupId: "cg-res-bystander",
        title: "SpeakUP Safe Bystander & DSA Art. 16/28 Pocket Guide (v2.0)",
        description: "Youth-friendly 4-step bystander safety card and EU Digital Services Act reporting reference.",
        resourceType: "PDF",
        locale: "en",
        targetAudience: "Youth",
        ageGroup: "12–15",
        topic: "Safe Bystander Action",
        authorOrPartner: "SpeakUP Consortium (WP3/WP4)",
        partnerId: "skill-empowerment",
        wpCode: "WP3",
        publicationDate: "2026-11-28",
        version: "2.0",
        licence: "CC BY-NC-SA 4.0",
        fileSizeLabel: "PDF (~2 KB)",
        accessibilityInfo: "Searchable text PDF",
        status: "Published",
        sourceUrl: "/downloads/speakup-bystander-safety-guide-v2.pdf",
        isOfficialExternal: false,
        views: 0,
        downloads: 0,
      },
      {
        id: "res-speakup-worksheet-pdf",
        contentGroupId: "cg-res-worksheet",
        title: "SpeakUP Empathy & Counter-Narrative Workshop Worksheet (v2.0)",
        description: "Printable classroom and youth-NGO worksheet inspired by the Council of Europe WE CAN! framework.",
        resourceType: "Worksheet",
        locale: "en",
        targetAudience: "Educators",
        ageGroup: "15–18",
        topic: "Counter-Narratives",
        authorOrPartner: "SpeakUP Consortium (WP3/WP5)",
        partnerId: "mission-reconnect",
        wpCode: "WP5",
        publicationDate: "2026-11-28",
        version: "2.0",
        licence: "CC BY-NC-SA 4.0",
        fileSizeLabel: "PDF (~2 KB)",
        accessibilityInfo: "Searchable text PDF",
        status: "Published",
        sourceUrl: "/downloads/speakup-counter-narrative-worksheet-v2.pdf",
        isOfficialExternal: false,
        views: 0,
        downloads: 0,
      },
      {
        id: "res-coe-bookmarks",
        contentGroupId: "cg-res-bookmarks",
        title: "Bookmarks — Manual for Combating Hate Speech Online through Human Rights Education",
        description: "Council of Europe curriculum manual with 24 classroom and youth-work activities for ages 13–18.",
        resourceType: "External Reference",
        locale: "en",
        targetAudience: "Educators",
        ageGroup: "12–15",
        topic: "Human Rights Education",
        authorOrPartner: "Council of Europe",
        wpCode: "External Reference",
        publicationDate: "2020 (Revised)",
        version: "2nd Ed.",
        licence: "Council of Europe Educational Use",
        fileSizeLabel: "Official Web & PDF",
        accessibilityInfo: "Structured HTML & tagged PDF editions across partner languages",
        status: "Published",
        sourceUrl: "https://www.coe.int/en/web/no-hate-campaign/bookmarks-connexions",
        isOfficialExternal: true,
        views: 0,
        downloads: 0,
      },
      {
        id: "res-coe-wecan",
        contentGroupId: "cg-res-wecan",
        title: "WE CAN! Taking Action against Hate Speech through Counter and Alternative Narratives",
        description: "Practical manual on designing human-rights-based counter-narratives and communication campaigns.",
        resourceType: "External Reference",
        locale: "en",
        targetAudience: "NGOs",
        ageGroup: "15–18",
        topic: "Counter-Narratives",
        authorOrPartner: "Council of Europe",
        wpCode: "External Reference",
        publicationDate: "2017",
        version: "1.0",
        licence: "Council of Europe Educational Use",
        fileSizeLabel: "Official Web & PDF",
        accessibilityInfo: "Available in multiple European languages",
        status: "Published",
        sourceUrl: "https://www.coe.int/en/web/no-hate-campaign/we-can-",
        isOfficialExternal: true,
        views: 0,
        downloads: 0,
      },
      {
        id: "res-dsa-reg",
        contentGroupId: "cg-res-dsa",
        title: "EU Digital Services Act — Regulation (EU) 2022/2065 (Articles 16 & 28)",
        description: "Primary EU legislation on notice-and-action reporting for illegal content and online protection of minors.",
        resourceType: "Policy",
        locale: "en",
        targetAudience: "Policymakers",
        ageGroup: "All Ages",
        topic: "EU Digital Rights",
        authorOrPartner: "European Union (EUR-Lex)",
        wpCode: "External Reference",
        publicationDate: "2022",
        version: "OJ L 277",
        licence: "EUR-Lex Reuse Policy",
        fileSizeLabel: "EUR-Lex HTML/PDF",
        accessibilityInfo: "Available in all 24 official EU languages",
        status: "Published",
        sourceUrl: "https://eur-lex.europa.eu/eli/reg/2022/2065/oj",
        isOfficialExternal: true,
        views: 0,
        downloads: 0,
      },
      {
        id: "res-speakup-handbook-draft",
        contentGroupId: "cg-res-handbook",
        title: "SpeakUP Educator Handbook & Classroom Safeguarding Guide",
        description: "Planned consortium handbook supporting secondary teachers and youth workers across PL, EE, CZ, and RO.",
        resourceType: "Toolkit",
        locale: "en",
        targetAudience: "Educators",
        ageGroup: "Educators/Adults",
        topic: "Classroom Facilitation",
        authorOrPartner: "SpeakUP Consortium",
        partnerId: "feri",
        wpCode: "WP5",
        publicationDate: "Scheduled",
        version: "0.1-draft",
        licence: "CC BY-NC-SA 4.0",
        fileSizeLabel: "In Preparation",
        accessibilityInfo: "Target WCAG 2.2 AA tagged PDF + HTML",
        status: "Draft",
        sourceUrl: "/educators",
        isOfficialExternal: false,
        views: 0,
        downloads: 0,
      },
    ],
    schoolNetwork: [],
    newsletters: [
      {
        id: "nl-issue-1-en",
        issueNumber: 1,
        locale: "en",
        title: "SpeakUP Consortium Project Briefing #1 (Official Overview & Work Packages)",
        summary: "Inaugural project identity, 4-country consortium structure, and WP1–WP6 overview (Grant Agreement 101292799).",
        htmlBody: "<p>Welcome to the inaugural consortium briefing of SpeakUP against Hate (CERV Project 101292799).</p>",
        pdfUrl: "/downloads/speakup-newsletter-issue-1-briefing.pdf",
        status: "Published",
        publishedAt: now,
      },
    ],
    subscribers: [],
    podcasts: [
      {
        id: "pod-ep-1-en",
        episodeNumber: 1,
        locale: "en",
        title: "SpeakUP Expert Podcast — Episode #1 (Infrastructure & Transcript Slot Ready)",
        description: "Prepared WP6 podcast episode slot with accessible audio/video player and multilingual transcript container. Unpublished until recording approval.",
        guest: "TBA — Consortium Expert Speaker",
        host: "SpeakUP WP6 Dissemination Team",
        topic: "Understanding Coded Online Hate & Youth Digital Resilience",
        durationLabel: "TBA",
        transcript: "Full verified transcript will be published alongside Episode #1.",
        captionsAvailable: true,
        status: "Draft",
        publishedAt: null,
      },
    ],
    events: [
      {
        id: "evt-kickoff-prep",
        locale: "en",
        title: "Consortium Coordination & WP6 Communication Setup",
        eventType: "Partner Meeting",
        visibility: "consortium_private",
        country: "Poland / Online",
        startDate: "2026-07-15",
        timezone: "Europe/Warsaw",
        accessibilityInfo: "Internal consortium governance session",
        description: "Consortium coordination alignment across FERI, Skill Empowerment, Mission: Reconnect, ULBS, and Smart Secure Networks.",
        status: "Scheduled",
      },
    ],
    wp6Evidence: [],
    aiTools: [
      { id: "awareness", name: "Tool A: Hate Speech Awareness Coach", enabled: false, maxInputChars: 500, rateLimitPerHour: 30, invocations: 0, safetyBlocks: 0, updatedAt: now },
      { id: "counter_narrative", name: "Tool B: Counter-Narrative Coach", enabled: false, maxInputChars: 500, rateLimitPerHour: 25, invocations: 0, safetyBlocks: 0, updatedAt: now },
      { id: "safe_coach", name: "Tool C: Safe Response Coach", enabled: false, maxInputChars: 500, rateLimitPerHour: 30, invocations: 0, safetyBlocks: 0, updatedAt: now },
      { id: "scenario_simulator", name: "Tool D: Scenario Consequence Reflection", enabled: false, maxInputChars: 500, rateLimitPerHour: 30, invocations: 0, safetyBlocks: 0, updatedAt: now },
      { id: "educator_assistant", name: "Tool E: Educator Lesson Prompt Assistant", enabled: false, maxInputChars: 600, rateLimitPerHour: 25, invocations: 0, safetyBlocks: 0, updatedAt: now },
      { id: "learning_tutor", name: "Tool F: SpeakUP Knowledge-Base Study Tutor", enabled: false, maxInputChars: 500, rateLimitPerHour: 30, invocations: 0, safetyBlocks: 0, updatedAt: now },
    ],
    pactSignatures: [],
    safeguardingReports: [],
    researchEntries: [
      {
        id: "res-entry-fra",
        title: "Online Content Moderation — Current Challenges in Detecting Hate Speech",
        origin: "external_academic_eu",
        authors: "European Union Agency for Fundamental Rights (FRA)",
        publicationDate: "2023",
        geographicScope: "European Union",
        methodology: "Qualitative & legal comparative analysis of automated moderation and fundamental rights safeguards",
        summary: "Examines bias, context sensitivity, and fundamental-rights safeguards when addressing online hate speech across Europe.",
        sourceUrl: "https://fra.europa.eu/en/publication/2023/online-content-moderation",
        status: "Published",
      },
      {
        id: "res-entry-wp2-needs",
        title: "SpeakUP Transnational Needs Analysis (PL, EE, CZ, RO)",
        origin: "speakup_project",
        authors: "ULBS & SpeakUP WP2 Consortium Partners",
        publicationDate: "Scheduled (WP2)",
        geographicScope: "Poland, Estonia, Czechia, Romania",
        methodology: "Mixed-methods youth & educator baseline consultation",
        summary: "Planned WP2 empirical study mapping educational needs of youth and teachers in countering online hate speech.",
        sourceUrl: "/about#work-packages",
        status: "Scheduled",
      },
    ],
    countryHelpContacts: [
      {
        id: "help-eu-112",
        countryCode: "EU",
        countryName: "European Union (All Member States)",
        organisationName: "European Emergency Number (112) & European Child Helpline (116 111)",
        serviceType: "Emergency",
        phoneOrShortcode: "112 / 116 111",
        officialUrl: "https://digital-strategy.ec.europa.eu/en/policies/112",
        lastVerifiedDate: "2026-11-28",
        status: "Published",
      },
      {
        id: "help-pl-rpo",
        countryCode: "PL",
        countryName: "Poland",
        organisationName: "Biuro Rzecznika Praw Obywatelskich (Commissioner for Human Rights — Equality Body) & 116 111 Telefon Zaufania",
        serviceType: "Equality Body",
        phoneOrShortcode: "116 111",
        officialUrl: "https://bip.brpo.gov.pl/en",
        lastVerifiedDate: "2026-11-28",
        status: "Published",
      },
      {
        id: "help-ee-lasteabi",
        countryCode: "EE",
        countryName: "Estonia",
        organisationName: "Lasteabi (Estonian Child Helpline) & Gender Equality and Equal Treatment Commissioner",
        serviceType: "Child Helpline",
        phoneOrShortcode: "116 111",
        officialUrl: "https://www.lasteabi.ee/en",
        lastVerifiedDate: "2026-11-28",
        status: "Published",
      },
      {
        id: "help-cz-ombudsman",
        countryCode: "CZ",
        countryName: "Czechia",
        organisationName: "Veřejný ochránce práv (Public Defender of Rights) & Linka bezpečí",
        serviceType: "Equality Body",
        phoneOrShortcode: "116 111",
        officialUrl: "https://www.ochrance.cz/en/",
        lastVerifiedDate: "2026-11-28",
        status: "Published",
      },
      {
        id: "help-ro-cncd",
        countryCode: "RO",
        countryName: "Romania",
        organisationName: "Consiliul Național pentru Combaterea Discriminării (CNCD) & Telefonul Copilului",
        serviceType: "Equality Body",
        phoneOrShortcode: "116 111",
        officialUrl: "https://www.cncd.ro/",
        lastVerifiedDate: "2026-11-28",
        status: "Published",
      },
    ],
    goodPractices: [
      {
        id: "gp-coe-no-hate",
        title: "Council of Europe No Hate Speech Youth Campaign Pedagogical Framework",
        country: "Pan-European",
        organisation: "Council of Europe Youth Department",
        targetGroup: "Young people aged 13–30 & Youth Educators",
        problemAddressed: "Normalisation of online hate speech and lack of youth-accessible human-rights counter-speech tools",
        methodology: "Peer-to-peer human rights education using the Bookmarks and WE CAN! manuals",
        evidenceSummary: "Adopted across 40+ national campaign committees and translated into 20+ languages.",
        sourceUrl: "https://www.coe.int/en/web/no-hate-campaign",
        status: "Published",
      },
    ],
    kpis: [
      {
        id: "kpi-modules-published",
        code: "KPI-WP3-01",
        title: "Approved Learning Modules Published",
        contractualSource: "CERV DoA — WP3 (Target subject to DoA verification)",
        wpCode: "WP3",
        targetValue: 6,
        baselineValue: 0,
        actualValue: 2,
        unit: "modules (EN reference)",
        calculationMethod: "Count of Academy modules with status === 'Published'",
        dataSource: "CMS Academy Module Registry",
        responsiblePartner: "skill-empowerment",
        frequency: "Quarterly",
        verificationStatus: "Verified System Counter",
        updatedAt: now,
      },
      {
        id: "kpi-wp6-evidence",
        code: "KPI-WP6-01",
        title: "Verified Partner Dissemination Activities",
        contractualSource: "CERV DoA — WP6 (Contractual target awaiting DoA input)",
        wpCode: "WP6",
        targetValue: null,
        baselineValue: 0,
        actualValue: 0,
        unit: "verified activities",
        calculationMethod: "Count of WP6 Evidence Register items with verificationStatus === 'Verified'",
        dataSource: "Private WP6 Dissemination Evidence Register",
        responsiblePartner: "feri",
        frequency: "Monthly",
        verificationStatus: "Awaiting DoA Target Confirmation",
        updatedAt: now,
      },
      {
        id: "kpi-pact-verified",
        code: "KPI-WP5-01",
        title: "Verified Anti-Hate Pact Participations",
        contractualSource: "CERV DoA — WP5 (Contractual target awaiting DoA input)",
        wpCode: "WP5",
        targetValue: null,
        baselineValue: 0,
        actualValue: 0,
        unit: "verified non-duplicate records",
        calculationMethod: "Count of deduplicated Pact records with status === 'verified'",
        dataSource: "Moderated Community Pact Store",
        responsiblePartner: "mission-reconnect",
        frequency: "Monthly",
        verificationStatus: "Awaiting DoA Target Confirmation",
        updatedAt: now,
      },
    ],
    wpMilestones: [
      { id: "ms-wp1", wpCode: "WP1", code: "M1.1", title: "Project Governance, Quality & Safeguarding Setup", responsiblePartner: "feri", duePeriod: "M1–M3", progressStatus: "In Progress", riskLevel: "Low", notes: "Central V2 governance & safeguarding registers active." },
      { id: "ms-wp2", wpCode: "WP2", code: "M2.1", title: "Transnational Needs Analysis & Curriculum Blueprint", responsiblePartner: "ulbs", duePeriod: "M4–M6", progressStatus: "Planned", riskLevel: "Low", notes: "Awaiting field research cycle." },
      { id: "ms-wp3", wpCode: "WP3", code: "M3.1", title: "Multilingual Digital Learning Academy (6 Modules × 5 Languages)", responsiblePartner: "skill-empowerment", duePeriod: "M7–M12", progressStatus: "In Progress", riskLevel: "Low", notes: "Academy engine ready; Modules 01–02 EN preview active." },
      { id: "ms-wp4", wpCode: "WP4", code: "M4.1", title: "Responsible AI Awareness Tools & Safety Validation", responsiblePartner: "ssn", duePeriod: "M7–M14", progressStatus: "In Progress", riskLevel: "Medium", notes: "Backend AI safety gateway & kill-switches implemented; kept disabled until formal sign-off." },
      { id: "ms-wp5", wpCode: "WP5", code: "M5.1", title: "Educator Resource Packs & Anti-Hate Pact Mobilisation", responsiblePartner: "mission-reconnect", duePeriod: "M10–M20", progressStatus: "Planned", riskLevel: "Low", notes: "Resource Library & minor-safe Pact infrastructure active." },
      { id: "ms-wp6", wpCode: "WP6", code: "M6.1", title: "Newsletter #1, Podcast #1 & Partner Dissemination Register", responsiblePartner: "feri", duePeriod: "M3–M24", progressStatus: "In Progress", riskLevel: "Low", notes: "WP6 Evidence Register, CSV exports, Newsletter #1 & Podcast #1 templates ready." },
    ],
    analytics: [],
    auditLogs: [
      {
        id: "aud-init",
        timestamp: now,
        actorId: "system",
        actorEmail: "system@speakupagainsthate.eu",
        actorRole: "super_admin",
        partnerId: "feri",
        action: "SYSTEM_SEED_INITIALISED",
        entityType: "database",
        entityId: "schema-v1",
        summary: "Initialised clean SpeakUP V2 CMS store with zero fabricated statistics or unverified outputs.",
      },
    ],
  };
}

function hasNetlifyDatabase(): boolean {
  return Boolean(process.env.NETLIFY_DB_URL);
}

export function readDb(): CmsDatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const seed = createInitialSeed();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), "utf8");
      return seed;
    }
    const raw = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(raw) as CmsDatabaseSchema;
  } catch {
    return createInitialSeed();
  }
}

export function writeDb(db: CmsDatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmpFile, DB_FILE);
}

/**
 * Cloud-First Persistent Reader:
 * Uses Netlify Database (PostgreSQL via @netlify/database) automatically whenever NETLIFY_DB_URL is set,
 * falling back cleanly to atomic local JSON storage during local development.
 */
export async function readDbAsync(): Promise<CmsDatabaseSchema> {
  if (hasNetlifyDatabase()) {
    try {
      const pg = getDatabase();
      const rows = await pg.sql<{ payload: CmsDatabaseSchema }>`
        SELECT payload FROM speakup_cms_state WHERE id = ${"singleton"} LIMIT 1
      `;
      if (rows.length > 0 && rows[0].payload) {
        return rows[0].payload;
      }
      const seed = createInitialSeed();
      await pg.sql`
        INSERT INTO speakup_cms_state (id, schema_version, payload, updated_at)
        VALUES (${"singleton"}, ${2}, ${JSON.stringify(seed)}::jsonb, NOW())
        ON CONFLICT (id) DO NOTHING
      `;
      return seed;
    } catch (err) {
      console.error("[SpeakUP DB] Postgres read failed; using fallback store:", err);
      return readDb();
    }
  }
  return readDb();
}

export async function writeDbAsync(db: CmsDatabaseSchema): Promise<void> {
  if (hasNetlifyDatabase()) {
    const pg = getDatabase();
    await pg.sql`
      INSERT INTO speakup_cms_state (id, schema_version, payload, updated_at)
      VALUES (${"singleton"}, ${2}, ${JSON.stringify(db)}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE SET
        schema_version = EXCLUDED.schema_version,
        payload = EXCLUDED.payload,
        updated_at = NOW()
    `;
    const latestAudit = db.auditLogs[0];
    if (latestAudit) {
      await pg.sql`
        INSERT INTO speakup_audit_log_index (id, created_at, actor_email, actor_role, partner_id, action, entity_type, entity_id, summary)
        VALUES (
          ${latestAudit.id},
          ${latestAudit.timestamp}::timestamptz,
          ${latestAudit.actorEmail},
          ${latestAudit.actorRole},
          ${latestAudit.partnerId},
          ${latestAudit.action},
          ${latestAudit.entityType},
          ${latestAudit.entityId},
          ${latestAudit.summary}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
    return;
  }
  writeDb(db);
}

export function appendAuditLog(
  db: CmsDatabaseSchema,
  actor: { userId: string; email: string; role: UserRole; partnerId: PartnerId },
  action: string,
  entityType: string,
  entityId: string,
  summary: string
): void {
  const entry: AuditLogEntry = {
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    timestamp: new Date().toISOString(),
    actorId: actor.userId,
    actorEmail: actor.email,
    actorRole: actor.role,
    partnerId: actor.partnerId,
    action,
    entityType,
    entityId,
    summary,
  };
  db.auditLogs.unshift(entry);
  if (db.auditLogs.length > 500) {
    db.auditLogs = db.auditLogs.slice(0, 500);
  }
}

/** Recalculate live system KPI actuals strictly from verified records */
export function syncDynamicKpis(db: CmsDatabaseSchema): void {
  const publishedModules = db.academyModules.filter((m) => m.locale === "en" && m.status === "Published").length;
  const verifiedEvidence = db.wp6Evidence.filter((e) => e.verificationStatus === "Verified").length;
  const verifiedPact = db.pactSignatures.filter((p) => p.status === "verified").length;

  for (const kpi of db.kpis) {
    if (kpi.id === "kpi-modules-published") kpi.actualValue = publishedModules;
    if (kpi.id === "kpi-wp6-evidence") kpi.actualValue = verifiedEvidence;
    if (kpi.id === "kpi-pact-verified") kpi.actualValue = verifiedPact;
    kpi.updatedAt = new Date().toISOString();
  }
}
