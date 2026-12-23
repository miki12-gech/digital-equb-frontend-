"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isAxiosError } from "axios";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "./Language";
import type { Group } from "@/lib/equb";

export function useGroupData<T>(load: (userId: string) => Promise<T>, admin = false) {
  const router = useRouter();
  const [result, setResult] = useState<{ data: T; userId: string; name: string; isAdmin: boolean }>();
  const [error, setError] = useState<"denied" | "failed" | "expired">();
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const userId = localStorage.getItem("userId");
    const name = localStorage.getItem("firstName") || "";
    const isAdmin = localStorage.getItem("role") === "ADMIN";
    if (!userId || !localStorage.getItem("token")) {
      router.replace("/login");
      return;
    }
    let active = true;
    async function request(id: string) {
      if (admin && !isAdmin) {
        setError("denied");
        return;
      }
      try {
        const data = await load(id);
        if (active) setResult({ data, userId: id, name, isAdmin });
      } catch (err) {
        if (!active) return;
        const status = isAxiosError(err) ? err.response?.status : undefined;
        setError(status === 401 ? "expired" : status === 403 ? "denied" : "failed");
      }
    }
    request(userId);
    return () => {
      active = false;
    };
  }, [admin, load, revision, router]);

  function reload() {
    setError(undefined);
    setResult(undefined);
    setRevision((n) => n + 1);
  }
  return { result, error, reload };
}

export function RequestState({ error, reload }: { error?: string; reload: () => void }) {
  const { t } = useLanguage();
  if (!error)
    return (
      <p role="status" className="shell py-16 text-center">
        {t("በመጫን ላይ…", "Loading…")}
      </p>
    );
  return (
    <div className="shell py-16 text-center">
      <p role="alert" className="mb-5">
        {error === "denied"
          ? t("ይህን ገጽ ለማየት ፈቃድ የለዎትም።", "You don’t have access to this page.")
          : error === "expired"
            ? t("እባክዎ እንደገና ይግቡ።", "Please sign in again.")
            : t("መረጃውን ማምጣት አልተቻለም።", "Couldn’t load the information.")}
      </p>
      {error === "failed" && (
        <button className="primary mr-4" onClick={reload}>
          {t("ደግመው ይሞክሩ", "Try again")}
        </button>
      )}
      <Link href="/login" className="font-bold text-blue-600 underline">
        {t("ይግቡ", "Sign in")}
      </Link>
    </div>
  );
}

export function BackToGroups() {
  const { t } = useLanguage();
  return (
    <Link
      className="mb-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
      href="/dashboard"
    >
      <ArrowLeft size={18} />
      {t("ወደ እቁቦች", "Back to groups")}
    </Link>
  );
}

export function Status({ status }: { status: Group["status"] }) {
  const { t } = useLanguage();
  const labels = {
    OPEN: t("ክፍት", "Open"),
    ACTIVE: t("ንቁ", "Active"),
    COMPLETED: t("ያለቀ", "Completed"),
    PENDING: t("በመጠባበቅ ላይ", "Pending"),
  };
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${status === "ACTIVE" ? "bg-green-100 text-green-800" : status === "PENDING" ? "bg-amber-100 text-amber-900" : "bg-blue-50 text-blue-700"}`}
    >
      {labels[status] ?? status}
    </span>
  );
}

export function Frequency({ type }: { type: Group["equbType"] }) {
  const { t } = useLanguage();
  return (
    { DAILY: t("በየቀኑ", "Daily"), WEEKLY: t("በየሳምንቱ", "Weekly"), MONTHLY: t("በየወሩ", "Monthly") }[type] ?? type
  );
}

export function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-blue-50 p-4">
      <dt className="mb-1 text-sm text-blue-700">{label}</dt>
      <dd className="text-lg font-bold tabular-nums">{value}</dd>
    </div>
  );
}
