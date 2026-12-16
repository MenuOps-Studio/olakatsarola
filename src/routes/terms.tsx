import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Όροι Χρήσης | Όλα Κατσαρόλα Σέρρες" },
      {
        name: "description",
        content:
          "Όροι χρήσης, στοιχεία επιχείρησης, αλλεργιογόνα και πολιτική παράδοσης του Όλα Κατσαρόλα.",
      },
    ],
    links: [{ rel: "canonical", href: "[https://olakatsarola.gr/terms](https://olakatsarola.gr/terms)" }],
  }),
  component: TermsPage,
});

const translations = {
  el: {
    back: "Επιστροφή στο μενού",
    title: "Όροι Χρήσης & Στοιχεία Επιχείρησης",
    subtitle:
      "Παρακαλούμε διαβάστε προσεκτικά τους παρακάτω όρους πριν την υποβολή της παραγγελίας σας.",
    secA: "Α. Στοιχεία Επιχείρησης",
    companyLabel: "Επωνυμία:",
    companyVal: "Δ. ΜΠΑΣΙΑΣ Ε.Ε.",
    tradeLabel: "Διακριτικός Τίτλος:",
    tradeVal: "ΟΛΑ ΚΑΤΣΑΡΟΛΑ",
    vatLabel: "Α.Φ.Μ.:",
    taxOfficeLabel: "Δ.Ο.Υ.:",
    taxOfficeVal: "Σερρών",
    gemiLabel: "Αριθμός Γ.Ε.ΜΗ.:",
    addressLabel: "Διεύθυνση Έδρας:",
    addressVal: "Εθνικής Αντίστασης 33, Σέρρες, Τ.Κ. 62100",
    phoneLabel: "Τηλέφωνο Επικοινωνίας:",
    emailLabel: "Email Επικοινωνίας:",
    hoursLabel: "Ωράριο Λειτουργίας & Delivery:",
    hoursVal: "Δευτέρα – Σάββατο 11:00 – 17:00 | Κυριακή: Κλειστά",

    secB: "Β. Τιμές & Πληρωμές",
    b1: "Όλες οι αναγραφόμενες τιμές στο μενού εκφράζονται σε Ευρώ (€) και περιλαμβάνουν τον νόμιμο Φ.Π.Α.",
    b2Pre:
      "Οι ηλεκτρονικές πληρωμές με κάρτα (Visa, Mastercard κ.λπ.) διεκπεραιώνονται με απόλυτη ασφάλεια μέσω της πλατφόρμας ",
    b2Post: ".",

    secC: "Γ. Πολιτική Αποστολών / Παράδοσης (Delivery)",
    estTimeLabel: "Εκτιμώμενος χρόνος παράδοσης:",
    estTimeVal: "25–35 λεπτά (ανάλογα με τον φόρτο εργασίας και την απόσταση).",
    zonesHeading: "Ζώνες, ελάχιστη παραγγελία & κόστος διανομής:",
    innerLabel: "Εντός πόλης Σερρών:",
    innerTextPre: "Ελάχιστη παραγγελία ",
    innerMin: "5,00€",
    innerMid: " | Κόστος delivery ",
    innerFee: "0,70€",
    outerLabel: "Εκτός πόλης",
    outerAreas:
      " (Λευκώνας, Επτάμυλοι, Άγιος Ιωάννης, Νοσοκομείο Σερρών, Αυτοκινητοδρόμιο, έως 5ο χλμ. Χρυσοπηγής): ",
    outerMin: "15,00€",
    outerFee: "1,40€",

    secD: "Δ. Πολιτική Ακυρώσεων, Υπαναχώρησης & Επιστροφών",
    d1Pre:
      "Σύμφωνα με το άρθρο 3ιβ του Ν. 2251/1994, το δικαίωμα αναιτιολόγητης υπαναχώρησης δεν εφαρμόζεται σε ευαλλοίωτα προϊόντα (φρέσκα μαγειρευτά φαγητά). Ακύρωση παραγγελίας γίνεται δεκτή ",
    d1BoldPre: "μόνο τηλεφωνικά στο ",
    d1Post: " και αποκλειστικά πριν ξεκινήσει η προετοιμασία της παραγγελίας.",
    d2Pre:
      "Σε περίπτωση έγκυρης ακύρωσης παραγγελίας που έχει εξοφληθεί με κάρτα (ή σε περίπτωση αποδεδειγμένου λάθους/ελαττώματος από το κατάστημα), η επιστροφή χρημάτων πραγματοποιείται στην ίδια κάρτα που χρησιμοποιήθηκε για τη συναλλαγή, εντός ",
    d2Days: "3–5 εργάσιμων ημερών",
    d2Post: ".",

    secE: "Ε. Αλλεργιογόνα & Διατροφικές Πληροφορίες",
    e1Pre:
      "Σύμφωνα με τον Κανονισμό (ΕΕ) 1169/2011, τα πιάτα μας ενδέχεται να περιέχουν ή να περιέχουν ίχνη αλλεργιογόνων ουσιών (όπως γλουτένη, γαλακτοκομικά, αυγά, ψάρια, μαλάκια, καρκινοειδή, σέλινο, μουστάρδα, ξηρούς καρπούς, σουσάμι κ.ά.). Αν έχετε οποιαδήποτε τροφική αλλεργία ή δυσανεξία, παρακαλούμε επικοινωνήστε μαζί μας τηλεφωνικά στο ",
    e1Post: " πριν την υποβολή της παραγγελίας σας.",

    secF: "ΣΤ. Εφαρμοστέο Δίκαιο",
    f1: "Οι παρόντες όροι διέπονται από το Ελληνικό Δίκαιο. Για κάθε διαφορά που τυχόν προκύψει από τη χρήση της ιστοσελίδας ή τις παραγγελίες, αρμόδια ορίζονται τα Δικαστήρια Σερρών.",
  },
  en: {
    back: "Back to menu",
    title: "Terms of Use & Company Details",
    subtitle:
      "Please read the following terms carefully before submitting your order.",
    secA: "A. Company Details",
    companyLabel: "Legal Name:",
    companyVal: "D. BASIAS E.E. (Δ. ΜΠΑΣΙΑΣ Ε.Ε.)",
    tradeLabel: "Trade Name:",
    tradeVal: "OLA KATSAROLA",
    vatLabel: "VAT No.:",
    taxOfficeLabel: "Tax Office:",
    taxOfficeVal: "Serres",
    gemiLabel: "GEMI Registration No.:",
    addressLabel: "Registered Address:",
    addressVal: "33 Ethnikis Antistasis St., Serres, 62100, Greece",
    phoneLabel: "Contact Phone:",
    emailLabel: "Contact Email:",
    hoursLabel: "Opening & Delivery Hours:",
    hoursVal: "Monday – Saturday 11:00 – 17:00 | Sunday: Closed",

    secB: "B. Prices & Payments",
    b1: "All prices listed on the menu are in Euros (€) and include statutory VAT.",
    b2Pre:
      "Online card payments (Visa, Mastercard, etc.) are processed securely through the ",
    b2Post: " platform.",

    secC: "C. Shipping / Delivery Policy",
    estTimeLabel: "Estimated delivery time:",
    estTimeVal: "25–35 minutes (depending on workload and distance).",
    zonesHeading: "Delivery zones, minimum order & delivery fee:",
    innerLabel: "Inside Serres city:",
    innerTextPre: "Minimum order ",
    innerMin: "€5.00",
    innerMid: " | Delivery fee ",
    innerFee: "€0.70",
    outerLabel: "Outside Serres city",
    outerAreas:
      " (Lefkonas, Eptamyloi, Agios Ioannis, Serres General Hospital, Serres Racing Circuit, up to the 5th km of Chrysopigi): ",
    outerMin: "€15.00",
    outerFee: "€1.40",

    secD: "D. Cancellation, Withdrawal & Refund Policy",
    d1Pre:
      "Pursuant to Greek Consumer Protection Law 2251/1994, the right of withdrawal does not apply to perishable goods (freshly cooked meals). Order cancellations are accepted ",
    d1BoldPre: "by phone only at ",
    d1Post: " and exclusively before meal preparation has started.",
    d2Pre:
      "In the event of a valid cancellation of a card-paid order (or a confirmed mistake/defect on the store's part), the refund is issued back to the original payment card within ",
    d2Days: "3–5 business days",
    d2Post: ".",

    secE: "E. Allergens & Nutritional Information",
    e1Pre:
      "In accordance with EU Regulation 1169/2011, our dishes may contain or have traces of allergens (such as gluten, dairy, eggs, fish, molluscs, crustaceans, celery, mustard, nuts, sesame, etc.). If you have any food allergy or intolerance, please call us at ",
    e1Post: " before placing your order.",

    secF: "F. Governing Law",
    f1: "These terms are governed by Greek Law. Any dispute arising from the use of this website or orders placed through it shall fall under the jurisdiction of the Courts of Serres, Greece.",
  },
  bg: {
    back: "Обратно към менюто",
    title: "Условия за ползване и данни за фирмата",
    subtitle:
      "Моля, прочетете внимателно следните условия, преди да изпратите вашата поръчка.",
    secA: "А. Данни за фирмата",
    companyLabel: "Фирмено наименование:",
    companyVal: "Д. БАСИАС Е.Е. (Δ. ΜΠΑΣΙΑΣ Ε.Ε.)",
    tradeLabel: "Търговско наименование:",
    tradeVal: "ОЛА КАЦАРОЛА (OLA KATSAROLA)",
    vatLabel: "ДДС № (Α.Φ.Μ.):",
    taxOfficeLabel: "Данъчна служба:",
    taxOfficeVal: "Серес",
    gemiLabel: "Регистрационен № в Г.Е.МИ.:",
    addressLabel: "Адрес на управление:",
    addressVal: "ул. Етникис Антистасис 33, Серес, ПК 62100, Гърция",
    phoneLabel: "Телефон за контакт:",
    emailLabel: "Имейл за контакт:",
    hoursLabel: "Работно време и доставки:",
    hoursVal: "Понеделник – Събота 11:00 – 17:00 | Неделя: Почивен ден",

    secB: "Б. Цени и плащания",
    b1: "Всички посочени цени в менюто са в евро (€) и включват законоустановения ДДС.",
    b2Pre:
      "Онлайн плащанията с карта (Visa, Mastercard и др.) се обработват сигурно чрез платформата ",
    b2Post: ".",

    secC: "В. Политика за доставка (Delivery)",
    estTimeLabel: "Очаквано време за доставка:",
    estTimeVal: "25–35 минути (в зависимост от натовареността и разстоянието).",
    zonesHeading: "Зони, минимална поръчка и такса за доставка:",
    innerLabel: "В рамките на град Серес:",
    innerTextPre: "Минимална поръчка ",
    innerMin: "5,00€",
    innerMid: " | Такса за доставка ",
    innerFee: "0,70€",
    outerLabel: "Извън град Серес",
    outerAreas:
      " (Левконас, Ептамили, Агиос Йоанис, Болница Серес, Писта Серес, до 5-ия км на Хрисопиги): ",
    outerMin: "15,00€",
    outerFee: "1,40€",

    secD: "Г. Политика за анулиране, отказ и възстановяване на суми",
    d1Pre:
      "Съгласно гръцкия Закон 2251/1994, правото на отказ не се прилага за бързоразвалящи се храни (прясно приготвени ястия). Анулиране на поръчка се приема ",
    d1BoldPre: "само по телефон на ",
    d1Post: " и единствено преди да е започнало приготвянето на поръчката.",
    d2Pre:
      "В случай на валидно анулиране на поръчка, платена с карта (или при доказана грешка/дефект от страна на ресторанта), сумата се възстановява по същата карта, използвана за транзакцията, в срок от ",
    d2Days: "3–5 работни дни",
    d2Post: ".",

    secE: "Д. Алергени и хранителна информация",
    e1Pre:
      "Съгласно Регламент (ЕС) 1169/2011, нашите ястия могат да съдържат или да имат следи от алергени (глутен, млечни продукти, яйца, риба, мекотели, ракообразни, целина, горчица, ядки, сусам и др.). При хранителна алергия или непоносимост, моля свържете се с нас по телефон на ",
    e1Post: " преди да направите поръчка.",

    secF: "Е. Приложимо право",
    f1: "Настоящите условия се уреждат от гръцкото законодателство. Всички спорове подлежат на юрисдикцията на съдилищата в Серес.",
  },
};

