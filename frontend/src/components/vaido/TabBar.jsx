import { motion } from "framer-motion";
import { Sun, Pill, Activity } from "lucide-react";
import { useLang } from "./lang";

export const TABS = [
  { id: "today", key: "tabToday", Icon: Sun },
  { id: "meds", key: "tabMeds", Icon: Pill },
  { id: "updates", key: "tabUpdates", Icon: Activity },
];

export const TabBar = ({ tab, onTab, alerts }) => {
  const { L } = useLang();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[440px] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]" data-testid="tab-bar">
      <div className="flex rounded-[28px] bg-white/95 p-1.5 shadow-lift ring-1 ring-black/5 backdrop-blur-xl">
        {TABS.map(({ id, key, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTab(id)}
              aria-current={active ? "page" : undefined}
              data-testid={`tab-${id}`}
              className={`relative flex min-h-[64px] flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] text-base font-semibold transition-colors duration-300 ${active ? "text-white" : "text-ink/80"}`}
            >
              {active && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-[22px] bg-teal" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <motion.span className="relative" animate={{ y: active ? -1 : 0, scale: active ? 1.1 : 1 }}>
                <Icon size={24} strokeWidth={2.2} />
                {id === "updates" && alerts > 0 && (
                  <span className="absolute -right-2 -top-1 h-3 w-3 rounded-full bg-coral ring-2 ring-white" data-testid="updates-alert-dot" />
                )}
              </motion.span>
              <span className="relative leading-tight">{L[key]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
