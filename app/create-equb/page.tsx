"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { useLanguage } from "@/components/Language";
import { BackToGroups, Frequency } from "@/components/Groups";

export default function CreateEqubPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "failed" | "created">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const createdByUserId = Number(localStorage.getItem("userId"));
    if (!createdByUserId || !localStorage.getItem("token")) return router.replace("/login");
    if (state === "busy") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setState("busy");
    try {
      await api.post("/api/equb/create", {
        ...fields,
        createdByUserId,
        amountPerRound: Number(fields.amountPerRound),
        maxMembers: Number(fields.maxMembers),
      });
      setState("created");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <BackToGroups />
      <div className="panel">
        {state === "created" ? (
          <p role="status">
            {t("እቁቡ ተፈጥሯል። የአስተዳዳሪውን ይሁንታ ይጠብቁ።", "Your group has been created and is awaiting approval.")}
          </p>
        ) : (
          <>
            <h1 className="mb-7 text-3xl font-bold">{t("አዲስ እቁብ", "New group")}</h1>
            <form method="post" onSubmit={submit} className="grid gap-5 text-sm font-semibold sm:grid-cols-2">
              <label className="sm:col-span-2">
                {t("የእቁብ ስም", "Group name")}
                <input className="field mt-2" name="name" required pattern=".*\S.*" />
              </label>
              <label className="sm:col-span-2">
                {t("መግለጫ (አማራጭ)", "Description (optional)")}
                <textarea className="field mt-2" name="description" rows={3} />
              </label>
              <label>
                {t("የየዙሩ መዋጮ (ብር)", "Contribution per round (ETB)")}
                <input
                  className="field mt-2"
                  name="amountPerRound"
                  type="number"
                  min="100"
                  step="0.01"
                  required
                />
                <span className="mt-1 block text-xs font-normal text-gray-600">
                  {t("ቢያንስ 100 ብር", "Minimum 100 ETB")}
                </span>
              </label>
              <label>
                {t("የአባላት ገደብ", "Member limit")}
                <input className="field mt-2" type="number" min="2" name="maxMembers" required />
              </label>
              <label>
                {t("የክፍያ ጊዜ", "Payment schedule")}
                <select className="field mt-2" name="equbType" defaultValue="WEEKLY">
                  {(["DAILY", "WEEKLY", "MONTHLY"] as const).map((type) => (
                    <option key={type} value={type}>
                      <Frequency type={type} />
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("የመጀመሪያ ዙር ቀን", "First round date")}
                <input className="field mt-2" type="date" name="startDate" required />
              </label>
              {state === "failed" && (
                <p role="alert" className="text-red-700 sm:col-span-2">
                  {t("እቁቡን መፍጠር አልተቻለም።", "Couldn’t create this group. Check your details and retry.")}
                </p>
              )}
              <button className="primary sm:col-span-2" disabled={state === "busy"}>
                {state === "busy" ? t("በመፍጠር ላይ…", "Creating…") : t("እቁብ ይፍጠሩ", "Create group")}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