function TermsPage() {
  const { lang } = useI18n();
  const t =
    translations[lang as keyof typeof translations] || translations.el;

  return (
    <div className="min-h-screen bg-background text-ink py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-ink transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.back}
        </Link>

        <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          <header className="border-b border-border pb-6">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.title}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">{t.subtitle}</p>
          </header>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">{t.secA}</h2>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-ink">{t.companyLabel}</strong>{" "}
                {t.companyVal}
              </li>
              <li>
                <strong className="text-ink">{t.tradeLabel}</strong>{" "}
                {t.tradeVal}
              </li>
              <li>
                <strong className="text-ink">{t.vatLabel}</strong> 801250234
                &nbsp;|&nbsp;{" "}
                <strong className="text-ink">{t.taxOfficeLabel}</strong>{" "}
                {t.taxOfficeVal}
              </li>
              <li>
                <strong className="text-ink">{t.gemiLabel}</strong> 152702552000
              </li>
              <li>
                <strong className="text-ink">{t.addressLabel}</strong>{" "}
                {t.addressVal}
              </li>
              <li>
                <strong className="text-ink">{t.phoneLabel}</strong>{" "}
                <a
                  href="tel:+302321054111"
                  className="text-primary hover:underline"
                >
                  23210 54111
                </a>
              </li>
              <li>
                <strong className="text-ink">{t.emailLabel}</strong>{" "}
                <a
                  href="mailto:diamantisbasias@gmail.com"
                  className="text-primary hover:underline"
                >
                  diamantisbasias@gmail.com
                </a>
              </li>
              <li>
                <strong className="text-ink">{t.hoursLabel}</strong>{" "}
                {t.hoursVal}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">{t.secB}</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>{t.b1}</li>
              <li>
                {t.b2Pre}
                <strong className="text-ink">viva.com</strong>
                {t.b2Post}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">{t.secC}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-ink">{t.estTimeLabel}</strong>{" "}
              {t.estTimeVal}
            </p>
            <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <p className="font-semibold text-ink">{t.zonesHeading}</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-ink">{t.innerLabel}</strong>{" "}
                  {t.innerTextPre}
                  <strong className="text-ink">{t.innerMin}</strong>
                  {t.innerMid}
                  <strong className="text-ink">{t.innerFee}</strong>.
                </li>
                <li>
                  <strong className="text-ink">{t.outerLabel}</strong>
                  {t.outerAreas}
                  {t.innerTextPre}
                  <strong className="text-ink">{t.outerMin}</strong>
                  {t.innerMid}
                  <strong className="text-ink">{t.outerFee}</strong>.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">{t.secD}</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>
                {t.d1Pre}
                <strong className="text-ink">
                  {t.d1BoldPre}
                  <a
                    href="tel:+302321054111"
                    className="text-primary hover:underline"
                  >
                    23210 54111
                  </a>
                </strong>
                {t.d1Post}
              </li>
              <li>
                {t.d2Pre}
                <strong className="text-ink">{t.d2Days}</strong>
                {t.d2Post}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">{t.secE}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.e1Pre}
              <a
                href="tel:+302321054111"
                className="text-primary hover:underline font-medium"
              >
                23210 54111
              </a>
              {t.e1Post}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">{t.secF}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.f1}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}