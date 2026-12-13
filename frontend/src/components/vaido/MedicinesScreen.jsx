import { motion } from "framer-motion";
import { Sunrise, Sun, Moon, Utensils, CalendarClock, Check, X, Stethoscope, PhoneCall } from "lucide-react";
import { CARE_DATA } from "@/data/careData";
import { Rise, MaskLine } from "./Motion";
import { useLang } from "./lang";

const SLOTS = [
  { id: "morning", Icon: Sunrise },
  { id: "afternoon", Icon: Sun },
  { id: "night", Icon: Moon },
];

const MedCard = ({ m }) => {
  const { L, tr } = useLang();
  return (
    <div className="rounded-[28px] bg-white p-5 shadow-soft ring-1 ring-black/[0.04]" data-testid={`medicine-card-${m.id}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xl font-extrabold leading-tight text-ink" data-testid={`medicine-name-${m.id}`}>{m.name}</p>
          <p className="mt-1 text-base font-semibold text-teal-deep">{tr(m.kind)}</p>
        </div>
        <span className="shrink-0 rounded-full bg-teal-tint px-3 py-1.5 text-base font-bold text-teal-deep">
          {m.count} {m.count > 1 ? L.tablets : L.tablet}
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {SLOTS.map(({ id, Icon }) => {
          const on = m.times[id];
          return (
            <div key={id} className={`flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-2xl text-base font-semibold ${on ? "bg-teal text-white" : "bg-cream text-mute ring-1 ring-black/10"}`} data-testid={`medicine-${m.id}-${id}`} aria-label={`${L[id]}: ${on ? "yes" : "no"}`}>
              <Icon size={20} />
              <span className={on ? "" : "line-through decoration-2"}>{L[id]}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-base">
        <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-cream px-4 font-semibold text-ink ring-1 ring-black/10">
          <Utensils size={18} />{m.food === "before" ? L.beforeFood : L.afterFood}
        </span>
        <span className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 font-semibold ${m.soon ? "bg-sand text-ink ring-1 ring-coral" : "bg-cream text-ink ring-1 ring-black/10"}`} data-testid={`medicine-runs-out-${m.id}`}>
          <CalendarClock size={18} className={m.soon ? "text-coral-ink" : ""} />{L.runsOutOn} {tr(m.runsOut)}
        </span>
      </div>
      {m.soon && <p className="mt-3 flex items-center gap-2 text-base font-bold text-teal-deep"><PhoneCall size={18} />{L.pharmacistWillCall}</p>}
    </div>
  );
};

const FoodList = ({ kind }) => {
  const { L, tr } = useLang();
  const eat = kind === "eat";
  const Icon = eat ? Check : X;
  return (
    <div className={`rounded-[24px] p-5 ${eat ? "bg-leaf-tint" : "bg-rust-tint"}`} data-testid={`food-${kind}-list`}>
      <p className={`flex items-center gap-2 text-lg font-extrabold ${eat ? "text-leaf" : "text-rust"}`}>
        <span className={`grid h-8 w-8 place-items-center rounded-full text-white ${eat ? "bg-leaf" : "bg-rust"}`}><Icon size={18} strokeWidth={3} /></span>
        {eat ? L.eat : L.avoid}
      </p>
      <ul className="mt-3 space-y-2">
        {CARE_DATA.food[kind].map((f, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.06 }} className="flex items-start gap-2 text-base font-medium text-ink">
            <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${eat ? "bg-leaf" : "bg-rust"}`} />{tr(f)}
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default function MedicinesScreen() {
  const { L, lang } = useLang();
  return (
    <div className="space-y-4" data-testid="medicines-screen">
      <div className="px-1 pt-2" key={lang}>
        <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-ink"><MaskLine>{L.medsTitle}</MaskLine></h1>
        <MaskLine delay={0.1} className="text-base text-mute">{L.medsSub}</MaskLine>
      </div>
      {CARE_DATA.medicines.map((m, i) => (
        <Rise key={m.id} delay={0.1 + i * 0.08}><MedCard m={m} /></Rise>
      ))}
      <Rise>
        <section className="rounded-[28px] bg-white p-5 shadow-soft ring-1 ring-black/[0.04]" data-testid="food-advice">
          <h2 className="text-xl font-extrabold text-ink">{L.foodTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <FoodList kind="eat" />
            <FoodList kind="avoid" />
          </div>
          <div className="mt-4 rounded-2xl bg-sand p-4 text-base">
            <p className="text-ink">{L.foodNote}</p>
            <p className="mt-1 flex items-center gap-2 font-bold text-teal-deep"><Stethoscope size={18} />{L.talkToDoctor}</p>
          </div>
        </section>
      </Rise>
    </div>
  );
}
