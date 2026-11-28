import { NextRequest, NextResponse } from "next/server";
import { verifyActionToken } from "../../../../lib/server/auth";
import { readDbAsync, writeDbAsync } from "../../../../lib/server/store";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const payload = verifyActionToken(token);
  if (!payload?.emailHash) {
    return NextResponse.json({ error: "Invalid or expired confirmation link." }, { status: 400 });
  }

  const db = await readDbAsync();
  const subscriber = db.subscribers.find((s) => s.emailHash === payload.emailHash);
  if (!subscriber) {
    return NextResponse.json({ error: "Subscription record not found." }, { status: 404 });
  }

  subscriber.status = "confirmed";
  const today = new Date().toISOString().slice(0, 10);
  const bucket = db.analytics.find(
    (b) => b.date === today && b.locale === subscriber.locale && b.category === "newsletter_optin"
  );
  if (bucket) bucket.count += 1;
  else db.analytics.push({ date: today, locale: subscriber.locale, category: "newsletter_optin", count: 1 });

  await writeDbAsync(db);
  return NextResponse.redirect(new URL("/news?confirmed=1#newsletter", req.url));
}
