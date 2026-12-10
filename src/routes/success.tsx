import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  CheckCircle2,
  Clock,
  Flame,
  MapPin,
  Phone,
  ShoppingBag,
  Star,
  UtensilsCrossed,
  XCircle,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/lib/supabase";

const GOOGLE_REVIEW_LINK = "https://g.page/r/CQGjOh_2adN8EBM/review";

export const Route = createFileRoute("/success")({
  head: () => ({
    meta: [
      { title: "Επιτυχής Πληρωμή | Όλα Κατσαρόλα Σέρρες" },
      {
        name: "description",
        content: "Η πληρωμή και η παραγγελία σας ολοκληρώθηκαν επιτυχώς.",
      },
    ],
  }),
  component: SuccessPage,
});

const translations = {
  el: {
    badge: "Επιτυχής Πληρωμή",
    title: "Η πληρωμή ολοκληρώθηκε!",
    subtitle:
      "Η παραγγελία σας καταχωρήθηκε επιτυχώς και εστάλη στην κουζίνα μας.",
    liveLabel: "Live Κατάσταση Παραγγελίας",
    orderNum: "Αριθμός παραγγελίας",
    estTime: "Εκτιμώμενος χρόνος: 25–35 λεπτά",
    checking: "Ελέγχεται...",
    notFound: "Δεν βρέθηκε ενεργή παραγγελία.",
    status: {
      WAITING: "Λήφθηκε — Σε αναμονή",
      PREPARING: "Στην Κουζίνα — Ετοιμάζεται",
      READY: "Έτοιμη — Αναμένει διανομέα",
      COMPLETED: "Στον δρόμο προς εσάς",
      CANCELLED: "Η παραγγελία ακυρώθηκε",
    },
    trackInMenu: "Παρακολούθηση στο Μενού",
    backToMenu: "Επιστροφή στο Μενού",
    reviewTitle: "Πώς ήταν η εμπειρία σας;",
    reviewDesc:
      "Η γνώμη σας μας βοηθά να γινόμαστε καλύτεροι. Αφήστε μας μια σύντομη αξιολόγηση στο Google.",
    reviewBtn: "Αξιολόγηση στο Google",
    helpText: "Χρειάζεστε κάτι για την παραγγελία σας; Καλέστε μας στο",
  },
  en: {
    badge: "Payment Successful",
    title: "Payment completed!",
    subtitle:
      "Your order has been successfully placed and sent to our kitchen.",
    liveLabel: "Live Order Status",
    orderNum: "Order number",
    estTime: "Estimated delivery: 25–35 minutes",
    checking: "Checking...",
    notFound: "No active order found.",
    status: {
      WAITING: "Received — Pending confirmation",
      PREPARING: "In the Kitchen — Preparing",
      READY: "Ready — Waiting for courier",
      COMPLETED: "On the way to you",
      CANCELLED: "Order cancelled",
    },
    trackInMenu: "Track Order in Menu",
    backToMenu: "Back to Menu",
    reviewTitle: "How was your experience?",
    reviewDesc:
      "Your feedback helps us improve. Leave us a quick review on Google.",
    reviewBtn: "Review us on Google",
    helpText: "Need anything regarding your order? Call us at",
  },
  bg: {
    badge: "Успешно плащане",
    title: "Плащането е завършено!",
    subtitle:
      "Вашата поръчка е регистрирана успешно и е изпратена към нашата кухня.",
    liveLabel: "Статус на поръчката на живо",
    orderNum: "Номер на поръчка",
    estTime: "Очаквана доставка: 25–35 минути",
    checking: "Проверява се...",
    notFound: "Няма намерена активна поръчка.",
    status: {
      WAITING: "Получена — В изчакване",
      PREPARING: "В кухнята — Приготвя се",
      READY: "Готова — Чака куриер",
      COMPLETED: "На път към вас",
      CANCELLED: "Поръчката е отменена",
    },
    trackInMenu: "Проследяване в Менюто",
    backToMenu: "Обратно към менюто",
    reviewTitle: "Какво е вашето мнение?",
    reviewDesc:
      "Вашата оценка ни помага да ставаме по-добри. Оставете ни кратък отзив в Google.",
    reviewBtn: "Оценете ни в Google",
    helpText: "Имате нужда от помощ за поръчката? Обадете ни се на",
  },
};

