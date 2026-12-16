import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Banknote, CreditCard, Loader2, Minus, Plus, ShoppingBag, X, Clock, Flame, MapPin, Pencil, Trash2, Car, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useCart, type CartLine, DELIVERY_FEES } from "@/lib/cart";
import { formatPrice } from "@/lib/menu";
import { ItemModal } from "@/components/ItemModal";
import { supabase } from "@/lib/supabase";
import { useI18n } from "@/lib/i18n";

type Step = "cart" | "checkout" | "redirect" | "tracking";
type StoreStatus = "OPEN" | "PAUSED" | "CLOSED";

const GOOGLE_REVIEW_LINK = "https://g.page/r/CQGjOh_2adN8EBM/review";

const MIN_ORDER_AMOUNTS: Record<"inner" | "outer", number> = {
  inner: 5,
  outer: 15,
};

const drawerTranslations = {
  el: {
    cartHeader: "ScanEat Καλάθι", checkoutHeader: "Ολοκλήρωση", trackingHeader: "Παρακολούθηση", empty: "Το καλάθι σας είναι άδειο", without: "Χωρίς", total: "Τελικό Σύνολο", continue: "Συνέχεια στην Παραγγελία",
    name: "Ονοματεπώνυμο *", namePh: "π.χ. Γιώργος Παπαδόπουλος", phone: "Τηλέφωνο Επικοινωνίας *", phonePh: "π.χ. 6900000000", address: "Διεύθυνση παράδοσης *", addressPh: "Οδός και αριθμός", floor: "Όροφος", floorPh: "π.χ. 2ος", bell: "Κουδούνι", bellPh: "π.χ. Παπαδόπουλος", comments: "Σχόλια", commentsPh: "Πρόσθετες οδηγίες (προαιρετικό)",
    payment: "Τρόπος πληρωμής", cash: "Αντικαταβολή", card: "Κάρτα", vivaInfo: "Θα μεταφερθείτε με ασφάλεια στο viva.com Smart Checkout.", termsPre: "Έχω διαβάσει και αποδέχομαι τους", termsLink: "Όρους Χρήσης", and: "και την", privacyLink: "Πολιτική Απορρήτου",
    submitViva: "Πληρωμή με viva.com", submitOrder: "Υποβολή Παραγγελίας", redirecting: "Μεταφορά στο viva.com Smart Checkout…", dontClose: "Μην κλείσετε το παράθυρο.", orderSent: "Η Παραγγελία εστάλη!", trackNum: "Αριθμός παρακολούθησης",
    cancelTitle: "Η παραγγελία ακυρώθηκε", cancelDesc: "Το κατάστημα αδυνατεί να εξυπηρετήσει την παραγγελία σας αυτή τη στιγμή.", statusWaiting: "Λήφθηκε", statusWaitingDesc: "Το κατάστημα ελέγχει την παραγγελία.", statusPrep: "Ετοιμάζεται", statusPrepDesc: "Η κατσαρόλα πήρε φωτιά!", statusReady: "Έτοιμη", statusReadyDesc: "Περιμένει τον διανομέα να την παραλάβει.", statusComp: "Στον δρόμο", statusCompDesc: "Έρχεται από στιγμή σε στιγμή!", closeWindow: "Κλείσιμο παραθύρου", toastPrep: "Η παραγγελία σας μπήκε στην κουζίνα!", toastReady: "Η παραγγελία ετοιμάστηκε και περιμένει τον διανομέα!", toastComp: "Ο διανομέας παρέλαβε! Η παραγγελία είναι στον δρόμο!", toastCancel: "Η παραγγελία ακυρώθηκε από το κατάστημα.", errName: "Το όνομα πρέπει να έχει τουλάχιστον 3 χαρακτήρες.", errAddress: "Παρακαλώ συμπληρώστε διεύθυνση.", errPhone: "Το τηλέφωνο πρέπει να αποτελείται από ακριβώς 10 αριθμούς.", errGeneral: "Υπήρξε πρόβλημα με την παραγγελία. Δοκιμάστε ξανά.",
    deliveryZone: "Περιοχή Παράδοσης", inner: "Εντός Σερρών", outer: "Εκτός Σερρών (Περίχωρα)", itemsTotal: "Αξία Προϊόντων", deliveryCost: "Κόστος Διανομής",
    disclaimer: "Παρακαλούμε επιλέξτε τη σωστή ζώνη. Το τελικό κόστος διανομής ενδέχεται να αναπροσαρμοστεί από το κατάστημα βάσει της ακριβούς διεύθυνσης παράδοσης.",
    reviewCta: "Πες μας τη γνώμη σου", reviewBtn: "Αξιολόγηση στο Google", minOrderWarn: "Ελάχιστη παραγγελία για αυτή τη ζώνη:", minOrderAdd: "Προσθέστε ακόμη", allergens: "Αλλεργιογόνα: Για πληροφορίες σχετικά με αλλεργιογόνα καλέστε μας στο 23210 54111 πριν την παραγγελία.",
    storePausedTitle: "Προσωρινή παύση online παραγγελιών", storePausedDesc: "Λόγω αυξημένου φόρτου, δεν δεχόμαστε online παραγγελίες αυτή τη στιγμή. Δοκιμάστε ξανά σε λίγο ή καλέστε στο",
    storeClosedTitle: "Το κατάστημα είναι κλειστό", storeClosedDesc: "Ωράριο λειτουργίας: Δευτέρα–Σάββατο 11:00–17:00. Για πληροφορίες καλέστε στο"
  },

  en: {
    cartHeader: "ScanEat Cart", checkoutHeader: "Checkout", trackingHeader: "Order Tracking", empty: "Your cart is empty", without: "Without", total: "Total Amount", continue: "Continue to Checkout",
    name: "Full Name *", namePh: "e.g. John Doe", phone: "Phone Number *", phonePh: "e.g. 6900000000", address: "Delivery Address *", addressPh: "Street and number", floor: "Floor", floorPh: "e.g. 2nd", bell: "Bell", bellPh: "e.g. Doe", comments: "Comments", commentsPh: "Additional instructions (optional)",
    payment: "Payment Method", cash: "Cash on Delivery", card: "Credit/Debit Card", vivaInfo: "You will be securely redirected to viva.com Smart Checkout.", termsPre: "I have read and accept the", termsLink: "Terms of Use", and: "and the", privacyLink: "Privacy Policy",
    submitViva: "Pay with viva.com", submitOrder: "Submit Order", redirecting: "Redirecting to viva.com Smart Checkout…", dontClose: "Please do not close this window.", orderSent: "Order Sent!", trackNum: "Tracking number",
    cancelTitle: "Order Cancelled", cancelDesc: "The restaurant is unable to fulfill your order at this time.", statusWaiting: "Received", statusWaitingDesc: "The restaurant is reviewing your order.", statusPrep: "Preparing", statusPrepDesc: "Your meal is being cooked!", statusReady: "Ready", statusReadyDesc: "Waiting for the courier to pick it up.", statusComp: "On the Way", statusCompDesc: "Arriving shortly!", closeWindow: "Close window", toastPrep: "Your order is now in the kitchen!", toastReady: "Your order is ready and waiting for the courier!", toastComp: "The courier has picked up your order! It's on the way!", toastCancel: "Your order was cancelled by the restaurant.", errName: "Name must be at least 3 characters long.", errAddress: "Please provide a delivery address.", errPhone: "Phone must consist of exactly 10 digits.", errGeneral: "There was a problem with your order. Please try again.",
    deliveryZone: "Delivery Area", inner: "Inside Serres", outer: "Outside Serres (Suburbs)", itemsTotal: "Items Value", deliveryCost: "Delivery Fee",
    disclaimer: "Please select the correct zone. The final delivery fee may be adjusted by the store based on the exact delivery address.",
    reviewCta: "Tell us your opinion", reviewBtn: "Review us on Google",
    minOrderWarn: "Minimum order for this zone:", minOrderAdd: "Add", allergens: "Allergens: For allergen information please call us at 23210 54111 before ordering.",
    storePausedTitle: "Online orders are temporarily paused", storePausedDesc: "Due to high demand, online ordering is temporarily unavailable. Please try again shortly or call",
    storeClosedTitle: "The store is currently closed", storeClosedDesc: "Opening hours: Mon–Sat 11:00–17:00. For info please call"
  },

  bg: {
    cartHeader: "ScanEat Количка", checkoutHeader: "Завършване", trackingHeader: "Проследяване", empty: "Количката ви е празна", without: "Без", total: "Общо", continue: "Продължи към поръчка",
    name: "Име и Фамилия *", namePh: "напр. Иван Иванов", phone: "Телефон *", phonePh: "напр. 6900000000", address: "Адрес за доставка *", addressPh: "Улица и номер", floor: "Етаж", floorPh: "напр. 2-ри", bell: "Звънец", bellPh: "напр. Иванов", comments: "Коментари", commentsPh: "Допълнителни инструкции (по избор)",
    payment: "Начин на плащане", cash: "Наложен платеж", card: "Кредитна/Дебитна карта", vivaInfo: "Ще бъдете пренасочени сигурно към viva.com Smart Checkout.", termsPre: "Прочетох и приемам", termsLink: "Условията за ползване", and: "и", privacyLink: "Политиката за поверителност",
    submitViva: "Плати с viva.com", submitOrder: "Изпрати поръчка", redirecting: "Пренасочване към viva.com Smart Checkout…", dontClose: "Моля, не затваряйте този прозорец.", orderSent: "Поръчката е изпратена!", trackNum: "Номер за проследяване",
    cancelTitle: "Поръчката е отменена", cancelDesc: "В момента ресторантът не може да изпълни вашата поръчка.", statusWaiting: "Получена", statusWaitingDesc: "Ресторантът преглежда вашата поръчка.", statusPrep: "Приготвя се", statusPrepDesc: "Ястието ви се готви!", statusReady: "Готова", statusReadyDesc: "Чака куриера да я вземе.", statusComp: "На път", statusCompDesc: "Пристига скоро!", closeWindow: "Затвори прозореца", toastPrep: "Поръчката ви е в кухнята!", toastReady: "Поръчката ви е готова и чака куриера!", toastComp: "Куриерът взе поръчката ви! Тя е на път!", toastCancel: "Поръчката ви беше отменена от ресторанта.", errName: "Името трябва да съдържа поне 3 знака.", errAddress: "Моля, въведете адрес за доставка.", errPhone: "Телефонът трябва да съдържа точно 10 цифри.", errGeneral: "Възникна проблем с поръчката ви. Моля, опитайте отново.",
    deliveryZone: "Район за доставка", inner: "В рамките на Серес", outer: "Извън Серес", itemsTotal: "Стойност на артикулите", deliveryCost: "Такса за доставка",
    disclaimer: "Моля, изберете правилната зона. Окончателната такса за доставка може да бъде коригирана от магазина въз основа на точния адрес.",
    reviewCta: "Споделете вашето мнение", reviewBtn: "Оценете ни в Google", minOrderWarn: "Минимална поръчка за тази зона:", minOrderAdd: "Добавете още", allergens: "Алергени: За информация относно алергени, обадете ни се на 23210 54111 преди поръчка.",
    storePausedTitle: "Онлайн поръчките са временно на пауза", storePausedDesc: "Поради натовареност временно не приемаме онлайн поръчки. Опитайте по-късно или се обадете на",
    storeClosedTitle: "Магазинът е затворен", storeClosedDesc: "Работно време: Пон–Съб 11:00–17:00. За информация се обадете на"
  }
};

