import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Πολιτική Απορρήτου | Όλα Κατσαρόλα Σέρρες" },
      {
        name: "description",
        content:
          "Πολιτική απορρήτου και προστασία προσωπικών δεδομένων (GDPR) του Όλα Κατσαρόλα.",
      },
    ],
  }),
  component: PrivacyPage,
});

const translations = {
  el: {
    back: "Επιστροφή στο μενού",
    title: "Πολιτική Απορρήτου",
    subtitle:
      "Η προστασία των προσωπικών σας δεδομένων αποτελεί προτεραιότητά μας και διέπεται από τον Γενικό Κανονισμό για την Προστασία Δεδομένων (ΕΕ 2016/679 – GDPR).",

    sec1: "1. Υπεύθυνος Επεξεργασίας",
    s1Pre: "Υπεύθυνος επεξεργασίας των προσωπικών σας δεδομένων είναι η επιχείρηση ",
    s1Company: "Δ. ΜΠΑΣΙΑΣ Ε.Ε.",
    s1Mid1: " (διακριτικός τίτλος: ",
    s1Trade: "ΟΛΑ ΚΑΤΣΑΡΟΛΑ",
    s1Mid2:
      "), με έδρα την οδό Εθνικής Αντίστασης 33, Σέρρες, Τ.Κ. 62100, τηλέφωνο ",
    s1Mid3: " και email ",

    sec2: "2. Ποια Δεδομένα Συλλέγονται",
    s2Intro:
      "Κατά την υποβολή μιας παραγγελίας συλλέγουμε μόνο τα απολύτως απαραίτητα στοιχεία:",
    s2List: [
      "Ονοματεπώνυμο",
      "Διεύθυνση παράδοσης (οδός, αριθμός, όροφος, κουδούνι)",
      "Τηλέφωνο επικοινωνίας",
      "Διεύθυνση ηλεκτρονικού ταχυδρομείου (email)",
      "Σχόλια ή ειδικές οδηγίες παραγγελίας",
    ],

    sec3: "3. Σκοπός Επεξεργασίας",
    s3Text:
      "Τα προσωπικά σας στοιχεία χρησιμοποιούνται αποκλειστικά για την εκτέλεση, την παράδοση και την τιμολόγηση της παραγγελίας σας, καθώς και για τυχόν απαραίτητη επικοινωνία μαζί σας σχετικά με την εξέλιξή της.",

    sec4: "4. Ασφάλεια Πληρωμών",
    s4Pre: "Το κατάστημα ",
    s4Bold: "δεν συλλέγει και δεν αποθηκεύει",
    s4Mid:
      " στοιχεία πιστωτικών ή χρεωστικών καρτών. Όλες οι ηλεκτρονικές πληρωμές με κάρτα διεκπεραιώνονται αποκλειστικά μέσω του ασφαλούς, κρυπτογραφημένου περιβάλλοντος της ",
    s4Post: ".",

    sec5: "5. Κοινοποίηση σε Τρίτους",
    s5Text:
      "Τα προσωπικά σας δεδομένα δεν πωλούνται, δεν ενοικιάζονται και δεν κοινοποιούνται σε τρίτους για διαφημιστικούς ή εμπορικούς σκοπούς. Πρόσβαση σε αυτά έχει μόνο το εξουσιοδοτημένο προσωπικό του καταστήματος και οι συνεργάτες που είναι απαραίτητοι για την ολοκλήρωση της παράδοσης ή της πληρωμής.",

    sec6: "6. Δικαιώματα Χρήστη (GDPR)",
    s6Pre:
      "Σύμφωνα με τον Κανονισμό GDPR, έχετε ανά πάσα στιγμή το δικαίωμα πρόσβασης, διόρθωσης, διαγραφής ή περιορισμού της επεξεργασίας των προσωπικών σας δεδομένων. Για να ασκήσετε οποιοδήποτε από τα παραπάνω δικαιώματα, μπορείτε να αποστείλετε σχετικό αίτημα στο ",
  },
  en: {
    back: "Back to menu",
    title: "Privacy Policy",
    subtitle:
      "Protecting your personal data is our priority and is governed by the General Data Protection Regulation (EU 2016/679 – GDPR).",

    sec1: "1. Data Controller",
    s1Pre: "The data controller responsible for your personal data is ",
    s1Company: "D. BASIAS E.E. (Δ. ΜΠΑΣΙΑΣ Ε.Ε.)",
    s1Mid1: " (trade name: ",
    s1Trade: "OLA KATSAROLA",
    s1Mid2:
      "), located at 33 Ethnikis Antistasis St., Serres, 62100, Greece, phone ",
    s1Mid3: " and email ",

    sec2: "2. Data Collected",
    s2Intro:
      "When submitting an order, we collect only the strictly necessary information:",
    s2List: [
      "Full name",
      "Delivery address (street, number, floor, doorbell)",
      "Contact phone number",
      "Email address",
      "Order comments or special delivery instructions",
    ],

    sec3: "3. Purpose of Processing",
    s3Text:
      "Your personal information is used exclusively for processing, delivering, and invoicing your order, as well as for any necessary communication regarding its status.",

    sec4: "4. Payment Security",
    s4Pre: "The store ",
    s4Bold: "does not collect or store",
    s4Mid:
      " credit or debit card details. All online card payments are processed exclusively through the secure, encrypted environment of ",
    s4Post: ".",

    sec5: "5. Third-Party Sharing",
    s5Text:
      "Your personal data is never sold, rented, or shared with third parties for advertising or commercial purposes. Access is restricted solely to authorized store personnel and essential partners required to complete delivery or payment.",

    sec6: "6. User Rights (GDPR)",
    s6Pre:
      "Under the GDPR, you have the right at any time to request access to, rectification, erasure, or restriction of the processing of your personal data. To exercise any of these rights, please send your request to ",
  },
  bg: {
    back: "Обратно към менюто",
    title: "Политика за поверителност",
    subtitle:
      "Защитата на вашите лични данни е наш приоритет и се регулира от Общия регламент относно защитата на данните (ЕС 2016/679 – GDPR).",

    sec1: "1. Администратор на лични данни",
    s1Pre: "Администратор на вашите лични данни е фирмата ",
    s1Company: "Д. БАСИАС Е.Е. (Δ. ΜΠΑΣΙΑΣ Ε.Ε.)",
    s1Mid1: " (търговско наименование: ",
    s1Trade: "ОЛА КАЦАРОЛА / OLA KATSAROLA",
    s1Mid2:
      "), със седалище ул. Етникис Антистасис 33, Серес, ПК 62100, Гърция, телефон ",
    s1Mid3: " и имейл ",

    sec2: "2. Какви данни се събират",
    s2Intro:
      "При изпращане на поръчка събираме само абсолютно необходимите данни:",
    s2List: [
      "Име и фамилия",
      "Адрес за доставка (улица, номер, етаж, звънец)",
      "Телефон за контакт",
      "Имейл адрес",
      "Коментари или специални инструкции към поръчката",
    ],

    sec3: "3. Цел на обработването",
    s3Text:
      "Вашите лични данни се използват единствено за изпълнението, доставката и фактурирането на вашата поръчка, както и за необходима комуникация във връзка с нейния статус.",

    sec4: "4. Сигурност на плащанията",
    s4Pre: "Ресторантът ",
    s4Bold: "не събира и не съхранява",
    s4Mid:
      " данни за кредитни или дебитни карти. Всички онлайн плащания с карта се обработват изключително чрез сигурната, криптирана среда на ",
    s4Post: ".",

    sec5: "5. Споделяне с трети страни",
    s5Text:
      "Вашите лични данни не се продават, не се отдават под наем и не се споделят с трети страни за рекламни или търговски цели. Достъп до тях има само оторизираният персонал на ресторанта и партньорите, необходими за извършване на доставката или плащането.",

    sec6: "6. Права на потребителя (GDPR)",
    s6Pre:
      "Съгласно Регламента GDPR имате право по всяко време на достъп, коригиране, изтриване или ограничаване на обработването на вашите лични данни. За да упражните някое от тези права, можете да изпратите запитване на ",
  },
};

function PrivacyPage() {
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

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">{t.sec1}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.s1Pre}
              <strong className="text-ink">{t.s1Company}</strong>
              {t.s1Mid1}
              <strong className="text-ink">{t.s1Trade}</strong>
              {t.s1Mid2}
              <a
                href="tel:+302321054111"
                className="text-primary hover:underline"
              >
                23210 54111
              </a>
              {t.s1Mid3}
              <a
                href="mailto:diamantisbasias@gmail.com"
                className="text-primary hover:underline"
              >
                diamantisbasias@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">{t.sec2}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.s2Intro}
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
              {t.s2List.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">{t.sec3}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.s3Text}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">{t.sec4}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.s4Pre}
              <strong className="text-ink">{t.s4Bold}</strong>
              {t.s4Mid}
              <strong className="text-ink">Viva.com</strong>
              {t.s4Post}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">{t.sec5}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.s5Text}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">{t.sec6}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.s6Pre}
              <a
                href="mailto:diamantisbasias@gmail.com"
                className="text-primary hover:underline font-medium"
              >
                diamantisbasias@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}