import type { SupportedLocale, PublicationStatus } from "../projectSettings";

export type UserRole =
  | "super_admin"
  | "project_coordinator"
  | "partner_admin"
  | "wp_manager"
  | "content_editor"
  | "translator"
  | "quality_reviewer"
  | "educator"
  | "analytics_viewer";

export type PartnerId = "feri" | "skill-empowerment" | "mission-reconnect" | "ulbs" | "ssn";

export interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  partnerId: PartnerId;
  assignedLocales: SupportedLocale[];
  assignedWps: string[];
  active: boolean;
  passwordHash?: string; // Individual scrypt password hash (scrypt:<saltHex>:<hashHex>)
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorId: string;
  actorEmail: string;
  actorRole: UserRole;
  partnerId: PartnerId;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
}

/* ── MP-04: 30 Supported Dynamic Block Types ── */
export type CmsBlockType =
  | "hero_banner"
  | "rich_text"
  | "image"
  | "image_gallery"
  | "video"
  | "audio"
  | "podcast"
  | "pdf_viewer"
  | "downloadable_document"
  | "call_to_action"
  | "statistics"
  | "cards"
  | "accordion"
  | "faq"
  | "timeline"
  | "partner_logos"
  | "team_members"
  | "events"
  | "news_feed"
  | "newsletter"
  | "testimonials"
  | "quote"
  | "interactive_quiz"
  | "survey"
  | "contact_form"
  | "external_links"
  | "table"
  | "infographic"
  | "learning_module"
  | "eu_funding_acknowledgement";

export interface CmsBlock {
  id: string;
  type: CmsBlockType;
  order: number;
  visible: boolean;
  locale: SupportedLocale;
  status: PublicationStatus;
  scheduledAt?: string | null;
  a11yAlt?: string;
  a11yAriaLabel?: string;
  heading?: string;
  subheading?: string;
  body?: string;
  mediaUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
  itemsJson?: string; // Structured array items for cards/faq/timeline/quiz/table
}

export interface CmsPageRecord {
  id: string;
  contentGroupId: string;
  slug: string;
  locale: SupportedLocale;
  title: string;
  summary: string;
  status: PublicationStatus;
  scheduledAt?: string | null;
  sourceVersion: number;
  translatedFromVersion: number;
  isOutdated: boolean;
  ownerPartnerId: PartnerId;
  assignedTranslator?: string;
  reviewer?: string;
  reviewComments?: string;
  blocks: CmsBlock[];
  updatedAt: string;
  updatedBy: string;
}

export interface CmsRevision {
  id: string;
  pageId: string;
  version: number;
  status: PublicationStatus;
  savedAt: string;
  savedBy: string;
  note: string;
  snapshot: CmsPageRecord;
}

export interface GlossaryTerm {
  id: string;
  termEn: string;
  translations: Record<SupportedLocale, string>;
  category: string;
  notes: string;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  filename: string;
  folder: string;
  category: string;
  tags: string[];
  visibility: "public" | "private_wp6";
  mimeType: string;
  sizeBytes: number;
  locale: SupportedLocale;
  altText: string;
  copyrightHolder: string;
  licence: string;
  approvalStatus: PublicationStatus;
  url: string;
  uploadedBy: string;
  uploadedAt: string;
}

/* ── MP-06: Digital Learning Academy Hierarchy ── */
export type ActivityType =
  | "mcq"
  | "true_false"
  | "matching"
  | "scenario_decision"
  | "sorting"
  | "reflection";

export interface AcademyActivity {
  id: string;
  type: ActivityType;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  pairs?: { left: string; right: string }[];
  correctOrder?: string[];
  explanation: string;
  required: boolean;
}

export interface AcademyLesson {
  id: string;
  title: string;
  durationMinutes: number;
  body: string;
  caseStudy?: string;
  audioNarrationHint?: string;
  activities: AcademyActivity[];
}

export interface AcademyUnit {
  id: string;
  title: string;
  lessons: AcademyLesson[];
}

