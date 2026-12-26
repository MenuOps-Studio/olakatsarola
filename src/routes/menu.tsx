import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Plus, CookingPot } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ItemModal } from "@/components/ItemModal";
import { CAT_IMAGES, formatPrice, type MenuItem, type Category } from "@/lib/menu";
import { supabase } from "@/lib/supabase";
import { CategoryCarousel } from "@/components/CategoryCarousel";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { CateringBanner } from "@/components/CateringBanner";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Κατάλογος & Online Παραγγελία | Όλα Κατσαρόλα Σέρρες" },
      { name: "description", content: "Δείτε τον σημερινό κατάλογο του Όλα Κατσαρόλα στις Σέρρες: μαγειρευτά, όσπρια, σούπες, κρεατικά και θαλασσινά. Κάντε online παραγγελία delivery εύκολα." },
      { property: "og:title", content: "Μενού & Online Παραγγελία | Όλα Κατσαρόλα Σέρρες" },
      { property: "og:description", content: "Δείτε όλα τα σημερινά μαγειρευτά και παραγγείλετε online με delivery στις Σέρρες." },
      { property: "og:url", content: "https://olakatsarola.gr/menu" },
    ],
    links: [{ rel: "canonical", href: "https://olakatsarola.gr/menu" }],
  }),

  component: MenuPage,
});

