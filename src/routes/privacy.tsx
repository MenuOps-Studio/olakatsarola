import { ArrowLeft } from "lucide-react";

export function PrivacyPage() {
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
              Πολιτική Απορρήτου
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Η προστασία των προσωπικών σας δεδομένων αποτελεί προτεραιότητά μας και διέπεται από τον Γενικό Κανονισμό για την Προστασία Δεδομένων (ΕΕ 2016/679 – GDPR).
            </p>
          </header>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">1. Υπεύθυνος Επεξεργασίας</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Υπεύθυνος επεξεργασίας των προσωπικών σας δεδομένων είναι η επιχείρηση{" "}
              <strong className="text-ink">Δ. ΜΠΑΣΙΑΣ Ε.Ε.</strong> (διακριτικός τίτλος:{" "}
              <strong className="text-ink">ΟΛΑ ΚΑΤΣΑΡΟΛΑ</strong>), με έδρα την οδό Εθνικής Αντίστασης 33, Σέρρες, Τ.Κ. 62100, τηλέφωνο{" "}
              <a href="tel:2321054111" className="text-primary hover:underline">23210 54111</a> και email{" "}
              <a href="mailto:diamantisbasias@gmail.com" className="text-primary hover:underline">
                diamantisbasias@gmail.com
              </a>.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">2. Ποια Δεδομένα Συλλέγονται</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Κατά την υποβολή μιας παραγγελίας συλλέγουμε μόνο τα απολύτως απαραίτητα στοιχεία:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
              <li>Ονοματεπώνυμο</li>
              <li>Διεύθυνση παράδοσης (οδός, αριθμός, όροφος, κουδούνι)</li>
              <li>Τηλέφωνο επικοινωνίας</li>
              <li>Διεύθυνση ηλεκτρονικού ταχυδρομείου (email)</li>
              <li>Σχόλια ή ειδικές οδηγίες παραγγελίας</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">3. Σκοπός Επεξεργασίας</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Τα προσωπικά σας στοιχεία χρησιμοποιούνται αποκλειστικά για την εκτέλεση, την παράδοση και την τιμολόγηση της παραγγελίας σας, καθώς και για τυχόν απαραίτητη επικοινωνία μαζί σας σχετικά με την εξέλιξή της.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">4. Ασφάλεια Πληρωμών</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Το κατάστημα <strong className="text-ink">δεν συλλέγει και δεν αποθηκεύει</strong> στοιχεία πιστωτικών ή χρεωστικών καρτών. Όλες οι ηλεκτρονικές πληρωμές με κάρτα διεκπεραιώνονται αποκλειστικά μέσω του ασφαλούς, κρυπτογραφημένου περιβάλλοντος της <strong className="text-ink">Viva.com</strong>.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">5. Κοινοποίηση σε Τρίτους</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Τα προσωπικά σας δεδομένα δεν πωλούνται, δεν ενοικιάζονται και δεν κοινοποιούνται σε τρίτους για διαφημιστικούς ή εμπορικούς σκοπούς. Πρόσβαση σε αυτά έχει μόνο το εξουσιοδοτημένο προσωπικό του καταστήματος και οι συνεργάτες που είναι απαραίτητοι για την ολοκλήρωση της παράδοσης ή της πληρωμής.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-ink">6. Δικαιώματα Χρήστη (GDPR)</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Σύμφωνα με τον Κανονισμό GDPR, έχετε ανά πάσα στιγμή το δικαίωμα πρόσβασης, διόρθωσης, διαγραφής ή περιορισμού της επεξεργασίας των προσωπικών σας δεδομένων. Για να ασκήσετε οποιοδήποτε από τα παραπάνω δικαιώματα, μπορείτε να αποστείλετε σχετικό αίτημα στο{" "}
              <a href="mailto:diamantisbasias@gmail.com" className="text-primary hover:underline font-medium">
                diamantisbasias@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}