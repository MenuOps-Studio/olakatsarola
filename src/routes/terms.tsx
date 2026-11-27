import { ArrowLeft } from "lucide-react";

export function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-ink py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-ink transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Επιστροφή στο μενού
        </a>

        <div className="bg-card border border-border rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          <header className="border-b border-border pb-6">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Όροι Χρήσης & Στοιχεία Επιχείρησης
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Παρακαλούμε διαβάστε προσεκτικά τους παρακάτω όρους πριν την υποβολή της παραγγελίας σας.
            </p>
          </header>

          {/* Α. Στοιχεία Επιχείρησης */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">Α. Στοιχεία Επιχείρησης</h2>
            <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li><strong className="text-ink">Επωνυμία:</strong> Δ. ΜΠΑΣΙΑΣ Ε.Ε.</li>
              <li><strong className="text-ink">Διακριτικός Τίτλος:</strong> ΟΛΑ ΚΑΤΣΑΡΟΛΑ</li>
              <li><strong className="text-ink">Α.Φ.Μ.:</strong> 801250234 &nbsp;|&nbsp; <strong className="text-ink">Δ.Ο.Υ.:</strong> Σερρών</li>
              <li><strong className="text-ink">Αριθμός Γ.Ε.ΜΗ.:</strong> 152702552000</li>
              <li><strong className="text-ink">Διεύθυνση Έδρας:</strong> Εθνικής Αντίστασης 33, Σέρρες, Τ.Κ. 62100</li>
              <li>
                <strong className="text-ink">Τηλέφωνο Επικοινωνίας:</strong>{" "}
                <a href="tel:2321054111" className="text-primary hover:underline">23210 54111</a>
              </li>
              <li>
                <strong className="text-ink">Email Επικοινωνίας:</strong>{" "}
                <a href="mailto:diamantisbasias@gmail.com" className="text-primary hover:underline">
                  diamantisbasias@gmail.com
                </a>
              </li>
              <li>
                <strong className="text-ink">Ωράριο Λειτουργίας & Delivery:</strong> Δευτέρα – Σάββατο 11:00 – 17:00 &nbsp;|&nbsp; Κυριακή: Κλειστά
              </li>
            </ul>
          </section>

          {/* Β. Τιμές & Πληρωμές */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">Β. Τιμές & Πληρωμές</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>
                Όλες οι αναγραφόμενες τιμές στο μενού εκφράζονται σε Ευρώ (€) και περιλαμβάνουν τον νόμιμο Φ.Π.Α.
              </li>
              <li>
                Οι ηλεκτρονικές πληρωμές με κάρτα (Visa, Mastercard κ.λπ.) διεκπεραιώνονται με απόλυτη ασφάλεια μέσω της πλατφόρμας <strong className="text-ink">Viva.com</strong>.
              </li>
            </ul>
          </section>

          {/* Γ. Πολιτική Αποστολών / Παράδοσης */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">Γ. Πολιτική Αποστολών / Παράδοσης (Delivery)</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong className="text-ink">Εκτιμώμενος χρόνος παράδοσης:</strong> 25–35 λεπτά (ανάλογα με τον φόρτο εργασίας και την απόσταση).
            </p>
            <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <p className="font-semibold text-ink">Ζώνες, ελάχιστη παραγγελία & κόστος διανομής:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-ink">Εντός πόλης Σερρών:</strong> Ελάχιστη παραγγελία <strong className="text-ink">5,00€</strong> &nbsp;|&nbsp; Κόστος delivery <strong className="text-ink">0,70€</strong>.
                </li>
                <li>
                  <strong className="text-ink">Εκτός πόλης</strong> (Λευκώνας, Επτάμυλοι, Άγιος Ιωάννης, Νοσοκομείο Σερρών, Αυτοκινητοδρόμιο, έως 5ο χλμ. Χρυσοπηγής): Ελάχιστη παραγγελία <strong className="text-ink">15,00€</strong> &nbsp;|&nbsp; Κόστος delivery <strong className="text-ink">1,40€</strong>.
                </li>
              </ul>
            </div>
          </section>

          {/* Δ. Πολιτική Ακυρώσεων & Επιστροφών Χρημάτων */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-ink">Δ. Πολιτική Ακυρώσεων & Επιστροφών Χρημάτων</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              <li>
                Λόγω της φύσης των προϊόντων (φρέσκα μαγειρευτά φαγητά), ακύρωση παραγγελίας γίνεται δεκτή <strong className="text-ink">μόνο τηλεφωνικά στο{" "}
                <a href="tel:2321054111" className="text-primary hover:underline">23210 54111</a></strong> και αποκλειστικά πριν ξεκινήσει η προετοιμασία της παραγγελίας.
              </li>
              <li>
                Σε περίπτωση έγκυρης ακύρωσης παραγγελίας που έχει εξοφληθεί με κάρτα (ή σε περίπτωση αποδεδειγμένου λάθους/ελαττώματος από το κατάστημα), η επιστροφή χρημάτων πραγματοποιείται στην ίδια κάρτα που χρησιμοποιήθηκε για τη συναλλαγή, εντός <strong className="text-ink">3–5 εργάσιμων ημερών</strong>.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}