export interface AcademyModuleRecord {
  id: string; // "01".."06"
  contentGroupId: string;
  locale: SupportedLocale;
  num: string;
  title: string;
  description: string;
  targetAudience: string;
  ageGroup: string;
  estimatedMinutes: number;
  level: "beginner" | "intermediate" | "advanced";
  tag: string;
  tagColor: string;
  icon: string;
  learningObjectives: string[];
  prerequisites: string[];
  status: PublicationStatus;
  passingScorePercent: number;
  maxAssessmentAttempts: number;
  certificateEligible: boolean;
  units: AcademyUnit[];
  preTest: AcademyActivity[];
  postTest: AcademyActivity[];
  references: { label: string; url: string }[];
  updatedAt: string;
}

/* ── MP-07: Educators & Resource Library ── */
export interface ResourceItem {
  id: string;
  contentGroupId: string;
  title: string;
  description: string;
  resourceType: "PDF" | "Worksheet" | "Presentation" | "Toolkit" | "Video" | "Podcast" | "Research" | "Policy" | "External Reference";
  locale: SupportedLocale;
  targetAudience: "Youth" | "Educators" | "Schools" | "NGOs" | "Policymakers" | "All";
  ageGroup: "12–15" | "15–18" | "18–25" | "Educators/Adults" | "All Ages";
  topic: string;
  authorOrPartner: string;
  partnerId?: PartnerId;
  wpCode: string;
  publicationDate: string;
  version: string;
  licence: string;
  fileSizeLabel: string;
  accessibilityInfo: string;
  status: PublicationStatus;
  sourceUrl: string;
  isOfficialExternal: boolean;
  views: number;
  downloads: number;
}

export interface SchoolNetworkEntry {
  id: string;
  institutionName: string;
  institutionType: "Secondary School" | "University" | "Youth NGO" | "Public Body";
  country: string;
  educatorRole: string;
  contactEmail: string;
  notes: string;
  status: "pending_review" | "approved" | "archived";
  createdAt: string;
}

/* ── MP-08: WP6 Dissemination & Media Centre ── */
export interface NewsletterRecord {
  id: string;
  issueNumber: number;
  locale: SupportedLocale;
  title: string;
  summary: string;
  htmlBody: string;
  pdfUrl?: string;
  status: PublicationStatus;
  publishedAt?: string | null;
}

export interface SubscriberRecord {
  id: string;
  emailHash: string;
  maskedEmail: string;
  locale: SupportedLocale;
  topics: string[];
  consentAcceptedAt: string;
  status: "pending_double_opt_in" | "confirmed" | "unsubscribed";
}

export interface PodcastRecord {
  id: string;
  episodeNumber: number;
  locale: SupportedLocale;
  title: string;
  description: string;
  guest: string;
  host: string;
  topic: string;
  durationLabel: string;
  mediaUrl?: string;
  transcript: string;
  captionsAvailable: boolean;
  status: PublicationStatus;
  publishedAt?: string | null;
}

export interface EventRecord {
  id: string;
  locale: SupportedLocale;
  title: string;
  eventType: "Workshop" | "Webinar" | "Partner Meeting" | "Training" | "Conference" | "Campaign" | "Multiplier Event";
  visibility: "public" | "consortium_private";
  country: string;
  startDate: string;
  timezone: string;
  accessibilityInfo: string;
  description: string;
  registrationUrl?: string;
  status: PublicationStatus;
}

export interface Wp6EvidenceRecord {
  id: string;
  activityCode: string;
  partnerId: PartnerId;
  country: "PL" | "EE" | "CZ" | "RO" | "EU";
  activityDate: string;
  activityType: "Social Media" | "Newsletter" | "Podcast" | "Workshop" | "Webinar" | "Press/Media" | "Multiplier Event" | "Policy Briefing";
  wpTask: string;
  targetAudience: string;
  channel: string;
  description: string;
  publishedUrl: string;
  verifiedReach: number;
  engagementCount: number;
  participantCount: number;
  evidenceFilename?: string;
  verificationStatus: "Draft" | "Submitted" | "Verified" | "Returned";
  reviewerNote?: string;
  submittedBy: string;
  reviewedBy?: string;
  createdAt: string;
}

/* ── MP-09: Responsible AI Lab ── */
export type AiToolId =
  | "awareness"
  | "counter_narrative"
  | "safe_coach"
  | "scenario_simulator"
  | "educator_assistant"
  | "learning_tutor";

export interface AiToolSetting {
  id: AiToolId;
  name: string;
  enabled: boolean; // Kill-switch! Disabled by default until approved
  maxInputChars: number;
  rateLimitPerHour: number;
  invocations: number;
  safetyBlocks: number;
  updatedAt: string;
}