function SuccessPage() {
  const { lang } = useI18n();
  const { clear } = useCart();
  const navigate = useNavigate();

  const t =
    translations[lang as keyof typeof translations] || translations.el;

  const [orderId, setOrderId] = useState<number | null>(null);
  const [displayNumber, setDisplayNumber] = useState<number | null>(null);
  const [rawStatus, setRawStatus] = useState<string>("CHECKING");
  const cartClearedRef = useRef(false);

  useEffect(() => {
    // 1. Άδειασμα καλαθιού μία φορά μετά την επιτυχημένη πληρωμή
    if (!cartClearedRef.current) {
      clear();
      cartClearedRef.current = true;
    }

    // 2. Ανάκτηση ID παραγγελίας από το localStorage
    const savedId = localStorage.getItem("lastOrderId");
    const parsedId = savedId ? Number(savedId) : NaN;

    if (!savedId || Number.isNaN(parsedId)) {
      setRawStatus("NOT_FOUND");
      return;
    }

    setOrderId(parsedId);

    sessionStorage.removeItem("viva_pending_order_id");

    // Τώρα που πληρώθηκε, την προσθέτουμε στις ενεργές παραγγελίες του LiveTracker
    const savedOrders = localStorage.getItem("scaneat_active_orders");
    let activeList: number[] = [];
    if (savedOrders) {
      try { activeList = JSON.parse(savedOrders); } catch {}
    }
    if (!activeList.includes(parsedId)) {
      activeList.push(parsedId);
      localStorage.setItem("scaneat_active_orders", JSON.stringify(activeList));
      window.dispatchEvent(new Event("scaneat_new_order_added"));
    }

    // 3. Αρχική φόρτωση της κατάστασης (prep_status)
    const fetchStatus = async () => {
      const { data } = await supabase
        .from("order_tracking")
        .select("order_id, daily_order_number, prep_status")
        .eq("order_id", parsedId)
        .single();

      if (data) {
        setRawStatus(data.prep_status || "WAITING");
        setDisplayNumber(data.daily_order_number || data.order_id);
      } else {
        setRawStatus("NOT_FOUND");
      }
    };

    fetchStatus();

    // 4. Ζωντανή παρακολούθηση (Realtime Subscription)
    const subscription = supabase
      .channel(`order-success-${parsedId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "order_tracking",
          filter: `order_id=eq.${parsedId}`,
        },
        (payload) => {
          if (payload.new?.['prep_status']) {
            setRawStatus(payload.new['prep_status'] as string);
          }
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(subscription);
    };
  }, [clear]);

  // Re-route στο /menu και αυτόματο άνοιγμα του δεξιού tracking drawer
  const handleTrackInMenu = async () => {
    await navigate({ to: "/menu" });

    if (orderId) {
      setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("scaneat_open_tracking", {
            detail: {
              orderId,
              status:
                rawStatus === "CHECKING" || rawStatus === "NOT_FOUND"
                  ? "WAITING"
                  : rawStatus,
            },
          })
        );
      }, 150);
    }
  };

  const getStatusPresentation = () => {
    if (rawStatus === "CHECKING") {
      return {
        label: t.checking,
        icon: Clock,
        tone: "text-muted-foreground bg-muted border-border",
        pulse: true,
      };
    }
    if (rawStatus === "NOT_FOUND") {
      return {
        label: t.notFound,
        icon: Clock,
        tone: "text-muted-foreground bg-muted border-border",
        pulse: false,
      };
    }
    if (rawStatus === "CANCELLED") {
      return {
        label: t.status.CANCELLED,
        icon: XCircle,
        tone: "text-red-700 bg-red-50 border-red-200",
        pulse: false,
      };
    }
    if (rawStatus === "COMPLETED") {
      return {
        label: t.status.COMPLETED,
        icon: MapPin,
        tone: "text-emerald-700 bg-emerald-50 border-emerald-200",
        pulse: false,
      };
    }
    if (rawStatus === "READY") {
      return {
        label: t.status.READY,
        icon: ShoppingBag,
        tone: "text-primary bg-primary/5 border-primary/20",
        pulse: true,
      };
    }
    if (rawStatus === "PREPARING") {
      return {
        label: t.status.PREPARING,
        icon: Flame,
        tone: "text-primary bg-primary/5 border-primary/20",
        pulse: true,
      };
    }
    return {
      label:
        t.status[rawStatus as keyof typeof t.status] || t.status.WAITING,
      icon: Clock,
      tone: "text-primary bg-primary/5 border-primary/20",
      pulse: true,
    };
  };

  const statusUI = getStatusPresentation();
  const StatusIcon = statusUI.icon;

  return (
    <div className="min-h-[calc(100dvh-64px)] bg-background text-ink flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        {/* Main Confirmation & Live Status Card */}
        <div className="bg-card border border-border rounded-3xl p-6 sm:p-10 shadow-sm text-center space-y-6">
          <div className="flex flex-col items-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 ring-8 ring-emerald-500/5 mb-4">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {t.badge}
            </span>
            <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              {t.title}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-md">
              {t.subtitle}
            </p>
          </div>

          {/* Live Status Box */}
          <div
            className={`rounded-2xl border p-5 space-y-2 transition-colors ${statusUI.tone}`}
          >
            <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-widest opacity-80">
              {statusUI.pulse && (
                <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
              )}
              <span>{t.liveLabel}</span>
            </div>

            <div className="flex items-center justify-center gap-2.5 pt-1">
              <StatusIcon className="h-5 w-5 shrink-0" />
              <p className="text-lg sm:text-xl font-bold tracking-tight">
                {statusUI.label}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              {displayNumber && (
                <span>
                  {t.orderNum}:{" "}
                  <strong className="text-ink">#{displayNumber}</strong>
                </span>
              )}
              {rawStatus !== "CANCELLED" && rawStatus !== "NOT_FOUND" && (
                <>
                  {displayNumber && <span className="opacity-40">·</span>}
                  <span>{t.estTime}</span>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-1">
            {orderId && rawStatus !== "NOT_FOUND" && (
              <button
                type="button"
                onClick={handleTrackInMenu}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-ink-foreground shadow-sm transition-colors hover:bg-primary"
              >
                <MapPin className="h-4 w-4" />
                {t.trackInMenu}
              </button>
            )}

            <Link
              to="/menu"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background text-sm font-semibold text-ink transition-colors hover:bg-muted"
            >
              <UtensilsCrossed className="h-4 w-4" />
              {t.backToMenu}
            </Link>
          </div>
        </div>

        {/* Google Review Card */}
        <div className="bg-card border border-border rounded-3xl p-6 shadow-sm text-center space-y-3">
          <div className="flex justify-center gap-1 text-amber-400">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <h2 className="text-base font-bold text-ink">{t.reviewTitle}</h2>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-sm mx-auto">
            {t.reviewDesc}
          </p>
          <div className="pt-1">
            <a
              href={GOOGLE_REVIEW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              <Star className="h-4 w-4 fill-current" />
              {t.reviewBtn}
            </a>
          </div>
        </div>

        {/* Store Phone */}
        <p className="text-center text-xs text-muted-foreground">
          {t.helpText}{" "}
          <a
            href="tel:+302321054111"
            className="inline-flex items-center gap-1 font-semibold text-ink hover:text-primary hover:underline"
          >
            <Phone className="h-3 w-3" />
            23210 54111
          </a>
        </p>
      </div>
    </div>
  );
}