"use client";

import { useState } from "react";
import api from "@/lib/axios";
import type { Group } from "@/lib/equb";
import { BackToGroups, Metric, RequestState, Status, useGroupData } from "@/components/Groups";
import { useLanguage } from "@/components/Language";

interface Stats {
  totalUsers: number;
  totalMoneyCollected: number;
  activeEqubs: number;
  pendingEqubs: number;
}

async function loadAdmin() {
  const [stats, groups] = await Promise.all([
    api.get<Stats>("/api/admin/stats"),
    api.get<Group[]>("/api/admin/all-equbs"),
  ]);
  if (!Array.isArray(groups.data) || stats.data?.totalUsers == null)
    throw new Error("Invalid admin response");
  return { stats: stats.data, groups: groups.data };
}

export default function AdminDashboard() {
  const { t } = useLanguage();
  const { result, error, reload } = useGroupData(loadAdmin, true);
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  if (!result || error) return <RequestState error={error} reload={reload} />;
  const { stats, groups } = result.data;
  async function update(group: Group, action: "approve" | "start" | "delete") {
    const prompts = {
      approve: t("ይህን እቁብ ያጸድቃሉ?", "Approve this group?"),
      start: t("ይህን እቁብ ያስጀምራሉ?", "Start this group?"),
      delete: t(
        "ይህን እቁብ ሙሉ በሙሉ ይሰርዛሉ? ይህን ድርጊት መቀልበስ አይቻልም።",
        "Permanently delete this group? This cannot be undone.",
      ),
    };
    if (state === "busy" || !confirm(group.name + "\n" + prompts[action])) return;
    setState("busy");
    try {
      const path = `/api/admin/equb/${group.id}`;
      if (action === "delete") await api.delete(path);
      else await api.post(path + "/" + action);
      setState("idle");
      reload();
    } catch {
      setState("failed");
    }
  }
  return (
    <div className="shell py-8">
      <BackToGroups />
      <h1 className="text-3xl font-bold">{t("አስተዳደር", "Administration")}</h1>
      <dl className="my-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label={t("ጠቅላላ ተጠቃሚዎች", "Users")} value={stats.totalUsers} />
        <Metric
          label={t("የተሰበሰበ ገንዘብ", "Total collected")}
          value={stats.totalMoneyCollected.toLocaleString() + " ETB"}
        />
        <Metric label={t("ንቁ እቁቦች", "Active groups")} value={stats.activeEqubs} />
        <Metric label={t("ይሁንታ የሚጠብቁ", "Pending approval")} value={stats.pendingEqubs} />
      </dl>
      <section className="panel">
        <h2 className="mb-4 text-xl font-bold">{t("ሁሉም እቁቦች", "All groups")}</h2>
        {state === "failed" && (
          <p role="alert" className="mb-4 text-red-700">
            {t(
              "ለውጡን ማረጋገጥ አልተቻለም። ገጹን ያድሱ።",
              "Couldn’t confirm this change. Refresh to check the group status.",
            )}
          </p>
        )}
        {!groups.length && <p>{t("ገና እቁብ የለም።", "No groups yet.")}</p>}
        <ul className="divide-y divide-blue-100">
          {groups.map((group) => (
            <li key={group.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <h3 className="font-bold">{group.name}</h3>
                <p className="text-sm text-gray-600">{group.createdBy?.firstName}</p>
              </div>
              <Status status={group.status} />
              <div className="flex flex-wrap gap-3">
                {group.status === "PENDING" && (
                  <button
                    disabled={state === "busy"}
                    className="primary py-2.5"
                    onClick={() => update(group, "approve")}
                  >
                    {t("ያጽድቁ", "Approve")}
                  </button>
                )}
                {group.status === "OPEN" && (
                  <button
                    disabled={state === "busy"}
                    className="primary py-2.5"
                    onClick={() => update(group, "start")}
                  >
                    {t("ያስጀምሩ", "Start")}
                  </button>
                )}
                <button
                  disabled={state === "busy"}
                  className="rounded-xl px-3 py-2.5 font-semibold text-red-700 hover:bg-red-50"
                  onClick={() => update(group, "delete")}
                >
                  {t("ይሰርዙ", "Delete")}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
