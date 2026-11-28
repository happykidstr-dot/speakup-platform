"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { useLanguage } from "../contexts/LanguageContext";

const NOT_FOUND_TEXT = {
  en: { title: "Page Not Found", desc: "The page you requested may have been moved or is not available. Choose one of the verified sections below." },
  pl: { title: "Nie znaleziono strony", desc: "Szukana strona mogła zostać przeniesiona lub nie jest dostępna. Wybierz jedną ze zweryfikowanych sekcji poniżej." },
  ro: { title: "Pagina nu a fost găsită", desc: "Pagina solicitată a fost mutată sau nu este disponibilă. Alegeți una dintre secțiunile verificate de mai jos." },
  cs: { title: "Stránka nenalezena", desc: "Požadovaná stránka mohla být přesunuta nebo není dostupná. Vyberte si jednu z ověřených sekcí níže." },
  et: { title: "Lehte ei leitud", desc: "Otsitud leht võib olla teisaldatud või pole saadaval. Vali üks allolevatest kinnitatud jaotistest." },
};

export default function NotFound() {
  const { locale, ext } = useLanguage();
  const copy = NOT_FOUND_TEXT[locale] || NOT_FOUND_TEXT.en;

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ minHeight: "65vh", display: "flex", alignItems: "center", padding: "4rem 0" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "600px" }}>
          <div style={{ fontSize: "4.5rem", marginBottom: "1rem" }} aria-hidden="true">🔍</div>
          <h1 style={{ fontSize: "2.35rem", marginBottom: "1rem" }}>{copy.title}</h1>
          <p style={{ color: "rgb(var(--color-text-muted))", fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "2.25rem" }}>
            {copy.desc}
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-primary btn-lg">
              🏠 {ext.nav8.home}
            </Link>
            <Link href="/learn" className="btn btn-outline btn-lg">
              📚 {ext.nav8.academy}
            </Link>
            <Link href="/resources" className="btn btn-ghost btn-lg">
              📖 {ext.nav8.resources}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
