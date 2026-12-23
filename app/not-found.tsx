"use client";

import Link from "next/link";
import { useLanguage } from "@/components/Language";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="shell py-16 text-center">
      <h1 className="mb-6 text-3xl font-bold">{t("ገጹ አልተገኘም።", "Page not found")}</h1>
      <Link href="/" className="primary">
        {t("ወደ መነሻ ገጽ", "Back home")}
      </Link>
    </div>
  );
}
