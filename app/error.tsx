"use client";

import { useLanguage } from "@/components/Language";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="shell py-16 text-center">
      <h1 className="mb-6 text-3xl font-bold">{t("ገጹን መክፈት አልተቻለም።", "Couldn’t open this page")}</h1>
      <button className="primary" onClick={reset}>
        {t("ደግመው ይሞክሩ", "Try again")}
      </button>
    </div>
  );
}
