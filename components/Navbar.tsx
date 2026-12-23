"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2, Wallet } from "lucide-react";
import { useLanguage } from "./Language";

export default function Navbar() {
  const { lang, change, t } = useLanguage();
  const path = usePathname();
  const home = path === "/";
  const publicPage = home || path === "/login" || path === "/register";
  const other = lang === "am" ? "en" : "am";

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white">
      <nav className="shell flex min-h-18 items-center justify-between gap-2 max-sm:px-3">
        <Link
          href={publicPage ? "/" : "/dashboard"}
          className="flex items-center gap-1.5 text-lg font-bold tracking-tight sm:gap-2 sm:text-2xl"
        >
          <span className="rounded-xl bg-blue-600 p-2 text-accent">
            <Wallet size={20} />
          </span>
          DigitalEqub
        </Link>
        <div className="flex items-center gap-2 text-sm font-semibold sm:gap-6">
          {home && (
            <div className="hidden gap-7 md:flex">
              <a href="#how-it-works" className="hover:underline">
                {t("እንዴት ይሠራል?", "How it works")}
              </a>
              <a href="#features" className="hover:underline">
                {t("ጥያቄዎች", "Common questions")}
              </a>
            </div>
          )}
          <button
            lang={other}
            onClick={() => change(other)}
            className="flex min-h-11 items-center gap-1.5 text-blue-600 hover:underline"
          >
            <Globe2 size={17} className="hidden sm:block" />
            {t("English", "አማርኛ")}
          </button>
          {home && (
            <Link href="/login" className="primary px-3 py-2.5 sm:px-5">
              {t("ይግቡ", "Sign in")}
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
