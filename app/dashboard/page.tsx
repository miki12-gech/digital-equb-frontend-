"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Plus, LogOut, ShieldCheck } from "lucide-react";
import api from "@/lib/axios";
import type { Group } from "@/lib/equb";
import { Frequency, RequestState, Status, useGroupData } from "@/components/Groups";
import { useLanguage } from "@/components/Language";
import MiniFooter from "@/components/MiniFooter";

async function loadGroups(userId: string) {
  const [available, mine] = await Promise.all([
    api.get<Group[]>("/api/equbs/available"),
    api.get<Group[]>(`/api/equbs/my-equbs/${userId}`),
  ]);
  if (!Array.isArray(available.data) || !Array.isArray(mine.data)) throw new Error("Invalid groups");
  return { available: available.data, mine: mine.data };
}

export default function DashboardPage() {
  const { t } = useLanguage();
  const [mine, setMine] = useState(false);
  const { result, error, reload } = useGroupData(loadGroups);
  const router = useRouter();

  function logout() {
    for (const key of ["token", "userId", "firstName", "role"]) localStorage.removeItem(key);
    router.replace("/login");
  }
  if (error || !result) return <RequestState error={error} reload={reload} />;
  const { data, isAdmin, name } = result;
  const groups = mine ? data.mine : data.available;

  return (
    <div className="shell py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{t("እቁቦች", "Groups")}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-blue-600">
          {isAdmin && (
            <Link className="flex items-center gap-1" href="/admin">
              <ShieldCheck size={18} />
              {t("አስተዳደር", "Admin")}
            </Link>
          )}
          <span>{name}</span>
          <button className="flex items-center gap-1 py-2" onClick={logout}>
            <LogOut size={18} />
            {t("ይውጡ", "Sign out")}
          </button>
        </div>
      </div>
      <div className="my-7 flex flex-wrap-reverse items-center justify-between gap-5">
        <div className="flex flex-wrap gap-4 border-b border-blue-100">
          {[t("ክፍት እቁቦች", "Open groups"), t("የእኔ እቁቦች", "My groups")].map((label, i) => (
            <button
              key={i}
              aria-pressed={mine === Boolean(i)}
              onClick={() => setMine(Boolean(i))}
              className="border-b-2 border-transparent py-3 text-sm font-semibold text-gray-600 aria-pressed:border-blue-600 aria-pressed:text-blue-600"
            >
              {label} ({i ? data.mine.length : data.available.length})
            </button>
          ))}
        </div>
        <Link className="primary" href="/create-equb">
          <Plus size={19} />
          {t("አዲስ እቁብ", "New group")}
        </Link>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <article key={group.id} className="panel flex flex-col items-start">
            <Status status={group.status} />
            <h2 className="mt-4 text-xl font-bold">{group.name}</h2>
            <p className="mb-5 mt-2 line-clamp-2 text-gray-600">{group.description}</p>
            <div className="mt-auto w-full border-t border-blue-100 py-4">
              <p className="font-bold">{group.amountPerRound.toLocaleString()} ETB</p>
              <p className="mt-1 text-sm text-gray-600">
                <Frequency type={group.equbType} /> ·{" "}
                {group.currentRound
                  ? t(`ዙር ${group.currentRound}`, `Round ${group.currentRound}`)
                  : t("ገና ዕጣ አልወጣም", "No draws yet")}
              </p>
            </div>
            <Link
              href={`/equb/${group.id}`}
              className="inline-flex items-center gap-2 py-2 font-bold text-blue-600 hover:underline"
            >
              {mine ? t("ዝርዝርና ክፍያ", "Details and payment") : t("ዝርዝር መረጃ", "View details")}{" "}
              <ArrowRight size={18} />
            </Link>
          </article>
        ))}
        {!groups.length && (
          <p className="panel col-span-full text-center text-gray-600">
            {mine
              ? t("እስካሁን እቁብ አልተቀላቀሉም።", "You haven’t joined a group yet.")
              : t("በአሁኑ ጊዜ ክፍት እቁብ የለም።", "No groups are open right now.")}
          </p>
        )}
      </div>
      <MiniFooter />
    </div>
  );
}
