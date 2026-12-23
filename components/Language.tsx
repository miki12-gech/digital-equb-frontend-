"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

type Language = "am" | "en";
const LanguageContext = createContext<{ lang: Language; change: (lang: Language) => void } | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("Missing LanguageProvider");
  const t = (am: string, en: string) => (context.lang === "am" ? am : en);
  return { ...context, t };
}

const titles: Record<string, [string, string]> = {
  "": ["ዲጂታል እቁብ", "Savings groups"],
  login: ["ይግቡ", "Sign in"],
  register: ["አካውንት ይክፈቱ", "Create account"],
  dashboard: ["እቁቦች", "Groups"],
  admin: ["አስተዳደር", "Administration"],
  equb: ["የእቁብ ዝርዝር", "Group details"],
  "create-equb": ["አዲስ እቁብ", "Create a group"],
  "payment-verify": ["የክፍያ ማረጋገጫ", "Payment verification"],
};

export function LanguageProvider({ initial, children }: { initial: Language; children: React.ReactNode }) {
  const [lang, setLang] = useState(initial);
  const path = usePathname();
  const title = titles[path.split("/")[1]] ?? titles[""];
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function change(next: Language) {
    document.cookie = `equb-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
    setLang(next);
  }

  return (
    <LanguageContext.Provider value={{ lang, change }}>
      <title>{`DigitalEqub | ${title[lang === "am" ? 0 : 1]}`}</title>
      {children}
    </LanguageContext.Provider>
  );
}
