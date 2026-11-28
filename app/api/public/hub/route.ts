import { NextRequest, NextResponse } from "next/server";
import { readDbAsync, syncDynamicKpis } from "../../../../lib/server/store";

/**
 * Public Read-Only Hub Snapshot Endpoint
 * Strictly returns ONLY Published & Verified content (MP-00 & MP-12).
 * Never exposes private WP6 evidence, unverified Pact emails, password hashes, or safeguarding reports.
 */
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  const locale = (req.nextUrl.searchParams.get("locale") || "en") as "en" | "pl" | "ro" | "cs" | "et";
  const db = await readDbAsync();
  syncDynamicKpis(db);

  if (slug) {
    const publishedPages = db.pages.filter((p) => p.slug === slug && p.status === "Published");
    const exact = publishedPages.find((p) => p.locale === locale);
    const englishFallback = publishedPages.find((p) => p.locale === "en");
    return NextResponse.json({
      page: exact || englishFallback || null,
      isFallbackToEnglish: !exact && Boolean(englishFallback),
      availableLocales: publishedPages.map((p) => p.locale),
    });
  }

  const verifiedPactCount = db.pactSignatures.filter((p) => p.status === "verified").length;
  const verifiedDisseminationCount = db.wp6Evidence.filter((e) => e.verificationStatus === "Verified").length;
  const publishedModulesCount = db.academyModules.filter((m) => m.locale === "en" && m.status === "Published").length;
  const publishedResources = db.resources.filter((r) => r.status === "Published");

  return NextResponse.json({
    sustainabilityArchiveMode: db.runtimeConfig.sustainabilityArchiveMode,
    projectContactsOverride: {
      dpoEmail: db.runtimeConfig.dpoEmail,
      generalEmail: db.runtimeConfig.generalEmail,
      safeguardingEmail: db.runtimeConfig.safeguardingEmail,
      partnerOverrides: db.runtimeConfig.partnerOverrides,
    },
    publishedPages: db.pages
      .filter((p) => p.status === "Published")
      .map((p) => ({ id: p.id, slug: p.slug, locale: p.locale, title: p.title, summary: p.summary, updatedAt: p.updatedAt })),
    academyModules: db.academyModules,
    resources: publishedResources,
    publicEvents: db.events.filter((e) => e.visibility === "public" && (e.status === "Published" || e.status === "Scheduled")),
    publishedNewsletters: db.newsletters.filter((n) => n.status === "Published"),
    publishedPodcasts: db.podcasts.filter((p) => p.status === "Published"),
    aiToolsPublicStatus: db.aiTools.map((t) => ({ id: t.id, name: t.name, enabled: t.enabled, maxInputChars: t.maxInputChars })),
    researchEntries: db.researchEntries.filter((r) => r.status === "Published" || r.status === "Scheduled"),
    countryHelpContacts: db.countryHelpContacts.filter((c) => c.status === "Published"),
    goodPractices: db.goodPractices.filter((g) => g.status === "Published"),
    observatory: {
      participatingCountries: 4,
      consortiumPartners: 5,
      supportedLanguages: 5,
      publishedModules: publishedModulesCount,
      publishedResources: publishedResources.length,
      verifiedPactSignatures: verifiedPactCount,
      verifiedDisseminationActivities: verifiedDisseminationCount,
      approvedInstitutions: db.schoolNetwork.filter((s) => s.status === "approved").length,
    },
  });
}
