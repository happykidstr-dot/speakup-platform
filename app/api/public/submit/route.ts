import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "../../../../lib/server/aiSafety";
import { signActionToken } from "../../../../lib/server/auth";
import { sendNewsletterDoubleOptIn, sendSafeguardingAlertEmail } from "../../../../lib/server/mailer";
import { readDbAsync, syncDynamicKpis, writeDbAsync } from "../../../../lib/server/store";
import { PROJECT_SETTINGS, type SupportedLocale } from "../../../../lib/projectSettings";

function hashDedupe(raw: string): string {
  return crypto.createHash("sha256").update(raw.trim().toLowerCase()).digest("hex").slice(0, 24);
}

export async function POST(req: NextRequest) {
  const clientIpKey = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local-client";
  const rl = checkRateLimit(`pub:${clientIpKey}`, 45);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many submissions. Please wait before trying again." }, { status: 429 });
  }

  const db = await readDbAsync();
  if (db.runtimeConfig.sustainabilityArchiveMode) {
    return NextResponse.json({ error: "Platform is in read-only archive mode; new submissions are closed." }, { status: 423 });
  }

  const body = await req.json();
  const type = String(body.type || "");
  const now = new Date().toISOString();

  switch (type) {
    case "pact_signature": {
      const category = body.category === "institution" ? "institution" : body.category === "adult" ? "adult" : "youth_anonymous";
      const country = String(body.country || "").slice(0, 60).trim();
      if (!country || !body.consent) {
        return NextResponse.json({ error: "Country and consent confirmation are required." }, { status: 400 });
      }

      const safeDisplayLabel =
        category === "youth_anonymous"
          ? undefined
          : String(body.displayLabel || "").replace(/[<>]/g, "").slice(0, 80).trim() || undefined;

      const dedupSeed =
        category === "youth_anonymous"
          ? `${clientIpKey}:${now.slice(0, 10)}:youth`
          : `${safeDisplayLabel || clientIpKey}:${country}:${category}`;
      const dedupHash = hashDedupe(dedupSeed);

      if (db.pactSignatures.some((p) => p.dedupHash === dedupHash)) {
        return NextResponse.json({ ok: true, duplicateIgnored: true });
      }

      db.pactSignatures.unshift({
        id: `pact-${crypto.randomUUID().slice(0, 8)}`,
        category,
        displayLabel: safeDisplayLabel,
        country,
        dedupHash,
        status: "pending",
        createdAt: now,
      });
      syncDynamicKpis(db);
      await writeDbAsync(db);
      return NextResponse.json({ ok: true });
    }

    case "newsletter_subscribe": {
      const email = String(body.email || "").trim().toLowerCase();
      if (!email.includes("@") || !body.consent) {
        return NextResponse.json({ error: "Valid email and explicit GDPR consent are required." }, { status: 400 });
      }
      const emailHash = hashDedupe(email);
      const masked = email.replace(/^(..).*(@.*)$/, "$1***$2");
      const locale = (["en", "pl", "ro", "cs", "et"].includes(body.locale) ? body.locale : "en") as SupportedLocale;

      const existing = db.subscribers.find((s) => s.emailHash === emailHash);
      if (existing) {
        existing.status = "pending_double_opt_in";
        existing.consentAcceptedAt = now;
      } else {
        db.subscribers.unshift({
          id: `sub-${crypto.randomUUID().slice(0, 8)}`,
          emailHash,
          maskedEmail: masked,
          locale,
          topics: ["quarterly_briefing"],
          consentAcceptedAt: now,
          status: "pending_double_opt_in",
        });
      }
      await writeDbAsync(db);

      const confirmToken = signActionToken({ emailHash, locale });
      const confirmUrl = `${req.nextUrl.origin}/api/public/confirm-newsletter?token=${encodeURIComponent(confirmToken)}`;
      const mailStatus = await sendNewsletterDoubleOptIn(email, locale, confirmUrl);

      return NextResponse.json({ ok: true, doubleOptInDispatch: mailStatus.mode });
    }

    case "newsletter_unsubscribe": {
      const email = String(body.email || "").trim().toLowerCase();
      const emailHash = hashDedupe(email);
      const existing = db.subscribers.find((s) => s.emailHash === emailHash);
      if (existing) {
        existing.status = "unsubscribed";
        await writeDbAsync(db);
      }
      return NextResponse.json({ ok: true });
    }

    case "school_network": {
      const institutionName = String(body.institutionName || "").trim().slice(0, 120);
      const contactEmail = String(body.contactEmail || "").trim().slice(0, 120);
      const country = String(body.country || "").trim().slice(0, 60);
      if (!institutionName || !contactEmail.includes("@") || !country) {
        return NextResponse.json({ error: "Institution name, official email, and country are required." }, { status: 400 });
      }
      db.schoolNetwork.unshift({
        id: `sch-${crypto.randomUUID().slice(0, 8)}`,
        institutionName,
        institutionType: body.institutionType || "Secondary School",
        country,
        educatorRole: String(body.educatorRole || "Educator").slice(0, 80),
        contactEmail,
        notes: String(body.notes || "").slice(0, 500),
        status: "pending_review",
        createdAt: now,
      });
      await writeDbAsync(db);
      return NextResponse.json({ ok: true });
    }

    case "safeguarding_concern": {
      const summary = String(body.summary || "").trim().slice(0, 1000);
      if (!summary) {
        return NextResponse.json({ error: "Please describe the platform or workshop concern." }, { status: 400 });
      }
      const category = body.category || "general_safeguarding";
      const country = String(body.country || "Unspecified").slice(0, 60);

      db.safeguardingReports.unshift({
        id: `sfg-${crypto.randomUUID().slice(0, 8)}`,
        category,
        country,
        summary,
        contactEmailOptional: body.contactEmailOptional ? String(body.contactEmailOptional).slice(0, 120) : undefined,
        status: "open_restricted",
        createdAt: now,
      });
      await writeDbAsync(db);

      const officerEmail = db.runtimeConfig.safeguardingEmail || PROJECT_SETTINGS.contacts.safeguardingEmail;
      await sendSafeguardingAlertEmail(officerEmail, category, country);

      return NextResponse.json({ ok: true });
    }

    case "analytics_event": {
      const category = body.category;
      const validCats = ["page_view", "module_completion", "resource_view", "resource_download", "pact_verified", "newsletter_optin", "podcast_play"];
      if (!validCats.includes(category)) return NextResponse.json({ ok: false }, { status: 400 });

      const locale = (["en", "pl", "ro", "cs", "et"].includes(body.locale) ? body.locale : "en") as SupportedLocale;
      const today = now.slice(0, 10);
      const bucket = db.analytics.find((b) => b.date === today && b.locale === locale && b.category === category);
      if (bucket) bucket.count += 1;
      else db.analytics.push({ date: today, locale: locale, category, count: 1 });

      if (body.resourceId) {
        const resItem = db.resources.find((r) => r.id === body.resourceId);
        if (resItem) {
          if (category === "resource_view") resItem.views += 1;
          if (category === "resource_download") resItem.downloads += 1;
        }
      }

      await writeDbAsync(db);
      return NextResponse.json({ ok: true });
    }

    default:
      return NextResponse.json({ error: "Unsupported public submission type." }, { status: 400 });
  }
}
