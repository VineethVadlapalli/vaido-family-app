import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import "@/App.css";
import { CARE_DATA } from "@/data/careData";
import { LangContext } from "@/components/vaido/lang";
import { Header } from "@/components/vaido/Header";
import { TabBar } from "@/components/vaido/TabBar";
import TodayScreen from "@/components/vaido/TodayScreen";
import MedicinesScreen from "@/components/vaido/MedicinesScreen";
import UpdatesScreen from "@/components/vaido/UpdatesScreen";

const SCREENS = { today: TodayScreen, meds: MedicinesScreen, updates: UpdatesScreen };

function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("today");
  const Screen = SCREENS[tab];
  const alerts = CARE_DATA.updates.filter((u) => u.type === "alert").length;

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const changeTab = (t) => {
    setTab(t);
    window.scrollTo({ top: 0 });
  };

  return (
    <LangContext.Provider value={lang}>
      <div className="min-h-screen bg-[#EFE9E1] font-sans text-ink antialiased">
        <div className="relative mx-auto min-h-screen max-w-[440px] bg-cream md:shadow-[0_0_80px_-20px_rgba(28,25,23,0.25)]" data-testid="app-shell">
          <Header onLang={setLang} />
          <main className="px-4 pb-36 pt-2">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Screen />
            </motion.div>
          </main>
          <TabBar tab={tab} onTab={changeTab} alerts={alerts} />
        </div>
      </div>
    </LangContext.Provider>
  );
}

export default App;
