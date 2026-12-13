import { motion } from "framer-motion";
import { PackageCheck, AlertTriangle, PhoneIncoming } from "lucide-react";
import { CARE_DATA } from "@/data/careData";
import { MaskLine } from "./Motion";
import { useLang } from "./lang";

const STYLE = {
  ok: { Icon: PhoneIncoming, dot: "bg-teal text-white", card: "bg-white" },
  alert: { Icon: AlertTriangle, dot: "bg-coral text-ink", card: "bg-white border-l-[6px] border-coral" },
  notice: { Icon: PackageCheck, dot: "bg-teal text-white", card: "bg-sand" },
};

const Event = ({ e, i }) => {
  const { tr } = useLang();
  const s = STYLE[e.type];
  return (
    <motion.li
      className="relative flex gap-4"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`update-${e.id}`}
    >
      <motion.span
        className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full ring-4 ring-cream ${s.dot}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 260, damping: 16 }}
      >
        <s.Icon size={22} />
      </motion.span>
      <div className={`flex-1 rounded-[24px] p-4 shadow-soft ring-1 ring-black/[0.04] ${s.card}`}>
        <p className="text-base font-medium text-mute">{tr(e.date)}</p>
        <p className="mt-1 text-lg font-bold leading-snug text-ink">{tr(e.text)}</p>
        {e.sub && <p className="mt-1 text-base font-semibold text-teal-deep">{tr(e.sub)}</p>}
      </div>
    </motion.li>
  );
};

export default function UpdatesScreen() {
  const { L, lang } = useLang();
  return (
    <div data-testid="updates-screen">
      <div className="px-1 pt-2" key={lang}>
        <h1 className="text-[2rem] font-extrabold leading-tight tracking-tight text-ink"><MaskLine>{L.updatesTitle}</MaskLine></h1>
        <MaskLine delay={0.1} className="text-base text-mute">{L.updatesSub}</MaskLine>
      </div>
      <div className="relative mt-6">
        <motion.span
          aria-hidden="true"
          className="absolute bottom-6 left-[23px] top-6 w-[2px] origin-top bg-teal/30"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <ol className="relative space-y-4" data-testid="updates-timeline">
          {CARE_DATA.updates.map((e, i) => <Event key={e.id} e={e} i={i} />)}
        </ol>
      </div>
    </div>
  );
}