/* ── MP-10, MP-11, MP-12, MP-13 ── */
export interface PactSignatureRecord {
  id: string;
  category: "youth_anonymous" | "adult" | "institution";
  displayLabel?: string; // Never populated for youth_anonymous
  country: string;
  dedupHash: string;
  status: "pending" | "verified" | "rejected" | "archived";
  createdAt: string;
}

export interface SafeguardingSubmission {
  id: string;
  category: "platform_content" | "workshop_safety" | "accessibility_barrier" | "general_safeguarding";
  country: string;
  summary: string;
  contactEmailOptional?: string;
  status: "open_restricted" | "escalated" | "resolved";
  createdAt: string;
}

export interface ResearchRecord {
  id: string;
  title: string;
  origin: "speakup_project" | "external_academic_eu";
  authors: string;
  publicationDate: string;
  geographicScope: string;
  methodology: string;
  summary: string;
  sourceUrl: string;
  status: PublicationStatus;
}

export interface CountryHelpRecord {
  id: string;
  countryCode: "EU" | "PL" | "EE" | "CZ" | "RO";
  countryName: string;
  organisationName: string;
  serviceType: "Emergency" | "Child Helpline" | "Equality Body" | "Online Safety / Reporting";
  phoneOrShortcode?: string;
  officialUrl: string;
  lastVerifiedDate: string;
  status: PublicationStatus;
}

export interface GoodPracticeRecord {
  id: string;
  title: string;
  country: string;
  organisation: string;
  targetGroup: string;
  problemAddressed: string;
  methodology: string;
  evidenceSummary: string;
  sourceUrl: string;
  status: PublicationStatus;
}

export interface KpiIndicator {
  id: string;
  code: string;
  title: string;
  contractualSource: string;
  wpCode: string;
  targetValue: number | null; // Null until verified against DoA — never invented!
  baselineValue: number;
  actualValue: number;
  unit: string;
  calculationMethod: string;
  dataSource: string;
  responsiblePartner: PartnerId;
  frequency: "Monthly" | "Quarterly" | "Milestone" | "Final";
  verificationStatus: "Verified System Counter" | "Awaiting DoA Target Confirmation";
  updatedAt: string;
}

export interface WpMilestoneRecord {
  id: string;
  wpCode: string;
  code: string;
  title: string;
  responsiblePartner: PartnerId;
  duePeriod: string;
  progressStatus: "Planned" | "In Progress" | "Under Review" | "Completed" | "Delayed";
  riskLevel: "Low" | "Medium" | "High";
  notes: string;
}

export interface AnalyticsBucket {
  date: string; // YYYY-MM-DD
  locale: SupportedLocale;
  category: "page_view" | "module_completion" | "resource_view" | "resource_download" | "pact_verified" | "newsletter_optin" | "podcast_play";
  count: number;
}

export interface CmsDatabaseSchema {
  schemaVersion: number;
  runtimeConfig: {
    sustainabilityArchiveMode: boolean;
    allowLocalDemoLogin: boolean;
    activeOpenLicence: string;
    dpoEmail?: string;
    generalEmail?: string;
    safeguardingEmail?: string;
    partnerOverrides?: Partial<Record<PartnerId, { contactEmail?: string; logoUrl?: string; verified?: boolean }>>;
    updatedAt: string;
  };
  users: AdminUser[];
  pages: CmsPageRecord[];
  revisions: CmsRevision[];
  glossary: GlossaryTerm[];
  media: MediaAsset[];
  academyModules: AcademyModuleRecord[];
  resources: ResourceItem[];
  schoolNetwork: SchoolNetworkEntry[];
  newsletters: NewsletterRecord[];
  subscribers: SubscriberRecord[];
  podcasts: PodcastRecord[];
  events: EventRecord[];
  wp6Evidence: Wp6EvidenceRecord[];
  aiTools: AiToolSetting[];
  pactSignatures: PactSignatureRecord[];
  safeguardingReports: SafeguardingSubmission[];
  researchEntries: ResearchRecord[];
  countryHelpContacts: CountryHelpRecord[];
  goodPractices: GoodPracticeRecord[];
  kpis: KpiIndicator[];
  wpMilestones: WpMilestoneRecord[];
  analytics: AnalyticsBucket[];
  auditLogs: AuditLogEntry[];
}
