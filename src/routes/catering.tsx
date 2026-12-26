import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Phone,
  Heart,
  PartyPopper,
  Briefcase,
  Landmark,
  Info,
  UtensilsCrossed,
  CalendarClock,
  Camera,
  X,
  Clock,
  Check,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const cateringImageModules = import.meta.glob<{ default: string }>(
  "@/assets/catering/*.{jpeg,jpg,png,webp}",
  { eager: true }
);

const cateringImages = Object.entries(cateringImageModules)
  .map(([path, mod]) => ({
    url: mod.default,
    filename: path.split("/").pop() || "",
  }))
  .sort((a, b) =>
    a.filename.localeCompare(b.filename, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  )
  .map((img) => img.url);

export const Route = createFileRoute("/catering")({
  head: () => ({
    meta: [
      { title: "Υπηρεσίες Catering στις Σέρρες | Όλα Κατσαρόλα" },
      {
        name: "description",
        content:
          "Catering από το μαγειρείο Όλα Κατσαρόλα στις Σέρρες για γάμους, βαπτίσεις, πάρτι, εταιρικές και πολιτιστικές εκδηλώσεις. Καλέστε στο 23210 54111.",
      },
      { property: "og:title", content: "Υπηρεσίες Catering | Όλα Κατσαρόλα Σέρρες" },
      {
        property: "og:description",
        content:
          "Φρεσκομαγειρεμένα πιάτα για κάθε εκδήλωση στις Σέρρες. Επικοινωνήστε μαζί μας για προσφορά.",
      },
      { property: "og:url", content: "https://olakatsarola.gr/catering" },
    ],
    links: [{ rel: "canonical", href: "https://olakatsarola.gr/catering" }],
  }),
  component: CateringPage,
});

function CateringPage() {
  const { lang } = useI18n();
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [mobileOpenCategory, setMobileOpenCategory] = useState<number | null>(null);

  const content = {
    el: {
      heroSub: "ΥΠΗΡΕΣΙΕΣ CATERING ΣΤΙΣ ΣΕΡΡΕΣ",
      heroTitle: "Σπιτική κουζίνα σε κάθε ξεχωριστή σας στιγμή.",
      heroDesc:
        "Αναλαμβάνουμε τη γευστική επιμέλεια μικρών και μεγάλων εκδηλώσεων με φρεσκομαγειρεμένα πιάτα, αγνά υλικά και μενού προσαρμοσμένο στις ανάγκες σας.",
      callBtn: "Κλήση για Προσφορά · 2321 054111",
      servicesSub: "ΤΙ ΑΝΑΛΑΜΒΑΝΟΥΜΕ",
      servicesTitle: "Εκδηλώσεις που καλύπτουμε",
      servicesHint: "Επιλέξτε κατηγορία για να δείτε τις υπηρεσίες μας",
      askQuote: "Ζητήστε προσφορά για αυτή την κατηγορία",
      customCategoryTitle: "Δεν βρίσκετε την κατηγορία σας;",
      customCategorySub: "Επικοινωνήστε μαζί μας · 2321 054111",
      categories: [
        {
          num: "01",
          icon: Heart,
          title: "Οικογενειακές Στιγμές",
          desc: "Ζεστές, αυθεντικές γεύσεις για τις πιο σημαντικές οικογενειακές σας ημέρες, μαγειρεμένες με φροντίδα σαν στο σπίτι.",
          items: [
            "Δεξιώσεις Γάμου",
            "Βαπτίσεις",
            "Gender Reveal",
            "Ορκωμοσίες & Αποφοιτήσεις",
            "Εορταστικά & Εποχικά Τραπέζια",
          ],
        },
        {
          num: "02",
          icon: PartyPopper,
          title: "Πάρτι & Ιδιωτικά Events",
          desc: "Πλούσιες επιλογές φαγητού για κάθε γιορτή, ώστε εσείς να απολαμβάνετε τους καλεσμένους σας χωρίς άγχος στην κουζίνα.",
          items: [
            "Πάρτι Γενεθλίων & Επετείων",
            "Παιδικά Πάρτι",
            "Ιδιωτικά Πάρτι",
            "Bachelor & Bachelorette Parties",
          ],
        },
        {
          num: "03",
          icon: Briefcase,
          title: "Εταιρικές & Επαγγελματικές",
          desc: "Συνέπεια, ποιότητα και επαγγελματική παρουσίαση για κάθε εταιρική συνάντηση, εγκαίνια ή επαγγελματικό γεύμα.",
          items: [
            "Επαγγελματικά Γεύματα & Office Catering",
            "Εταιρικά Πάρτι & Κοπές Πίτας",
            "Συνέδρια, Ημερίδες & Σεμινάρια",
            "Εγκαίνια Καταστημάτων & Γραφείων",
            "Press Events",
          ],
        },
        {
          num: "04",
          icon: Landmark,
          title: "Δημόσιες & Πολιτιστικές",
          desc: "Οργανωμένη κάλυψη για μεγάλες συγκεντρώσεις, συλλόγους και εκδηλώσεις φορέων σε όλο τον νομό Σερρών.",
          items: [
            "Εκδηλώσεις Δήμων, Συλλόγων & Αθλητικών Φορέων",
            "Πολιτιστικές Εκδηλώσεις & Εκθέσεις",
          ],
        },
      ],
      gallerySub: "ΣΤΙΓΜΕΣ ΑΠΟ ΔΕΞΙΩΣΕΙΣ",
      galleryTitle: "Εικόνες από το Catering μας",
      infoSub: "ΧΡΗΣΙΜΕΣ ΠΛΗΡΟΦΟΡΙΕΣ",
      infoTitle: "Τι χρειάζεται να γνωρίζετε",
      infoCards: [
        {
          icon: Info,
          title: "Χωρίς υπηρεσία σερβιτόρου",
          desc: "Η υπηρεσία μας αφορά αποκλειστικά την προετοιμασία και παράδοση/παραλαβή του φαγητού. Δεν παρέχεται προσωπικό σερβιρίσματος.",
        },
        {
          icon: UtensilsCrossed,
          title: "Μενού στα μέτρα σας",
          desc: "Διαμορφώνουμε μαζί τις επιλογές πιάτων και τις ποσότητες ανάλογα με τον αριθμό των καλεσμένων και το budget σας.",
        },
        {
          icon: CalendarClock,
          title: "Έγκαιρη συνεννόηση",
          desc: "Επικοινωνήστε μαζί μας εγκαίρως για να δεσμεύσουμε την ημερομηνία σας και να οργανώσουμε κάθε λεπτομέρεια.",
        },
      ],
      ctaTitle: "Σχεδιάζετε κάποια εκδήλωση;",
      ctaDesc:
        "Καλέστε μας για να συζητήσουμε τις ανάγκες σας, να σχεδιάσουμε το μενού και να σας δώσουμε προσφορά.",
      ctaHours: "Δευτέρα – Σάββατο, 11:00 – 17:00",
    },
    en: {
      heroSub: "CATERING SERVICES IN SERRES",
      heroTitle: "Homemade cuisine for every special occasion.",
      heroDesc:
        "We cater small and large events with freshly cooked Greek dishes, pure local ingredients, and a menu tailored to your guests.",
      callBtn: "Call for a Quote · 2321 054111",
      servicesSub: "WHAT WE COVER",
      servicesTitle: "Events we cater",
      servicesHint: "Select a category to explore our services",
      askQuote: "Request a quote for this category",
      customCategoryTitle: "Can't find your category?",
      customCategorySub: "Contact us · 2321 054111",
      categories: [
        {
          num: "01",
          icon: Heart,
          title: "Family Celebrations",
          desc: "Warm, authentic homemade flavors for your most meaningful family milestones.",
          items: [
            "Wedding Receptions",
            "Baptisms",
            "Gender Reveal",
            "Graduations",
            "Holiday & Seasonal Tables",
          ],
        },
        {
          num: "02",
          icon: PartyPopper,
          title: "Parties & Private Events",
          desc: "Generous dishes for every celebration so you can enjoy your guests stress-free.",
          items: [
            "Birthday & Anniversary Parties",
            "Kids' Parties",
            "Private Parties",
            "Bachelor & Bachelorette Parties",
          ],
        },
        {
          num: "03",
          icon: Briefcase,
          title: "Corporate & Business",
          desc: "Punctuality, quality, and clean presentation for every corporate gathering or office lunch.",
          items: [
            "Business Lunches & Office Catering",
            "Corporate Parties & New Year's Cake",
            "Conferences & Seminars",
            "Store & Office Openings",
            "Press Events",
          ],
        },
        {
          num: "04",
          icon: Landmark,
          title: "Public & Cultural",
          desc: "Reliable catering for large gatherings, clubs, and public events across Serres.",
          items: [
            "Municipal, Club & Sports Events",
            "Cultural Events & Exhibitions",
          ],
        },
      ],
      gallerySub: "EVENT MOMENTS",
      galleryTitle: "Photos from our Catering",
      infoSub: "GOOD TO KNOW",
      infoTitle: "Important details",
      infoCards: [
        {
          icon: Info,
          title: "No waiter service provided",
          desc: "Our catering covers food preparation and delivery or pickup only. Serving staff / waiters are not provided.",
        },
        {
          icon: UtensilsCrossed,
          title: "Custom menu planning",
          desc: "We tailor dishes and portions together based on your guest count and budget.",
        },
        {
          icon: CalendarClock,
          title: "Book in advance",
          desc: "Reach out ahead of time so we can reserve your date and organize every detail.",
        },
      ],
      ctaTitle: "Planning an event?",
      ctaDesc:
        "Give us a call to discuss your event, customize your menu, and get a quote.",
      ctaHours: "Monday – Saturday, 11:00 – 17:00",
    },
    bg: {
      heroSub: "КЕТЪРИНГ УСЛУГИ В СЕРЕС",
      heroTitle: "Домашна кухня за всеки ваш специален повод.",
      heroDesc:
        "Поемаме кетъринга за малки и големи събития с прясно приготвени ястия и меню, съобразено с вашите нужди.",
      callBtn: "Обадете се за оферта · 2321 054111",
      servicesSub: "КАКВО ПОЕМАМЕ",
      servicesTitle: "Събития, които обслужваме",
      servicesHint: "Изберете категория, за да видите услугите ни",
      askQuote: "Поискайте оферта за тази категория",
      customCategoryTitle: "Не намирате вашата категория?",
      customCategorySub: "Свържете се с нас · 2321 054111",
      categories: [
        {
          num: "01",
          icon: Heart,
          title: "Семейни поводи",
          desc: "Автентични домашни вкусове за най-важните ви семейни празници.",
          items: [
            "Сватбени тържества",
            "Кръщенета",
            "Gender Reveal",
            "Дипломирания",
            "Празнични трапези",
          ],
        },
        {
          num: "02",
          icon: PartyPopper,
          title: "Партита и частни събития",
          desc: "Богат избор от ястия за всеки празник, за да се насладите на гостите си без грижи.",
          items: [
            "Рождени дни и годишнини",
            "Детски партита",
            "Частни партита",
            "Момински и ергенски партита",
          ],
        },
        {
          num: "03",
          icon: Briefcase,
          title: "Корпоративни събития",
          desc: "Точност, качество и отлично представяне за всяка бизнес среща или фирмено събитие.",
          items: [
            "Бизнес обяди и офис кетъринг",
            "Фирмени партита",
            "Конференции и семинари",
            "Откривания на магазини и офиси",
            "Прес събития",
          ],
        },
        {
          num: "04",
          icon: Landmark,
          title: "Обществени и културни",
          desc: "Организирано обслужване за големи събирания, клубове и обществени събития.",
          items: [
            "Общински, клубни и спортни събития",
            "Културни събития и изложби",
          ],
        },
      ],
      gallerySub: "МОМЕНТИ ОТ СЪБИТИЯ",
      galleryTitle: "Снимки от нашия кетъринг",
      infoSub: "ПОЛЕЗНА ИНФОРМАЦИЯ",
      infoTitle: "Какво трябва да знаете",
      infoCards: [
        {
          icon: Info,
          title: "Без обслужване от сервитьори",
          desc: "Услугата включва приготвяне и доставка/вземане на храната. Не се предоставят сервитьори.",
        },
        {
          icon: UtensilsCrossed,
          title: "Меню по ваш избор",
          desc: "Заедно подбираме ястията и количествата според броя на гостите и бюджета ви.",
        },
        {
          icon: CalendarClock,
          title: "Предварителна заявка",
          desc: "Свържете се с нас навреме, за да запазим вашата дата.",
        },
      ],
      ctaTitle: "Планирате събитие?",
      ctaDesc:
        "Обадете ни се, за да обсъдим детайлите и да изготвим оферта за вашето меню.",
      ctaHours: "Понеделник – Събота, 11:00 – 17:00",
    },
  };

  const t = content[lang as keyof typeof content] || content.el;
  const currentCat = t.categories[activeCategory] ?? t.categories[0];

  if (!currentCat) return null;

  const CurrentIcon = currentCat.icon;

  const fade = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.5 },
  };

  const heroImage = cateringImages[0];

  const eventCountLabel =
    lang === "en"
      ? "event types"
      : lang === "bg"
      ? "вида събития"
      : "είδη εκδηλώσεων";

  return (
    <div className="bg-background">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden border-b border-border/60">
        {heroImage && (
          <>
            <img
              src={heroImage}
              alt="Catering Όλα Κατσαρόλα Σέρρες"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="hero-overlay absolute inset-0 -z-10" />
          </>
        )}

        <div
          className={`mx-auto max-w-6xl px-4 ${
            heroImage
              ? "py-24 md:py-36 text-ink-foreground"
              : "py-16 md:py-24 text-ink"
          }`}
        >
          <motion.p
            {...fade}
            className={`text-xs font-semibold uppercase tracking-[0.3em] ${
              heroImage ? "text-ink-foreground/80" : "text-primary"
            }`}
          >
            {t.heroSub}
          </motion.p>
          <motion.h1
            {...fade}
            className="mt-3 max-w-3xl text-3xl font-bold leading-[1.15] md:text-5xl lg:text-6xl"
          >
            {t.heroTitle}
          </motion.h1>
          <motion.p
            {...fade}
            className={`mt-5 max-w-2xl text-base leading-relaxed md:text-lg ${
              heroImage ? "text-ink-foreground/90" : "text-muted-foreground"
            }`}
          >
            {t.heroDesc}
          </motion.p>
          <motion.div {...fade} className="mt-8">
            <a href="tel:2321054111">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-primary px-8 font-semibold text-primary-foreground shadow-soft"
              >
                <Phone className="h-5 w-5" />
                {t.callBtn}
              </motion.span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* ΤΙ ΑΝΑΛΑΜΒΑΝΟΥΜΕ — DESKTOP CONNECTED TABS & MOBILE ACCORDION */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <motion.div
          {...fade}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              {t.servicesSub}
            </p>
            <h2 className="mt-2 text-3xl font-bold text-ink md:text-5xl">
              {t.servicesTitle}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">{t.servicesHint}</p>
        </motion.div>

        {/* 💻 DESKTOP LAYOUT (lg+): Ενιαία ένωση ενεργής κατηγορίας με το δεξί πλαίσιο */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-0">
          {/* Αριστερή στήλη (z-20 ώστε να πατάει ΠΑΝΩ από το αριστερό border του δεξιού πλαισίου) */}
          <div className="relative z-20 grid auto-rows-fr gap-3 lg:col-span-5">
            {t.categories.map((cat, idx) => {
              const Icon = cat.icon;
              const isActive = idx === activeCategory;
              return (
                <div key={cat.title} className="relative flex">
                  <button
                    type="button"
                    onClick={() => setActiveCategory(idx)}
                    className={`group relative flex h-full w-full items-center justify-between text-left transition-all duration-200 ${
                      isActive
                        ? "z-20 -mr-[2px] w-[calc(100%+2px)] rounded-l-2xl rounded-r-none border-2 border-r-0 border-ink bg-card py-4 pl-5 pr-9 text-ink"
                        : "z-0 mr-5 rounded-2xl border border-border bg-card/65 px-5 py-4 text-ink/80 hover:border-ink/30 hover:bg-card hover:text-ink"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        className={`shrink-0 font-display text-sm font-bold tracking-widest ${
                          isActive ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {cat.num}
                      </span>
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-ink text-ink-foreground"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-base font-bold leading-snug md:text-lg">
                          {cat.title}
                        </div>
                        <div
                          className={`text-xs ${
                            isActive
                              ? "font-medium text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {cat.items.length} {eventCountLabel}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-primary"
                          : "text-muted-foreground/40 group-hover:text-ink"
                      }`}
                    />

                    {/* Κάλυμμα ραφής: σβήνει 100% τη μαύρη κάθετη γραμμή ένωσης */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[3px] bottom-0 top-0 z-30 w-[6px] bg-card"
                      />
                    )}
                  </button>
                </div>
              );
            })}

            {/* 5η Κάρτα Επικοινωνίας */}
            <a
              href="tel:2321054111"
              className="group mr-5 flex h-full items-center justify-between rounded-2xl border border-dashed border-primary/50 bg-primary/5 px-5 py-4 text-left transition-all duration-200 hover:border-primary hover:bg-primary/10"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="shrink-0 font-display text-sm font-bold tracking-widest text-primary">
                  {String(t.categories.length + 1).padStart(2, "0")}
                </span>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-snug text-ink md:text-base">
                    {t.customCategoryTitle}
                  </div>
                  <div className="text-xs font-semibold text-primary">
                    {t.customCategorySub}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Δεξιά στήλη: Ενιαίο πλαίσιο με την επιλεγμένη κατηγορία */}
          <div className="relative z-10 lg:col-span-7">
            <div
              className={`flex h-full flex-col justify-between rounded-3xl border-2 border-ink bg-card p-10 shadow-md transition-[border-radius] duration-200 ${
                activeCategory === 0 ? "rounded-tl-none" : ""
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-6">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                          <CurrentIcon className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">
                            {currentCat.num}
                          </span>
                          <h3 className="text-3xl font-bold text-ink">
                            {currentCat.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                      {currentCat.desc}
                    </p>

                    <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                      {currentCat.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 px-4 py-3.5"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </span>
                          <span className="text-sm font-semibold leading-snug text-ink">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-border/70 pt-6">
                    <a
                      href="tel:2321054111"
                      className="group inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-ink"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{t.askQuote} · 2321 054111</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* 📱 MOBILE LAYOUT (< lg): Accordion που ανοίγει μέσα στο ίδιο πλαίσιο */}
        <div className="mt-8 flex flex-col gap-3 lg:hidden">
          {t.categories.map((cat, idx) => {
            const Icon = cat.icon;
            const isOpen = mobileOpenCategory === idx;
            return (
              <div
                key={cat.title}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "border-ink bg-card shadow-md"
                    : "border-border bg-card shadow-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setMobileOpenCategory(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors ${
                    isOpen ? "bg-ink text-ink-foreground" : "bg-card text-ink"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`shrink-0 font-display text-sm font-bold tracking-widest ${
                        isOpen ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {cat.num}
                    </span>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isOpen
                          ? "bg-white/10 text-ink-foreground"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-base font-bold leading-snug">
                        {cat.title}
                      </div>
                      <div
                        className={`text-xs ${
                          isOpen
                            ? "text-ink-foreground/70"
                            : "text-muted-foreground"
                        }`}
                      >
                        {cat.items.length} {eventCountLabel}
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-5">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {cat.desc}
                        </p>

                        <ul className="mt-4 space-y-2.5">
                          {cat.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 px-3.5 py-3"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </span>
                              <span className="text-sm font-semibold leading-snug text-ink">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 border-t border-border/70 pt-4">
                          <a
                            href="tel:2321054111"
                            className="inline-flex items-center gap-2 text-sm font-bold text-primary"
                          >
                            <Phone className="h-4 w-4" />
                            <span>{t.askQuote} · 2321 054111</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* 5η Κάρτα Επικοινωνίας στο κινητό */}
          <a
            href="tel:2321054111"
            className="flex w-full items-center justify-between rounded-2xl border border-dashed border-primary/50 bg-primary/5 px-5 py-4 text-left transition-all active:scale-[0.99]"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="shrink-0 font-display text-sm font-bold tracking-widest text-primary">
                {String(t.categories.length + 1).padStart(2, "0")}
              </span>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold leading-snug text-ink">
                  {t.customCategoryTitle}
                </div>
                <div className="text-xs font-semibold text-primary">
                  {t.customCategorySub}
                </div>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-primary" />
          </a>
        </div>
      </section>

      {/* CURATED PHOTO SHOWCASE — ΜΑΥΡΟ BACKGROUND */}
      {cateringImages.length > 0 && (
        <section className="bg-ink py-16 text-ink-foreground md:py-24">
          <div className="mx-auto max-w-6xl px-4">
            <motion.div {...fade} className="mb-10">
              <div className="flex items-center gap-2.5">
                <Camera className="h-5 w-5 text-primary" />
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-foreground/70">
                  {t.gallerySub}
                </p>
              </div>
              <h2 className="mt-2 text-3xl font-bold text-ink-foreground md:text-5xl">
                {t.galleryTitle}
              </h2>
            </motion.div>

            {/* Έξυπνο grid που ισορροπεί τέλεια είτε έχεις 3 είτε περισσότερες φωτογραφίες */}
            {cateringImages.length === 3 ? (
              <div className="grid gap-4 md:grid-cols-12">
                <motion.div
                  {...fade}
                  onClick={() => setSelectedImg(cateringImages[0] ?? null)}
                  className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/15 md:col-span-7 md:aspect-auto md:min-h-[440px]"
                >
                  <img
                    src={cateringImages[0]}
                    alt="Όλα Κατσαρόλα Catering Σέρρες (1)"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                </motion.div>

                <div className="grid grid-cols-2 gap-4 md:col-span-5 md:grid-cols-1">
                  {cateringImages.slice(1).map((src, i) => (
                    <motion.div
                      key={src}
                      {...fade}
                      onClick={() => setSelectedImg(src)}
                      className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/15 md:aspect-auto md:min-h-[212px]"
                    >
                      <img
                        src={src}
                        alt={`Όλα Κατσαρόλα Catering Σέρρες (${i + 2})`}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                {cateringImages.map((src, index) => {
                  const isFeatured = index === 0 || index === 5;
                  return (
                    <motion.div
                      key={src}
                      {...fade}
                      onClick={() => setSelectedImg(src)}
                      className={`group relative cursor-zoom-in overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/15 ${
                        isFeatured
                          ? "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto md:min-h-[340px]"
                          : "aspect-square"
                      }`}
                    >
                      <img
                        src={src}
                        alt={`Όλα Κατσαρόλα Catering Σέρρες (${index + 1})`}
                        loading={index < 4 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ΧΡΗΣΙΜΕΣ ΠΛΗΡΟΦΟΡΙΕΣ (ΣΕΡΒΙΤΟΡΟΣ ΚΛΠ) */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <motion.div {...fade}>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            {t.infoSub}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-ink md:text-4xl">
            {t.infoTitle}
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {t.infoCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                {...fade}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 text-lg font-bold text-ink">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ΤΕΛΙΚΟ CTA ΤΗΛΕΦΩΝΟΥ */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <motion.div
          {...fade}
          className="rounded-3xl bg-ink px-6 py-12 text-center text-ink-foreground shadow-xl md:px-12 md:py-16"
        >
          <h2 className="text-3xl font-bold md:text-4xl">{t.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-ink-foreground/80">
            {t.ctaDesc}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <a href="tel:2321054111">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-soft"
              >
                <Phone className="h-5 w-5" />
                2321 054111
              </motion.span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-foreground/70">
              <Clock className="h-3.5 w-3.5" />
              {t.ctaHours}
            </span>
          </div>
        </motion.div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-ink/95 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              aria-label="Κλείσιμο φωτογραφίας"
              onClick={() => setSelectedImg(null)}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8 sm:top-8"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImg}
              alt="Μεγέθυνση φωτογραφίας catering"
              className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}