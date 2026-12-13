import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { useLang } from "./lang";

const LangSwitch = ({ onChange }) => {
  const { lang } = useLang();
  const opts = [
    { id: "en", label: "EN", aria: "English" },
    { id: "te", label: "తె", aria: "Telugu" },
  ];
  return (
    <div role="group" aria-label="Language" className="relative flex rounded-full bg-white p-1 shadow-soft ring-1 ring-black/5" data-testid="language-switch">
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-label={o.aria}
          aria-pressed={lang === o.id}
          onClick={() => onChange(o.id)}
          data-testid={`lang-${o.id}-btn`}
          className={`relative z-10 h-12 min-w-[52px] rounded-full px-3 text-base font-bold transition-colors duration-300 ${lang === o.id ? "text-white" : "text-ink"}`}
        >
          {lang === o.id && (
            <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-teal" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
          )}
          {o.label}
        </button>
      ))}
    </div>
  );
};

export const Header = ({ onLang }) => {
  const { L } = useLang();
  return (
    <header className="sticky top-0 z-30 bg-cream/90 px-5 pb-3 pt-2 backdrop-blur-xl" data-testid="app-header">
      <p className="text-center text-base font-medium text-mute" data-testid="prototype-label">{L.prototype}</p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Logo />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-lg font-extrabold tracking-tight text-ink" data-testid="app-name">{L.appName}</p>
            <p className="truncate text-base font-medium text-teal">{L.appSub}</p>
          </div>
        </div>
        <LangSwitch onChange={onLang} />
      </div>
    </header>
  );
};
