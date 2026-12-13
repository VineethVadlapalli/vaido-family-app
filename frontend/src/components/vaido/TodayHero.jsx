import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { CARE_DATA } from "@/data/careData";
import { MaskLine } from "./Motion";
import { useLang } from "./lang";

const TiltPhoto = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [14, -14]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 150, damping: 15 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const reset = () => { mx.set(0); my.set(0); };
  return (
    <div style={{ perspective: 600 }} onPointerMove={move} onPointerLeave={reset} className="shrink-0">
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 }}
        className="relative grid h-24 w-24 place-items-center rounded-[28px] bg-sand shadow-lift"
        data-testid="parent-photo-placeholder"
        aria-label="Photo placeholder"
      >
        <span style={{ transform: "translateZ(30px)" }} className="text-3xl font-extrabold text-teal-deep">
          {CARE_DATA.parent.initials}
        </span>
        <span className="absolute -bottom-1.5 -right-1.5 h-6 w-6 rounded-full border-4 border-teal bg-sand" style={{ transform: "translateZ(20px)" }} />
      </motion.div>
    </div>
  );
};

export const TodayHero = () => {
  const { L, tr, lang } = useLang();
  const p = CARE_DATA.parent;
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-teal p-6 text-white shadow-lift" data-testid="today-hero">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[28px] border-white/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <div className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-white/5" aria-hidden="true" />
      <div className="relative flex items-center gap-5" key={lang}>
        <TiltPhoto />
        <div className="min-w-0">
          <MaskLine delay={0.1} className="text-base font-semibold text-white/90">{L.hello}</MaskLine>
          <h1 className="text-[2rem] font-extrabold leading-[1.05] tracking-tight" data-testid="parent-name">
            <MaskLine delay={0.22}>{tr(p.relation)},</MaskLine>
            <MaskLine delay={0.34}>{tr(p.name)}</MaskLine>
          </h1>
          <MaskLine delay={0.46} className="mt-1 text-base font-medium text-white/90">
            <span className="inline-flex items-center gap-1.5"><MapPin size={16} />{p.age} · {tr(p.city)}</span>
          </MaskLine>
        </div>
      </div>
    </section>
  );
};
