/**
 * Zero-dependency standards-compliant PDF 1.4 generator for SpeakUP open educational templates.
 * Generates genuine, valid downloadable PDF documents in public/downloads/ with real byte sizes,
 * official EU CERV co-funding acknowledgement (Project 101292799), and CC BY-NC-SA 4.0 open licensing.
 */
import fs from "node:fs";
import path from "node:path";

function escapePdfText(str) {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, "-");
}

function createSinglePagePdf({ title, subtitle, lines }) {
  const streamLines = [
    "BT",
    "/F1 16 Tf",
    "50 770 Td",
    `(${escapePdfText(title)}) Tj`,
    "/F1 10 Tf",
    "0 -20 Td",
    `(${escapePdfText(subtitle)}) Tj`,
    "0 -10 Td",
    "(----------------------------------------------------------------------------------) Tj",
  ];

  for (const line of lines) {
    streamLines.push("0 -16 Td");
    streamLines.push(`(${escapePdfText(line)}) Tj`);
  }

  streamLines.push("0 -24 Td");
  streamLines.push("(Co-funded by the European Union | CERV-2025-CHAR-LITI | Project 101292799) Tj");
  streamLines.push("0 -14 Td");
  streamLines.push("(Views and opinions expressed are those of the authors only and do not necessarily) Tj");
  streamLines.push("0 -12 Td");
  streamLines.push("(reflect those of the European Union or EACEA. Open Licence: CC BY-NC-SA 4.0.) Tj");
  streamLines.push("ET");

  const contentStream = streamLines.join("\n");
  const streamLength = Buffer.byteLength(contentStream, "ascii");

  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    `5 0 obj\n<< /Length ${streamLength} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "ascii"));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, "ascii");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(pdf, "ascii");
}

const outDir = path.join(process.cwd(), "public", "downloads");
fs.mkdirSync(outDir, { recursive: true });

const docs = [
  {
    filename: "speakup-educator-lesson-plan-v2.pdf",
    title: "SpeakUP against Hate - 60-Min Educator Lesson Plan (v2.0)",
    subtitle: "WP5 Open Educational Template | Secondary & Youth Work (Ages 12-18+)",
    lines: [
      "1. Learning Objectives:",
      "   - Distinguish protected democratic opinion from group-targeted hate speech.",
      "   - Identify coded dog whistles, ironic memes, and plausible deniability.",
      "   - Practise safe bystander solidarity without escalating personal risk.",
      "2. Safeguarding Preparation (5 min):",
      "   - Establish a no-personal-disclosure classroom agreement.",
      "   - Remind learners of school safeguarding support and helpline 116 111 / 112.",
      "3. Core Activity - Anonymised Scenario Analysis (25 min):",
      "   - Pair work using SpeakUP Academy Modules 01-03 case studies.",
      "   - Discuss: Who is affected? Is an entire group reduced to a stereotype?",
      "4. Safe Response & Counter-Narrative Lab (20 min):",
      "   - Compare private peer support + DSA Art. 16 reporting vs public escalation.",
      "   - Draft one calm, human-rights-grounded alternative narrative.",
      "5. Reflection & Debrief (10 min):",
      "   - Private reflection check; zero grading or public shaming.",
    ],
  },
  {
    filename: "speakup-bystander-safety-guide-v2.pdf",
    title: "SpeakUP Safe Bystander & DSA Reporting Pocket Guide (v2.0)",
    subtitle: "WP3 / WP4 Youth Digital Safety Reference | Ages 12-25",
    lines: [
      "STEP 1 - PAUSE & PROTECT YOUR SAFETY:",
      "   - Never share your home address, school name, phone number, or minor data.",
      "   - You do not have to argue directly with hostile or coordinated troll accounts.",
      "STEP 2 - SUPPORT TARGETED PEERS PRIVATELY:",
      "   - A short message ('I saw that post, it is not okay, you are not alone') helps",
      "     reduce isolation immediately without feeding outrage algorithms.",
      "STEP 3 - USE EU DIGITAL SERVICES ACT (DSA) REPORTING TOOLS:",
      "   - Under Regulation (EU) 2022/2065 Art. 16, platforms must provide accessible",
      "     notice-and-action reporting for illegal hate speech.",
      "   - Under Art. 28, platforms must ensure high privacy and safety for minors.",
      "STEP 4 - REACH VERIFIED SUPPORT:",
      "   - Immediate danger across Europe: Call 112 (free emergency number).",
      "   - Confidential youth & child helpline across EU Member States: Call 116 111.",
      "   - National directories (PL, EE, CZ, RO): Visit /help-centre on SpeakUP.",
    ],
  },
  {
    filename: "speakup-counter-narrative-worksheet-v2.pdf",
    title: "SpeakUP Empathy & Counter-Narrative Worksheet (v2.0)",
    subtitle: "WP3 / WP5 Classroom & Youth NGO Activity Sheet (Inspired by CoE WE CAN!)",
    lines: [
      "PART A - DECONSTRUCTING PREJUDICE:",
      "   1. What stereotype or generalisation is the anonymised post relying on?",
      "   2. Is it using humour, irony, or vague 'certain people' dog whistles?",
      "   3. Who is the silent audience reading the thread?",
      "PART B - DESIGNING YOUR SAFE RESPONSE:",
      "   - Rule 1: Never repeat slurs or false myths in headlines.",
      "   - Rule 2: Address undecided bystanders with calm facts and human dignity.",
      "   - Rule 3: Focus on what our community stands FOR (inclusion & respect).",
      "PART C - DRAFTING BOX (Do not write personal names):",
      "   - Empathy-led sentence: _______________________________________________",
      "   - Verified fact / EU right reference: __________________________________",
      "   - Safety check before posting: Is it safe and non-escalatory? [ ] Yes",
    ],
  },
  {
    filename: "speakup-newsletter-issue-1-briefing.pdf",
    title: "SpeakUP against Hate - Consortium Project Briefing #1",
    subtitle: "WP6 Official Project Identity & Work Package Overview (2026-2028)",
    lines: [
      "OFFICIAL PROJECT PARAMETERS:",
      "   - Title: SpeakUP against Hate (Acronym: SpeakUP)",
      "   - Grant Agreement: 101292799 | Call: CERV-2025-CHAR-LITI",
      "   - Duration: 1 July 2026 - 30 June 2028 (24 months)",
      "   - Languages: English (en), Polish (pl), Romanian (ro), Czech (cs), Estonian (et)",
      "CONSORTIUM PARTNERS (4 Countries, 5 Organisations):",
      "   1. FUNDACJA EDUKACJI ROZWOJU I INNOWACJI FERI (Poland - Coordinator)",
      "   2. Skill Empowerment Solutions OU (Estonia)",
      "   3. Mission: Reconnect, z.s. (Czechia)",
      "   4. Universitatea Lucian Blaga din Sibiu - ULBS (Romania)",
      "   5. Smart Secure Networks Sp. z o.o. (Poland)",
      "WORK PACKAGES:",
      "   - WP1 Governance & Safeguarding | WP2 Transnational Research & Policy",
      "   - WP3 6-Module Digital Learning Academy | WP4 Guarded Responsible AI Lab",
      "   - WP5 Educator Network & Anti-Hate Pact | WP6 Dissemination & Sustainability",
    ],
  },
];

for (const d of docs) {
  const buf = createSinglePagePdf(d);
  const fullPath = path.join(outDir, d.filename);
  fs.writeFileSync(fullPath, buf);
  console.log(`Generated ${d.filename} (${buf.length} bytes)`);
}
