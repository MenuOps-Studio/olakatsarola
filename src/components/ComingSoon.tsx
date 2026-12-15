import { Phone, UtensilsCrossed } from "lucide-react";

export function ComingSoon() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center text-foreground">
      <div className="mx-auto max-w-lg rounded-3xl border border-border bg-card p-8 shadow-sm md:p-12">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UtensilsCrossed className="h-7 w-7" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Σύντομα κοντά σας
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          Όλα Κατσαρόλα
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
          Ετοιμάζουμε τη νέα μας ιστοσελίδα για online παραγγελίες. Πολύ σύντομα
          θα είμαστε live! Μέχρι τότε, μπορείτε να κάνετε την παραγγελία σας
          τηλεφωνικά.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href="tel:2321054111"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] active:scale-95"
          >
            <Phone className="h-4 w-4" />
            23210 54111
          </a>
          <span className="text-xs text-muted-foreground">
            Σέρρες • Παραδοσιακό Μαγειρείο
          </span>
        </div>
      </div>
    </div>
  );
}