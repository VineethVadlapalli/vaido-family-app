import { motion } from "framer-motion";
import { PhoneCall, PhoneMissed, CheckCircle2, Clock, Store, Stethoscope } from "lucide-react";
import { CARE_DATA } from "@/data/careData";
import { Rise } from "./Motion";
import { TodayHero } from "./TodayHero";
import { useLang } from "./lang";

const Card = ({ children, className = "", ...rest }) => (
  <div className={`rounded-[28px] bg-white p-5 shadow-soft ring-1 ring-black/[0.04] ${className}`} {...rest}>{children}</div>
);

const TabletStatus = () => {
  const { L } = useLang();
  const yes = CARE_DATA.today.tookTablets === "yes";
  return (
    <Card className={yes ? "" : "border-l-[6px] border-coral"} data-testid="tablets-status-card">
      <p className="text-lg font-bold text-ink">{L.tookTablets}</p>
      <div className="mt-3 flex items-center gap-3">
        <span className={`relative inline-flex min-h-[48px] items-center gap-2 rounded-full px-4 text-lg font-bold ${yes ? "bg-teal-tint text-teal-deep" : "bg-coral-tint text-coral-ink"}`} data-testid="tablets-status-value">
          {!yes && <span className="relative flex h-3 w-3"><span className="absolute inset-0 animate-ping rounded-full bg-coral opacity-70" /><span className="relative h-3 w-3 rounded-full bg-coral" /></span>}
          {yes ? <CheckCircle2 size={22} /> : <PhoneMissed size={22} />}
          {yes ? L.yes : L.notAnswered}
        </span>
      </div>
      {!yes && (
        <div className="mt-4 rounded-2xl bg-sand p-4 text-base text-ink" data-testid="tablets-status-note">
          <p>{L.notAnsweredNote}</p>
          <p className="mt-1 font-bold text-teal-deep">{L.pharmacistWillCall}</p>
        </div>
      )}
    </Card>
  );
};

const NextCall = () => {
  const { L, tr } = useLang();
  return (
    <Card className="flex items-center gap-4" data-testid="next-call-card">
      <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-tint text-teal">
        <motion.span className="absolute inset-0 rounded-2xl border-2 border-teal/40" animate={{ scale: [1, 1.18, 1], opacity: [0.8, 0, 0.8] }} transition={{ duration: 2.4, repeat: Infinity }} />
        <Clock size={26} />
      </div>
      <div className="min-w-0">
        <p className="text-base font-medium text-mute">{L.nextCall}</p>
        <p className="text-xl font-extrabold text-ink" data-testid="next-call-time">{tr(CARE_DATA.today.nextCall)}</p>
        <p className="text-base text-mute">{tr(CARE_DATA.today.nextCallIn)}</p>
      </div>
    </Card>
  );
};

const Feeling = () => {
  const { L } = useLang();
  const current = CARE_DATA.today.weeklyFeeling;
  const opts = ["better", "same", "worse"];
  return (
    <Card data-testid="weekly-feeling-card">
      <p className="text-lg font-bold text-ink">{L.thisWeek}</p>
      <p className="text-base text-mute">{L.fromCheckin}</p>
      <div className="mt-4 grid grid-cols-3 gap-2" role="list">
        {opts.map((o, i) => {
          const on = o === current;
          const alert = on && o === "worse";
          return (
            <motion.div
              key={o}
              role="listitem"
              aria-current={on ? "true" : undefined}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, scale: on ? 1.04 : 1 }}
              transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 200, damping: 18 }}
              className={`flex min-h-[56px] items-center justify-center rounded-2xl px-1 text-center text-base font-bold ${alert ? "bg-coral text-ink ring-2 ring-coral" : on ? "bg-teal text-white" : "bg-cream text-mute ring-1 ring-black/10"}`}
              data-testid={`feeling-${o}`}
            >
              {L[o]}
            </motion.div>
          );
        })}
      </div>
      {current === "worse" && (
        <div className="mt-4 space-y-1 rounded-2xl bg-sand p-4 text-base" data-testid="feeling-note">
          <p className="flex items-center gap-2 font-bold text-teal-deep"><PhoneCall size={18} />{L.pharmacistWillCall}</p>
          <p className="flex items-center gap-2 font-semibold text-ink"><Stethoscope size={18} />{L.talkToDoctor}</p>
        </div>
      )}
    </Card>
  );
};

const Pharmacy = () => {
  const { L, tr } = useLang();
  const ph = CARE_DATA.pharmacy;
  return (
    <Card data-testid="pharmacy-card">
      <div className="flex items-center gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sand text-teal-deep"><Store size={26} /></div>
        <div className="min-w-0">
          <p className="text-base font-medium text-mute">{L.pharmacy}</p>
          <p className="text-xl font-extrabold text-ink" data-testid="pharmacy-name">{tr(ph.name)}</p>
          <p className="text-base text-mute">{tr(ph.area)}</p>
        </div>
      </div>
      <motion.a
        href={`tel:${ph.phone}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        className="group mt-5 flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full bg-teal px-6 text-lg font-bold text-white shadow-lift transition-colors duration-200 hover:bg-teal-deep focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-teal"
        data-testid="call-pharmacy-btn"
      >
        <PhoneCall size={22} className="transition-transform duration-300 group-hover:rotate-12" />
        {L.callPharmacy}
      </motion.a>
    </Card>
  );
};

export default function TodayScreen() {
  return (
    <div className="space-y-4" data-testid="today-screen">
      <TodayHero />
      {[TabletStatus, NextCall, Feeling, Pharmacy].map((C, i) => (
        <Rise key={i} delay={0.15 + i * 0.08}><C /></Rise>
      ))}
    </div>
  );
}
