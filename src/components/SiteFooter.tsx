import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";
import { useI18n } from "@/lib/i18n";

export function SiteFooter() {
  const { lang } = useI18n();

  const t = {
    el: {
      desc1: "Παραδοσιακό Μαγειρείο Σερρών",
      desc2: "Εθνικής Αντίστασης 33, Σέρρες 62100",
      desc3: "Τηλ: 2321 054111",
      nav: "Πλοήγηση",
      home: "Αρχική",
      menu: "Μενού",
      catering: "Catering",
      gallery: "Γκαλερί",
      contact: "Επικοινωνία",
      follow: "Ακολουθήστε μας",
      payments: "Ασφαλείς Πληρωμές",
      terms: "Όροι Χρήσης",
      privacy: "Πολιτική Απορρήτου",
    },
    en: {
      desc1: "Traditional Eatery in Serres",
      desc2: "Ethnikis Antistasis 33, Serres 62100",
      desc3: "Tel: +30 2321 054111",
      nav: "Navigation",
      home: "Home",
      menu: "Menu",
      catering: "Catering",
      gallery: "Gallery",
      contact: "Contact",
      follow: "Follow us",
      payments: "Secure Payments",
      terms: "Terms of Use",
      privacy: "Privacy Policy",
    },
    bg: {
      desc1: "Традиционен Ресторант в Серес",
      desc2: "Етникис Антистасис 33, Серес 62100",
      desc3: "Тел: +30 2321 054111",
      nav: "Навигация",
      home: "Начало",
      menu: "Меню",
      catering: "Кетъринг",
      gallery: "Галерия",
      contact: "Контакти",
      follow: "Следвайте ни",
      payments: "Сигурни плащания",
      terms: "Условия за ползване",
      privacy: "Политика за поверителност",
    },
  }[lang] || {
    desc1: "Παραδοσιακό Μαγειρείο Σερρών",
    desc2: "Εθνικής Αντίστασης 33, Σέρρες 62100",
    desc3: "Τηλ: 2321 054111",
    nav: "Πλοήγηση",
    home: "Αρχική",
    menu: "Μενού",
    catering: "Catering",
    gallery: "Γκαλερί",
    contact: "Επικοινωνία",
    follow: "Ακολουθήστε μας",
    payments: "Ασφαλείς Πληρωμές",
    terms: "Όροι Χρήσης",
    privacy: "Πολιτική Απορρήτου",
  };

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <img
            src={logo}
            alt="Όλα Κατσαρόλα Λογότυπο"
            className="h-15 w-auto opacity-90 brightness-0 invert"
          />
          <address className="mt-4 max-w-xs text-sm not-italic opacity-80">
            {t.desc1}
            <br />
            {t.desc2}
            <br />
            <a
              href="tel:+302321054111"
              className="transition-colors hover:text-primary"
            >
              {t.desc3}
            </a>
          </address>
        </div>

        <nav aria-label={t.nav} className="flex flex-col gap-2 text-sm">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest opacity-50">
            {t.nav}
          </p>
          <Link
            to="/"
            title="Αρχική Σελίδα"
            aria-label="Μετάβαση στην Αρχική Σελίδα"
            className="opacity-80 transition-colors hover:text-primary hover:opacity-100"
          >
            {t.home}
          </Link>
          <Link
            to="/menu"
            title="Δείτε το Μενού μας"
            aria-label="Μετάβαση στο Μενού"
            className="opacity-80 transition-colors hover:text-primary hover:opacity-100"
          >
            {t.menu}
          </Link>
          <Link
            to="/catering"
            title="Υπηρεσίες Catering"
            aria-label="Μετάβαση στις Υπηρεσίες Catering"
            className="opacity-80 transition-colors hover:text-primary hover:opacity-100"
          >
            {t.catering}
          </Link>
          <Link
            to="/gallery"
            title="Φωτογραφίες Εστιατορίου"
            aria-label="Μετάβαση στην Γκαλερί"
            className="opacity-80 transition-colors hover:text-primary hover:opacity-100"
          >
            {t.gallery}
          </Link>
          <Link
            to="/contact"
            title="Στοιχεία Επικοινωνίας"
            aria-label="Μετάβαση στην Επικοινωνία"
            className="opacity-80 transition-colors hover:text-primary hover:opacity-100"
          >
            {t.contact}
          </Link>
        </nav>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-widest opacity-50">
            {t.follow}
          </p>
          <div className="flex gap-3">
            <a
              href="https://www.facebook.com/olakatsarola2019?locale=el_GR"
              target="_blank"
              rel="noopener noreferrer"
              title="Επισκεφθείτε τη σελίδα μας στο Facebook"
              aria-label="Facebook Σελίδα Όλα Κατσαρόλα"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-foreground/20 transition-colors hover:border-primary hover:bg-primary"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/ola_katsarola/"
              target="_blank"
              rel="noopener noreferrer"
              title="Επισκεφθείτε τη σελίδα μας στο Instagram"
              aria-label="Instagram Σελίδα Όλα Κατσαρόλα"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-foreground/20 transition-colors hover:border-primary hover:bg-primary"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>

          {/* Διακριτικά Badges Πληρωμών */}
          <div className="mt-6" aria-label={t.payments}>
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-widest opacity-50">
              {t.payments}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-7 items-center rounded-md bg-white/95 px-2.5 shadow-sm">
                <svg className="h-3.5 w-auto" viewBox="0 0 48 16" fill="none" aria-label="Visa">
                  <text
                    x="0"
                    y="13"
                    fill="#1A1F71"
                    fontFamily="Arial, sans-serif"
                    fontWeight="900"
                    fontStyle="italic"
                    fontSize="15"
                    letterSpacing="0.5"
                  >
                    VISA
                  </text>
                </svg>
              </span>

              <span
                className="inline-flex h-7 items-center gap-1 rounded-md bg-white/95 px-2.5 shadow-sm"
                aria-label="Mastercard"
              >
                <svg className="h-4 w-auto" viewBox="0 0 32 20" fill="none">
                  <circle cx="11" cy="10" r="8" fill="#EB001B" />
                  <circle cx="21" cy="10" r="8" fill="#F79E1B" fillOpacity="0.9" />
                </svg>
                <span className="text-[10px] font-bold tracking-tight text-zinc-700">
                  mastercard
                </span>
              </span>

              <span className="inline-flex h-7 items-center rounded-md bg-white/95 px-2.5 shadow-sm">
                <span className="text-[11px] font-extrabold tracking-tight text-[#1B1464]">
                  viva<span className="text-[#00A8E8]">.com</span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs sm:flex-row">
          <p className="opacity-60">
            © {new Date().getFullYear()} ΟΛΑ ΚΑΤΣΑΡΟΛΑ
          </p>
          <div className="flex items-center gap-4 opacity-75">
            <Link
              to="/terms"
              className="transition-colors hover:text-primary hover:opacity-100"
            >
              {t.terms}
            </Link>
            <span className="opacity-40">·</span>
            <Link
              to="/privacy"
              className="transition-colors hover:text-primary hover:opacity-100"
            >
              {t.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}