export function CartDrawer() {
  const { open, setOpen, lines, itemsTotal, total, deliveryZone, setDeliveryZone, setQty, clear } = useCart();
  const { lang, getLocalizedField } = useI18n();

  const t = (key: keyof typeof drawerTranslations.el) => drawerTranslations[lang][key] || drawerTranslations.el[key];

  const [step, setStep] = useState<Step>("cart");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [floor, setFloor] = useState("");
  const [bell, setBell] = useState("");
  const [comments, setComments] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [payment, setPayment] = useState<"cash" | "card">("cash");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingLine, setEditingLine] = useState<CartLine | null>(null);
  const [trackingId, setTrackingId] = useState<number | null>(null);
  const [trackingDisplayNum, setTrackingDisplayNum] = useState<number | null>(null);
  const [orderStatus, setOrderStatus] = useState<string>("WAITING");
  const [ingredientDataMap, setIngredientDataMap] = useState<Record<string, any>>({});
  const [storeStatus, setStoreStatus] = useState<StoreStatus>("OPEN");

  const isAcceptingOrders = storeStatus === "OPEN";
  const minOrder = MIN_ORDER_AMOUNTS[deliveryZone];
  const missingForMin = Math.max(0, Number((minOrder - itemsTotal).toFixed(2)));

  useEffect(() => {
    const fetchIngs = async () => {
      const { data } = await supabase.from('ingredients').select('*').eq('restaurant_id', 5);
      if (data) {
        const ingMap: Record<string, any> = {};
        data.forEach(d => ingMap[d.name] = d);
        setIngredientDataMap(ingMap);
      }
    };
    fetchIngs();
  }, []);

  // Έλεγχος & Realtime ενημέρωση κατάστασης καταστήματος (OPEN / PAUSED / CLOSED)
  useEffect(() => {
    const resolveStatus = (row: any): StoreStatus => {
      if (row?.store_status === "OPEN" || row?.store_status === "PAUSED" || row?.store_status === "CLOSED") {
        return row.store_status;
      }
      return row?.is_accepting_orders === false ? "CLOSED" : "OPEN";
    };

    const loadStoreStatus = async () => {
      const { data } = await supabase
        .from("restaurants")
        .select("store_status, is_accepting_orders")
        .eq("slug", "ola-katsarola")
        .single();
      if (data) setStoreStatus(resolveStatus(data));
    };

    loadStoreStatus();

    const statusChannel = supabase
      .channel("store-accepting-status")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "restaurants" },
        (payload: any) => {
          if (payload.new?.slug === "ola-katsarola") {
            setStoreStatus(resolveStatus(payload.new));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(statusChannel);
    };
  }, []);

  useEffect(() => {
    const handleOpenTracking = (e: any) => {
      setTrackingId(e.detail.orderId);
      setTrackingDisplayNum(e.detail.dailyOrderNumber || null);
      setOrderStatus(e.detail.status);
      setStep("tracking");
      setOpen(true);
    };
    window.addEventListener("scaneat_open_tracking", handleOpenTracking);
    return () => window.removeEventListener("scaneat_open_tracking", handleOpenTracking);
  }, [setOpen]);

  const close = () => {
    setOpen(false);
    setTimeout(() => { if (step !== "tracking") setStep("cart"); }, 300);
  };

  // Αν ο πελάτης γυρίσει με Back από τη Viva (bfcache), ξεκολλάει από την οθόνη "redirect"
  useEffect(() => {
    const handlePageShow = () => {
      if (step === "redirect") {
        setStep("cart");
        setIsSubmitting(false);
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [step]);

  useEffect(() => {
    if (!trackingId) return;

    supabase
      .from('order_tracking')
      .select('daily_order_number, prep_status')
      .eq('order_id', trackingId)
      .single()
      .then(({ data }) => {
        if (data) {
          setTrackingDisplayNum(data.daily_order_number || trackingId);
          if (data.prep_status) setOrderStatus(data.prep_status);
        }
      });

    const channel = supabase
      .channel(`order-tracking-${trackingId}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'order_tracking', filter: `order_id=eq.${trackingId}` },
        (payload) => {
          setOrderStatus(payload.new['prep_status']);
          if (payload.new['prep_status'] === "PREPARING") toast.success(t('toastPrep'));
          if (payload.new['prep_status'] === "READY") toast.success(t('toastReady'));
          if (payload.new['prep_status'] === "COMPLETED") toast.success(t('toastComp'));
          if (payload.new['prep_status'] === "CANCELLED") toast.error(t('toastCancel'));
        }
      ).subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [trackingId, lang]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAcceptingOrders) {
      toast.error(storeStatus === "PAUSED" ? t('storePausedTitle') : t('storeClosedTitle'));
      return;
    }
    if (missingForMin > 0) {
      toast.error(`${t('minOrderWarn')} ${formatPrice(minOrder)}`);
      return;
    }
    if (name.trim().length < 3) { toast.error(t('errName')); return; }
    if (!address.trim()) { toast.error(t('errAddress')); return; }
    if (!/^\d{10}$/.test(phone)) { toast.error(t('errPhone')); return; }
    setIsSubmitting(true);
    try {
      const payloadItems = lines.map((line) => {
        const rawDbId = (line.rawItem as any)?.raw?.id ?? line.itemId;
        const isIndividual =
          line.name.includes("(Ατομικό)") ||
          line.name.includes("(Individual)") ||
          line.name.includes("(Единична)");

        return {
          id: rawDbId,
          variant: isIndividual ? "individual" : "standard",
          quantity: line.qty,
          removedIngredients: line.removed,
          itemNote: line.note || "",
        };
      });

      const orderNotes = [
        floor && `Όροφος: ${floor}`,
        bell && `Κουδούνι: ${bell}`,
        comments && `${comments}`,
      ].filter(Boolean).join(" | ");

      if (payment === "card") {
        setStep("redirect");
      }

      const { data: orderResult, error: orderError } = await supabase.functions.invoke("create-order", {
        body: {
          restaurantSlug: "ola-katsarola",
          customerName: name.trim(),
          customerPhone: phone.trim(),
          customerAddress: address.trim(),
          notes: orderNotes,
          deliveryZone,
          paymentMethod: payment === "card" ? "CARD" : "CASH",
          items: payloadItems,
        },
      });

      if (orderError || !orderResult?.orderId) {
        throw new Error(orderResult?.error || orderError?.message || "Order creation failed");
      }

      localStorage.setItem("lastOrderId", String(orderResult.orderId));

      if (payment === "card") {
        if (!orderResult.checkoutUrl) {
          throw new Error("Αποτυχία δημιουργίας πληρωμής viva.com.");
        }
        sessionStorage.setItem("viva_pending_order_id", String(orderResult.orderId));
        window.location.href = orderResult.checkoutUrl;
        return;
      }

      const savedOrders = localStorage.getItem("scaneat_active_orders");
      let activeList: number[] = [];
      if (savedOrders) { try { activeList = JSON.parse(savedOrders); } catch { activeList = []; } }
      if (!activeList.includes(orderResult.orderId)) {
        activeList.push(orderResult.orderId);
        localStorage.setItem("scaneat_active_orders", JSON.stringify(activeList));
        window.dispatchEvent(new Event("scaneat_new_order_added"));
      }

      setTrackingId(orderResult.orderId);
      setTrackingDisplayNum(orderResult.dailyOrderNumber || orderResult.orderId);
      setOrderStatus(orderResult.prepStatus || "WAITING");
      clear();
      setStep("tracking");
    } catch (err) {
      console.error("Σφάλμα καταχώρησης:", err);
      toast.error(t('errGeneral'));
      setStep("checkout");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepStatus = (stepName: string) => {
    const order = ["WAITING", "PREPARING", "READY", "COMPLETED"];
    const currentIndex = order.indexOf(orderStatus);
    const stepIndex = order.indexOf(stepName);
    if (orderStatus === "CANCELLED") return "cancelled";
    if (stepIndex < currentIndex) return "completed";
    if (stepIndex === currentIndex) return "active";
    return "pending";
  };

  const storeStatusBanner = storeStatus === "PAUSED" ? (
    <div className="mb-3 rounded-xl border border-amber-300/70 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950">
      <p className="font-bold">{t('storePausedTitle')}</p>
      <p className="mt-0.5 leading-snug">
        {t('storePausedDesc')}{" "}
        <a href="tel:2321054111" className="font-bold underline">23210 54111</a>.
      </p>
    </div>
  ) : storeStatus === "CLOSED" ? (
    <div className="mb-3 rounded-xl border border-red-300/70 bg-red-50 px-3.5 py-2.5 text-xs text-red-900">
      <p className="font-bold">{t('storeClosedTitle')}</p>
      <p className="mt-0.5 leading-snug">
        {t('storeClosedDesc')}{" "}
        <a href="tel:2321054111" className="font-bold underline">23210 54111</a>.
      </p>
    </div>
  ) : null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-ink/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
            <motion.aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-soft" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}>
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5">
                <div className="flex items-center gap-2">
                  {step === "checkout" && <button onClick={() => setStep("cart")} aria-label="Πίσω" className="-ml-2 flex h-10 w-10 items-center justify-center"><ArrowLeft className="h-5 w-5" /></button>}
                  <h2 className="text-xl font-bold">{step === "checkout" ? t('checkoutHeader') : step === "tracking" ? t('trackingHeader') : t('cartHeader')}</h2>
                </div>
                <button onClick={close} aria-label="Κλείσιμο" className="flex h-10 w-10 items-center justify-center rounded-full bg-muted hover:bg-border transition-colors"><X className="h-5 w-5" /></button>
              </div>

              {step === "cart" && (
                <>
                  <div className="flex-1 overflow-y-auto px-5 py-4">
                    {lines.length === 0 ? (
                      <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
                        <ShoppingBag className="mb-3 h-10 w-10" />
                        <p>{t('empty')}</p>
                      </div>
                    ) : (
                      <ul className="divide-y divide-border">
                        {lines.map((l) => {
                          let displayItemName = "";
                          const sourceData = (l.rawItem || l) as any;

                          if (lang === 'en') displayItemName = sourceData.name_en || sourceData.raw?.name_en || l.name;
                          else if (lang === 'bg') displayItemName = sourceData.name_bg || sourceData.raw?.name_bg || l.name;
                          else displayItemName = sourceData.name_el || sourceData.raw?.name || l.name;

                          displayItemName = displayItemName.replace(" (Ατομικό)", "").replace(" (Μερίδα)", "").replace(" (Portion)", "").replace(" (Individual)", "").replace(" (Единична)", "").replace(" (Порция)", "");

                          if (l.name.includes("(Ατομικό)") || l.name.includes("Единична")) displayItemName += lang === 'en' ? " (Individual)" : lang === 'bg' ? " (Единична)" : " (Ατομικό)";
                          else if (l.name.includes("(Μερίδα)") || l.name.includes("Порция")) displayItemName += lang === 'en' ? " (Portion)" : lang === 'bg' ? " (Порция)" : " (Μερίδα)";

                          const translatedRemoved = l.removed.map(ing => {
                            const ingObj = ingredientDataMap[ing];
                            if (!ingObj) return ing;
                            if (lang === 'en') return ingObj.name_en || ingObj.name;
                            if (lang === 'bg') return ingObj.name_bg || ingObj.name;
                            return ingObj.name;
                          });

                          return (
                            <li key={l.key} className="flex items-center gap-3 py-4">
                              <button onClick={() => setEditingLine(l)} className="flex-1 text-left group rounded-xl p-2 -ml-2 transition-colors hover:bg-muted/50">
                                <div className="flex items-center gap-2">
                                  <p className="font-semibold group-hover:text-primary transition-colors">{displayItemName}</p>
                                  <Pencil className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                {l.removed.length > 0 && <p className="mt-1 text-xs text-primary">{t('without')}: {translatedRemoved.join(", ")}</p>}
                                {l.note && <p className="mt-1 text-xs text-muted-foreground italic">"{l.note}"</p>}
                                <p className="mt-1 text-sm font-medium text-muted-foreground">{formatPrice(l.price * l.qty)}</p>
                              </button>

                              <div className="flex shrink-0 items-center gap-2">
                                <div className="flex h-10 items-center rounded-full border border-border">
                                  <button aria-label="Μείωση" onClick={() => setQty(l.key, l.qty - 1)} className="flex h-10 w-9 items-center justify-center"><Minus className="h-4 w-4" /></button>
                                  <span className="w-5 text-center text-sm font-semibold">{l.qty}</span>
                                  <button aria-label="Αύξηση" onClick={() => setQty(l.key, l.qty + 1)} className="flex h-10 w-9 items-center justify-center"><Plus className="h-4 w-4" /></button>
                                </div>
                                <button aria-label="Διαγραφή" onClick={() => setQty(l.key, 0)} className="flex h-10 w-10 items-center justify-center rounded-full text-destructive/80 transition-colors hover:bg-destructive/10 hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                  <div className="shrink-0 border-t border-border p-5 bg-background">
                    {storeStatusBanner}
                    <div className="mb-4 flex justify-between text-lg font-bold"><span>{t('itemsTotal')}</span><span>{formatPrice(itemsTotal)}</span></div>
                    <motion.button whileTap={{ scale: 0.97 }} disabled={lines.length === 0 || !isAcceptingOrders} onClick={() => setStep("checkout")} className="flex h-14 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-40 disabled:cursor-not-allowed transition-colors hover:bg-primary/90 shadow-soft">
                      {t('continue')}
                    </motion.button>
                  </div>
                </>
              )}

              {step === "checkout" && (
                <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
                  <div className="flex-1 space-y-4 overflow-y-auto px-5 py-6">
                    <label className="block"><span className="mb-2 block text-sm font-medium">{t('name')}</span><input required minLength={3} value={name} onChange={(e) => setName(e.target.value)} placeholder={t('namePh')} className="h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:ring-2 focus:ring-ring" /></label>
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium">{t('phone')}</span>
                      <input required type="tel" pattern="\d{10}" maxLength={10} value={phone} onInvalid={(e) => (e.target as HTMLInputElement).setCustomValidity(t('errPhone'))} onChange={(e) => { (e.target as HTMLInputElement).setCustomValidity(""); setPhone(e.target.value.replace(/\D/g, '')); }} placeholder={t('phonePh')} className="h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:ring-2 focus:ring-ring" />
                    </label>
                    <label className="block"><span className="mb-2 block text-sm font-medium">{t('address')}</span><input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder={t('addressPh')} className="h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:ring-2 focus:ring-ring" /></label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="block"><span className="mb-2 block text-sm font-medium">{t('floor')}</span><input value={floor} onChange={(e) => setFloor(e.target.value)} placeholder={t('floorPh')} className="h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:ring-2 focus:ring-ring" /></label>
                      <label className="block"><span className="mb-2 block text-sm font-medium">{t('bell')}</span><input value={bell} onChange={(e) => setBell(e.target.value)} placeholder={t('bellPh')} className="h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:ring-2 focus:ring-ring" /></label>
                    </div>
                    <label className="block">
                      <span className="mb-2 flex justify-between text-sm font-medium"><span>{t('comments')}</span><span className="text-muted-foreground text-xs">{comments.length}/50</span></span>
                      <input value={comments} onChange={(e) => setComments(e.target.value)} maxLength={50} placeholder={t('commentsPh')} className="h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:ring-2 focus:ring-ring" />
                    </label>

                    <div className="pt-2">
                      <span className="mb-2 block text-sm font-medium">{t('deliveryZone')}</span>
                      <div className="grid grid-cols-2 gap-2">
                        {([["inner", t('inner'), formatPrice(DELIVERY_FEES.inner), MapPin], ["outer", t('outer'), formatPrice(DELIVERY_FEES.outer), Car]] as const).map(([v, label, priceLabel, Icon]) => (
                          <button
                            type="button"
                            key={v}
                            onClick={() => setDeliveryZone(v as any)}
                            className={`flex flex-col items-center justify-center gap-1 rounded-xl p-3 text-sm transition-all ${deliveryZone === v ? "bg-ink text-ink-foreground shadow-md ring-2 ring-ink/20" : "bg-card text-muted-foreground hover:bg-border/50 border border-border"}`}
                          >
                            <div className="flex items-center gap-2 font-semibold"><Icon className="h-4 w-4" /> {label}</div>
                            <span className={`text-xs ${deliveryZone === v ? "text-ink-foreground/80" : "text-muted-foreground/80"}`}>+{priceLabel}</span>
                          </button>
                        ))}
                      </div>
                      <p className="mt-3 text-[10px] text-muted-foreground italic flex items-start gap-1.5 leading-tight">
                        <span className="text-amber-500">💡</span>
                        <span>{t('disclaimer')}</span>
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border/50">
                      <span className="mb-2 block text-sm font-medium">{t('payment')}</span>
                      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1">
                        {([["cash", t('cash'), Banknote], ["card", t('card'), CreditCard]] as const).map(([v, label, Icon]) => (
                          <button type="button" key={v} onClick={() => setPayment(v)} className={`flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors ${payment === v ? "bg-ink text-ink-foreground shadow-sm" : "text-muted-foreground hover:bg-border/50"}`}><Icon className="h-4 w-4" /> {label}</button>
                        ))}
                      </div>

                      {/* Official viva.com payment badge */}
                      <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-medium text-muted-foreground">
                            {lang === "en" ? "Secured by" : lang === "bg" ? "Защитено от" : "Ασφαλείς πληρωμές"}
                          </span>
                          <svg
                            aria-label="viva.com"
                            viewBox="0 0 112 24"
                            className="h-4 w-auto"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <text
                              x="0"
                              y="18"
                              fill="#1B1F3B"
                              fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
                              fontWeight="800"
                              fontSize="19"
                              letterSpacing="-0.5"
                            >
                              viva
                              <tspan fill="#00C4B4">.</tspan>
                              com
                            </text>
                          </svg>
                        </div>
                        <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">
                          VISA · Mastercard
                        </span>
                      </div>

                      {payment === "card" && <p className="mt-2 text-xs text-muted-foreground">{t('vivaInfo')}</p>}
                    </div>
                  </div>
                  <div className="shrink-0 border-t border-border p-5 bg-background shadow-lg">
                    <div className="mb-3 flex flex-col gap-1">
                      <div className="flex justify-between text-sm text-muted-foreground"><span>{t('itemsTotal')}</span><span>{formatPrice(itemsTotal)}</span></div>
                      <div className="flex justify-between text-sm text-muted-foreground"><span>{t('deliveryCost')}</span><span>{formatPrice(DELIVERY_FEES[deliveryZone])}</span></div>
                      <div className="mt-1 flex justify-between text-lg font-bold pt-2 border-t border-border/50"><span>{t('total')}</span><span className="text-primary">{formatPrice(total)}</span></div>
                    </div>

                    {storeStatusBanner}

                    {missingForMin > 0 && (
                      <div className="mb-3 rounded-xl border border-amber-300/60 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                        {t('minOrderWarn')} <strong>{formatPrice(minOrder)}</strong> ({t('minOrderAdd')} {formatPrice(missingForMin)}).
                      </div>
                    )}

                    <p className="mb-3 text-[10px] leading-snug text-muted-foreground">
                      {t('allergens')}
                    </p>

                    <label className="mb-4 flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" required checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 rounded border-input text-primary focus:ring-primary" />
                      <span className="text-[11px] text-muted-foreground leading-snug">
                        {t('termsPre')} <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">{t('termsLink')}</a> {t('and')} <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline hover:text-primary/80">{t('privacyLink')}</a>.
                      </span>
                    </label>
                    <button disabled={isSubmitting || !acceptedTerms || missingForMin > 0 || !isAcceptingOrders} type="submit" className="flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors hover:bg-primary/90">
                      {isSubmitting ? <Loader2 className="h-6 w-6 animate-spin" /> : (payment === "card" ? t('submitViva') : t('submitOrder'))}
                    </button>
                  </div>
                </form>
              )}

              {step === "redirect" && (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  <p className="text-lg font-semibold">{t('redirecting')}</p>
                  <p className="text-sm text-muted-foreground">{t('dontClose')}</p>
                </div>
              )}

              {step === "tracking" && (
                <div className="flex flex-1 flex-col bg-card px-6 py-8 overflow-y-auto">
                  <div className="text-center mb-10">
                    <p className="font-display text-2xl font-bold text-ink">{t('orderSent')}</p>
                    <p className="text-sm text-muted-foreground mt-2">{t('trackNum')}: #{trackingDisplayNum || trackingId}</p>
                  </div>
                  {orderStatus === "CANCELLED" ? (
                    <div className="flex flex-col items-center justify-center p-6 bg-red-50 rounded-2xl border border-red-100 text-center">
                      <X className="h-12 w-12 text-red-500 mb-3" />
                      <h3 className="text-lg font-bold text-red-700">{t('cancelTitle')}</h3>
                      <p className="text-sm text-red-600 mt-2">{t('cancelDesc')}</p>
                    </div>
                  ) : (
                    <>
                      <div className="relative pl-6 space-y-10 border-l-2 border-border ml-4">
                        <div className="relative">
                          <div className={`absolute -left-[35px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-card ${getStepStatus("WAITING") === "completed" || getStepStatus("WAITING") === "active" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}><Clock className="h-4 w-4" /></div>
                          <div className={getStepStatus("WAITING") === "active" ? "opacity-100" : "opacity-50"}><h4 className={`text-base font-bold ${getStepStatus("WAITING") === "active" ? "text-primary" : "text-ink"}`}>{t('statusWaiting')}</h4><p className="text-sm text-muted-foreground">{t('statusWaitingDesc')}</p></div>
                        </div>
                        <div className="relative">
                          <div className={`absolute -left-[35px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-card ${getStepStatus("PREPARING") === "completed" || getStepStatus("PREPARING") === "active" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}><Flame className="h-4 w-4" /></div>
                          <div className={getStepStatus("PREPARING") === "active" ? "opacity-100" : "opacity-50"}><h4 className={`text-base font-bold ${getStepStatus("PREPARING") === "active" ? "text-primary" : "text-ink"}`}>{t('statusPrep')}</h4><p className="text-sm text-muted-foreground">{t('statusPrepDesc')}</p></div>
                        </div>
                        <div className="relative">
                          <div className={`absolute -left-[35px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-card ${getStepStatus("READY") === "completed" || getStepStatus("READY") === "active" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}><ShoppingBag className="h-4 w-4" /></div>
                          <div className={getStepStatus("READY") === "active" ? "opacity-100" : "opacity-50"}><h4 className={`text-base font-bold ${getStepStatus("READY") === "active" ? "text-primary" : "text-ink"}`}>{t('statusReady')}</h4><p className="text-sm text-muted-foreground">{t('statusReadyDesc')}</p></div>
                        </div>
                        <div className="relative">
                          <div className={`absolute -left-[35px] flex h-8 w-8 items-center justify-center rounded-full border-4 border-card ${getStepStatus("COMPLETED") === "active" ? "bg-emerald-600 text-white" : "bg-muted text-muted-foreground"}`}><MapPin className="h-4 w-4" /></div>
                          <div className={getStepStatus("COMPLETED") === "active" ? "opacity-100" : "opacity-50"}><h4 className={`text-base font-bold ${getStepStatus("COMPLETED") === "active" ? "text-emerald-600" : "text-ink"}`}>{t('statusComp')}</h4><p className="text-sm text-muted-foreground">{t('statusCompDesc')}</p></div>
                        </div>
                      </div>

                      <div className="mt-10 rounded-2xl bg-primary/5 border border-primary/10 p-5 text-center shadow-sm">
                        <p className="text-sm font-bold text-ink mb-3">{t('reviewCta')}</p>
                        <a
                          href={GOOGLE_REVIEW_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-xs font-bold text-primary shadow-sm hover:bg-muted transition-colors border border-border"
                        >
                          <Star className="h-3.5 w-3.5 mr-1.5 fill-primary" /> {t('reviewBtn')}
                        </a>
                      </div>
                    </>
                  )}
                  <div className="mt-auto pt-8">
                    <button onClick={() => { setStep("cart"); setOpen(false); setTrackingId(null); }} className="h-12 w-full rounded-full bg-ink font-semibold text-ink-foreground hover:bg-primary transition-colors">{t('closeWindow')}</button>
                  </div>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
      <ItemModal item={editingLine?.rawItem || null} editLine={editingLine} onClose={() => setEditingLine(null)} />
    </>
  );
}