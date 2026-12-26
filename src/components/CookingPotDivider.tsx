import { motion } from "framer-motion";
import { Sparkles, UtensilsCrossed, Flame } from "lucide-react";

const ITEMS = [
  { label: "CATERING ΣΕΡΡΕΣ", Icon: Sparkles },
  { label: "ΣΠΙΤΙΚΗ ΚΟΥΖΙΝΑ", Icon: UtensilsCrossed },
  { label: "ΔΕΞΙΩΣΕΙΣ & EVENTS", Icon: Flame },
  { label: "ΧΕΙΡΟΠΟΙΗΤΕΣ ΓΕΥΣΕΙΣ", Icon: Sparkles },
  { label: "ΟΛΑ ΚΑΤΣΑΡΟΛΑ", Icon: UtensilsCrossed },
  { label: "ΑΠΟΚΛΕΙΣΤΙΚΑ ΓΙΑ ΕΣΑΣ", Icon: Flame },
];

export function CookingPotDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-red-500/30 bg-ink py-4 text-ink-foreground shadow-inner"
    >
      {/* Διακριτικό fade στις άκρες */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28" />

      {/* Συνεχής κίνηση από αριστερά προς δεξιά */}
      <motion.div
        className="flex w-max items-center"
        animate={{ x: ["-50%", "0%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 24,
        }}
      >
        {[0, 1].map((track) => (
          <div
            key={track}
            className="flex shrink-0 items-center gap-8 pr-8 md:gap-10 md:pr-10"
          >
            {ITEMS.map(({ label, Icon }, i) => (
              <div key={`${track}-${i}`} className="flex items-center gap-8 md:gap-10">
                <motion.div
                  animate={{ y: [0, -2.5, 0], rotate: [0, 6, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.2,
                    delay: i * 0.25,
                    ease: "easeInOut",
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-red-400/45 bg-red-500/15 text-red-400"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                </motion.div>

                <span className="font-display text-xs font-bold uppercase tracking-[0.28em] text-ink-foreground/90 md:text-sm">
                  {label}
                </span>

                <span className="h-1.5 w-1.5 rotate-45 bg-red-500/80" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}