import { createContext, useContext } from "react";
import { CARE_DATA } from "@/data/careData";

export const LangContext = createContext("en");

export const useLang = () => {
  const lang = useContext(LangContext);
  const L = CARE_DATA.labels[lang];
  const tr = (v) => (v && typeof v === "object" ? v[lang] ?? v.en : v);
  return { lang, L, tr };
};