function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [active, setActive] = useState("");
  const [ingredientsMap, setIngredientsMap] = useState<Record<string, any>>({});

  const stickyBarRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const pillButtonsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const isClickScrolling = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hashHandled = useRef(false);

  const { lines } = useCart();
  const { t, getLocalizedField } = useI18n();

  // Υπολογίζει δυναμικά το ακριβές offset κάτω από το header + sticky μπάρα κατηγοριών
  const getStickyOffset = useCallback(() => {
    const bar = stickyBarRef.current;
    if (!bar) return 140;
    return Math.ceil(bar.getBoundingClientRect().bottom) + 16;
  }, []);

  // Οριζόντιο κεντράρισμα του ενεργού pill ΧΩΡΙΣ scrollIntoView (για να μην κόβει το κάθετο scroll)
  const centerActivePill = useCallback((id: string) => {
    const container = pillsRef.current;
    const pill = pillButtonsRef.current[id];
    if (!container || !pill) return;

    const targetLeft =
      pill.offsetLeft - container.clientWidth / 2 + pill.offsetWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const element = document.getElementById(id);
      if (!element) return;
      const offset = getStickyOffset();
      const targetTop =
        element.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
    },
    [getStickyOffset]
  );

  useEffect(() => {
    async function fetchMenu() {
      const { data: ingData } = await supabase
        .from("ingredients")
        .select("*")
        .eq("restaurant_id", 5);

      if (ingData) {
        const ingMap: Record<string, any> = {};
        ingData.forEach((d) => (ingMap[d.name] = d));
        setIngredientsMap(ingMap);
      }

      const { data, error } = await supabase
        .from("menu_items")
        .select("*, restaurants!inner(slug, category_order)")
        .eq("restaurants.slug", "ola-katsarola")
        .order("sort_order", { ascending: true, nullsFirst: false });

      if (error) {
        console.error("Σφάλμα φόρτωσης μενού:", error);
        setLoading(false);
        return;
      }

      const grouped = data.reduce((acc: Category[], item: any) => {
        if (item.status === "HIDDEN") return acc;
        let catObj = acc.find((c) => c.name === item.category);

        if (!catObj) {
          catObj = {
            id: (item.category || "Άλλο").replace(/[\s/-]+/g, "-"),
            name: item.category || "Άλλο",
            images: CAT_IMAGES[item.category] || [
              "https://placehold.co/1200x600/111/fff?text=No+Image",
            ],
            items: [],
          };
          acc.push(catObj);
        }

        let ings: string[] = [];
        try {
          ings =
            typeof item.ingredients === "string"
              ? JSON.parse(item.ingredients)
              : item.ingredients || [];
        } catch (e) {}

        catObj!.items.push({
          id: item.id.toString(),
          name: item.name,
          description: item.description_el || item.description || "",
          price: Number(item.price),
          price_individual: item.price_individual
            ? Number(item.price_individual)
            : null,
          ingredients: ings,
          status: item.status,
          sort_order: item.sort_order,
          raw: item,
        } as any);

        return acc;
      }, []);

      const fallbackOrder = [
        "Σαλάτες",
        "Ορεκτικά",
        "Χοιρινό",
        "Μοσχάρι",
        "Κοτόπουλο",
        "Αρνί-Κουνέλι",
        "Όλα με Κιμά",
        "Χωρίς Κρέας",
        "Όσπρια",
        "Ψάρια-Θαλασσινά",
        "Σούπες",
        "Ζυμαρικά",
        "Risotto",
        "Αναψυκτικά",
        "Μπύρες-Ποτά",
      ];

      const restaurantData = Array.isArray(data?.[0]?.restaurants)
        ? data[0].restaurants[0]
        : data?.[0]?.restaurants;

      const dbOrder = Array.isArray(restaurantData?.category_order)
        ? restaurantData.category_order
        : [];

      const catOrder = dbOrder.length > 0 ? dbOrder : fallbackOrder;

      grouped.sort((a, b) => {
        const idxA = catOrder.indexOf(a.name);
        const idxB = catOrder.indexOf(b.name);
        return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
      });

      setCategories(grouped);
      setLoading(false);
    }

    fetchMenu();

    const channel = supabase
      .channel("menu-updates")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "menu_items" },
        () => fetchMenu()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "ingredients" },
        () => fetchMenu()
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "restaurants" },
        () => fetchMenu()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const unlockClickScroll = useCallback(() => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }
    isClickScrolling.current = false;
  }, []);

  const go = useCallback(
    (id: string) => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

      isClickScrolling.current = true;
      setActive(id);
      centerActivePill(id);
      scrollToSection(id);

      scrollTimeoutRef.current = setTimeout(() => {
        isClickScrolling.current = false;
        scrollTimeoutRef.current = null;
      }, 1200);
    },
    [centerActivePill, scrollToSection]
  );

  // Αρχική επιλογή & hash navigation (#category)
  useEffect(() => {
    if (categories.length > 0 && !hashHandled.current) {
      const hash = window.location.hash;
      const hashId = hash ? decodeURIComponent(hash.replace("#", "")) : "";
      const firstCat = categories[0];

      if (hashId && categories.some((c) => c.id === hashId)) {
        setTimeout(() => go(hashId), 120);
      } else if (firstCat) {
        setActive((prev) => prev || firstCat.id);
      }
      hashHandled.current = true;
    }
  }, [categories, go]);

  // Ακριβής Scroll-Spy (λειτουργεί τέλεια σε πολύ μεγάλες και πολύ μικρές κατηγορίες)
  useEffect(() => {
    if (categories.length === 0) return;

    let rafId: number | null = null;

    const updateActiveOnScroll = () => {
      rafId = null;
      if (isClickScrolling.current) return;

      const firstCat = categories[0];
      const lastCat = categories[categories.length - 1];
      if (!firstCat || !lastCat) return;

      const triggerLine = getStickyOffset() + 24;

      // Αν ο χρήστης έφτασε στο τέλος της σελίδας, ενεργοποιεί την τελευταία κατηγορία
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActive((prev) => (prev !== lastCat.id ? lastCat.id : prev));
        return;
      }

      // Βρίσκει την τελευταία κατηγορία της οποίας η κορυφή πέρασε το triggerLine
      let currentId = firstCat.id;
      for (const c of categories) {
        const el = document.getElementById(c.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerLine) {
          currentId = c.id;
        } else {
          break;
        }
      }

      setActive((prev) => (prev !== currentId ? currentId : prev));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveOnScroll);
    };

    const onScrollEnd = () => {
      if (isClickScrolling.current) {
        unlockClickScroll();
      }
    };

    const onUserInterrupt = () => {
      if (isClickScrolling.current) {
        unlockClickScroll();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });
    window.addEventListener("wheel", onUserInterrupt, { passive: true });
    window.addEventListener("touchstart", onUserInterrupt, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
    };
  }, [categories, getStickyOffset, unlockClickScroll]);

  // Κεντράρει το ενεργό pill όταν αλλάζει από scroll
  useEffect(() => {
    if (active) {
      centerActivePill(active);
    }
  }, [active, centerActivePill]);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          {t("menuSubtitle")}
        </p>
        <h1 className="mt-2 text-4xl font-bold md:text-5xl">
          {t("menuTitle")}
        </h1>
      </div>

      {loading ? (
        <div className="grid min-h-[50vh] place-items-center">
          <div className="text-xl font-bold text-primary animate-pulse">
            {t("loading")}
          </div>
        </div>
      ) : (
        <>
          <div
            ref={stickyBarRef}
            className="glass sticky top-16 z-30 mt-6 border-y border-border/60 shadow-sm"
          >
            <div
              ref={pillsRef}
              className="no-scrollbar mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3"
            >
              {categories.map((c) => {
                const firstItemRaw = (c.items[0] as any)?.raw || {};
                const displayCatName =
                  getLocalizedField(firstItemRaw, "category") || c.name;

                return (
                  <button
                    key={c.id}
                    ref={(el) => {
                      pillButtonsRef.current[c.id] = el;
                    }}
                    data-cat={c.id}
                    onClick={() => go(c.id)}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all shadow-sm ${
                      active === c.id
                        ? "bg-ink text-ink-foreground scale-105"
                        : "bg-card text-foreground hover:bg-muted"
                    }`}
                  >
                    {displayCatName}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mx-auto max-w-6xl space-y-14 px-4 py-10">
            {categories.map((c) => {
              const firstItemRaw = (c.items[0] as any)?.raw || {};
              const displayCatName =
                getLocalizedField(firstItemRaw, "category") || c.name;

              return (
                <section key={c.id} id={c.id} className="scroll-mt-36">
                  <div className="relative overflow-hidden rounded-2xl">
                    <CategoryCarousel
                      images={c.images}
                      categoryName={displayCatName}
                    />
                    <div className="hero-overlay absolute inset-0 z-10" />
                    <div className="absolute bottom-0 left-0 p-5 z-20">
                      <h2 className="text-2xl font-bold text-ink-foreground md:text-3xl">
                        {displayCatName}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {c.items.map((item: any) => {
                      const isUnavailable =
                        item.status === "UNAVAILABLE_TODAY" ||
                        item.status === "UNAVAILABLE" ||
                        item.status === "HIDDEN";
                      const itemQty = lines
                        .filter((l) => l.itemId === item.id)
                        .reduce((sum, l) => sum + l.qty, 0);
                      const hasItem = itemQty > 0;
                      const missingIngs = item.ingredients.filter(
                        (ing: string) =>
                          ingredientsMap[ing]?.status === "UNAVAILABLE" ||
                          ingredientsMap[ing]?.status === "UNAVAILABLE_TODAY"
                      );
                      const displayName =
                        getLocalizedField(item.raw, "name") || item.name;
                      const displayDesc =
                        getLocalizedField(item.raw, "description") ||
                        item.description;

                      return (
                        <article
                          key={item.id}
                          className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                            isUnavailable
                              ? "opacity-60 grayscale-[50%] border-border bg-card"
                              : hasItem
                              ? "border-primary ring-1 ring-primary shadow-sm bg-primary/5"
                              : "border-border bg-card"
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-lg font-bold">{displayName}</h3>
                                {hasItem && (
                                  <div className="flex items-center gap-0.5 text-primary">
                                    {itemQty <= 5 ? (
                                      Array.from({ length: itemQty }).map(
                                        (_, i) => (
                                          <CookingPot
                                            key={i}
                                            className="h-4 w-4"
                                          />
                                        )
                                      )
                                    ) : (
                                      <span className="flex items-center gap-1 text-sm font-bold">
                                        {itemQty} <CookingPot className="h-4 w-4" />
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                              {isUnavailable && (
                                <span className="shrink-0 rounded-full bg-destructive/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-destructive">
                                  {t("soldOut")}
                                </span>
                              )}
                            </div>

                            {displayDesc && (
                              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                {displayDesc}
                              </p>
                            )}

                            {missingIngs.length > 0 && !isUnavailable && (
                              <div className="mt-3 inline-flex items-center rounded-md bg-destructive/10 px-2 py-1 text-xs font-semibold text-destructive/80">
                                {t("tempMissing")}{" "}
                                <span className="ml-1 font-bold">
                                  {missingIngs
                                    .map(
                                      (ing: string) =>
                                        getLocalizedField(
                                          ingredientsMap[ing],
                                          "name"
                                        ) || ing
                                    )
                                    .join(", ")}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="mt-5 flex flex-col gap-2">
                            {item.price_individual && (
                              <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                                <span className="font-semibold text-sm">
                                  {t("individual")}{" "}
                                  {formatPrice(item.price_individual)}
                                </span>
                                <motion.button
                                  whileTap={!isUnavailable ? { scale: 0.92 } : {}}
                                  disabled={isUnavailable}
                                  onClick={() =>
                                    !isUnavailable &&
                                    setSelected({
                                      ...item,
                                      price: item.price_individual!,
                                      name: item.name + " (Ατομικό)",
                                    })
                                  }
                                  className="flex h-8 items-center gap-1 rounded-full bg-ink px-3 text-xs font-semibold text-ink-foreground hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                  <Plus className="h-3 w-3" /> {t("add")}
                                </motion.button>
                              </div>
                            )}

                            <div
                              className={`flex items-center justify-between ${
                                item.price_individual
                                  ? "rounded-lg bg-muted/50 px-3 py-2"
                                  : ""
                              }`}
                            >
                              <span
                                className={`font-semibold ${
                                  item.price_individual ? "text-sm" : "text-lg"
                                }`}
                              >
                                {item.price_individual ? t("portion") : ""}{" "}
                                {formatPrice(item.price)}
                              </span>
                              <motion.button
                                whileTap={!isUnavailable ? { scale: 0.92 } : {}}
                                disabled={isUnavailable}
                                onClick={() =>
                                  !isUnavailable &&
                                  setSelected({
                                    ...item,
                                    name:
                                      item.name +
                                      (item.price_individual ? " (Μερίδα)" : ""),
                                  })
                                }
                                className={`flex items-center gap-1 rounded-full bg-primary text-primary-foreground font-semibold disabled:opacity-50 disabled:cursor-not-allowed ${
                                  item.price_individual
                                    ? "h-8 px-3 text-xs"
                                    : "h-11 px-5 text-sm"
                                }`}
                              >
                                <Plus
                                  className={
                                    item.price_individual ? "h-3 w-3" : "h-4 w-4"
                                  }
                                />{" "}
                                {t("add")}
                              </motion.button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
            <div className="pt-4">
              <CateringBanner variant="compact" />
            </div>
          </div>
        </>
      )}

      <ItemModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}