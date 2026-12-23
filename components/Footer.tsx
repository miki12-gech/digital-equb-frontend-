import Link from "next/link";
import { useLanguage } from "./Language";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-gray-900 text-blue-100">
      <div className="shell flex flex-wrap items-center justify-between gap-5 py-8 text-sm">
        <span>
          © {new Date().getFullYear()} DigitalEqub · {t("በሚኪ የተሠራ", "Built by Miki")}
        </span>
        <div className="flex gap-6">
          <Link className="hover:underline" href="/login">
            {t("ይግቡ", "Sign in")}
          </Link>
          <Link className="hover:underline" href="/register">
            {t("አካውንት ይክፈቱ", "Create account")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
