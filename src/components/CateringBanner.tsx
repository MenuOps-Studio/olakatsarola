import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Utensils } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const cateringImageModules = import.meta.glob<{ default: string }>(
  "@/assets/catering/*.{jpeg,jpg,png,webp}",
  { eager: true }
);
const firstCateringImg = Object.values(cateringImageModules)[0]?.default;

export function CateringBanner({
  variant = "compact",
}: {
  variant?: "home" | "compact";
}) {
  const { lang } = useI18n();

  const content = {
    el: {
      sub: "ΥΠΗΡΕΣΙΕΣ CATERING",
      homeTitle: "Φέρνουμε τις γεύσεις μας στη δική σας εκδήλωση.",
      homeDesc:
        "Αναλαμβάνουμε γάμους, βαπτίσεις, πάρτι, εταιρικά γεύματα και κάθε είδους εκδήλωση με φρεσκομαγειρεμένα πιάτα στα μέτρα σας.",
      compactTitle: "Οργανώνετε κάποια εκδήλωση;",
      compactDesc:
        "Αναλαμβάνουμε catering για γάμους, βαπτίσεις, πάρτι & εταιρικά events στις Σέρρες.",
      btn: "Δείτε τις Υπηρεσίες Catering",
    },
    en: {
      sub: "CATERING SERVICES",
      homeTitle: "Bringing our homemade flavors to your event.",
      homeDesc:
        "We cater weddings, baptisms, parties, corporate lunches, and all kinds of events with freshly cooked dishes tailored to your needs.",
      compactTitle: "Planning an event?",
      compactDesc:
        "We offer catering for weddings, baptisms, parties & corporate events in Serres.",
      btn: "Explore Catering Services",
    },
    bg: {
      sub: "КЕТЪРИНГ УСЛУГИ",
      homeTitle: "Домашни вкусове за вашето събитие.",
      homeDesc:
        "Поемаме сватби, кръщенета, партита, бизнес обяди и всякакви събития с прясно приготвени ястия.",
      compactTitle: "Планирате събитие?",
      compactDesc:
        "Предлагаме кетъринг за сватби, кръщенета, партита и фирмени събития в Серес.",
      btn: "Вижте кетъринг услугите",
    },
  };

  const t = content[lang as keyof typeof content] || content.el;

  if (variant === "home") {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:grid md:grid-cols-2 md:items-center">
          <div className="p-8 md:p-12 lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {t.sub}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
              {t.homeTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {t.homeDesc}
            </p>
            <div className="mt-8">
              <Link to="/catering">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-soft"
                >
                  {t.btn} <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>
            </div>
          </div>

          <div className="relative h-64 w-full bg-muted md:h-full md:min-h-[360px]">
            {firstCateringImg ? (
              <img
                src={firstCateringImg}
                alt="Υπηρεσίες Catering Όλα Κατσαρόλα Σέρρες"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-ink text-ink-foreground/40">
                <Utensils className="h-16 w-16" />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:flex md:items-center md:justify-between md:gap-6 md:p-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          {t.sub}
        </p>
        <h3 className="mt-1.5 text-xl font-bold text-ink md:text-2xl">
          {t.compactTitle}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{t.compactDesc}</p>
      </div>
      <div className="mt-5 shrink-0 md:mt-0">
        <Link to="/catering">
          <motion.span
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-ink-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {t.btn} <ArrowRight className="h-4 w-4" />
          </motion.span>
        </Link>
      </div>
    </div>
  );
}