"use client";

import { use, useCallback, useState } from "react";
import api from "@/lib/axios";
import type { Details } from "@/lib/equb";
import { BackToGroups, Frequency, Metric, RequestState, Status, useGroupData } from "@/components/Groups";
import { useLanguage } from "@/components/Language";
import MiniFooter from "@/components/MiniFooter";

export default function EqubDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <GroupDetails id={id} key={id} />;
}

function GroupDetails({ id }: { id: string }) {
  const { t } = useLanguage();
  const load = useCallback(
    async (userId: string) => {
      if (!/^\d+$/.test(id)) throw new Error("Invalid group");
      const { data } = await api.get<Details>(`/api/equbs/${id}/details`, { params: { userId } });
      if (!data.groupInfo || !Array.isArray(data.members) || !Array.isArray(data.history))
        throw new Error("Invalid group data");
      return data;
    },
    [id],
  );
  const { result, error, reload } = useGroupData(load);
  const [action, setAction] = useState<"busy" | "failed" | "idle" | "joined">("idle");
  if (!result || error) return <RequestState error={error} reload={reload} />;
  const { data, userId } = result;
  const { groupInfo: group, members, history, hasPaidNextRound } = data;
  const member = members.some((m) => String(m.user.id) === userId);
  const full = members.length >= group.maxMembers;
  const round = group.currentRound + 1;

  async function submit() {
    if (action === "busy") return;
    setAction("busy");
    try {
      const body = { userId, equbGroupId: id };
      if (member) {
        const response = await api.post<string>("/api/equb/pay/initiate", body);
        const checkout = new URL(response.data);
        if (
          checkout.protocol !== "https:" ||
          !(checkout.hostname === "chapa.co" || checkout.hostname.endsWith(".chapa.co"))
        )
          throw new Error("Invalid checkout");
        window.location.assign(checkout.href);
      } else {
        await api.post("/api/equbs/join", body);
        setAction("joined");
        reload();
      }
    } catch {
      setAction("failed");
    }
  }

  return (
    <div className="shell py-8">
      <BackToGroups />
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="panel">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-3xl font-bold">{group.name}</h1>
              <Status status={group.status} />
            </div>
            {group.createdBy && (
              <p className="mt-2 text-gray-600">
                {t("ያቋቋሙት", "Created by")} {group.createdBy.firstName} {group.createdBy.lastName}
              </p>
            )}
            {group.description && <p className="mt-4">{group.description}</p>}
            <dl className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              <Metric
                label={t("መዋጮ", "Contribution")}
                value={group.amountPerRound.toLocaleString() + " ETB"}
              />
              <Metric label={t("አባላት", "Members")} value={members.length + " / " + group.maxMembers} />
              <Metric label={t("የክፍያ ጊዜ", "Schedule")} value={<Frequency type={group.equbType} />} />
              <Metric label={t("ያለቁ ዙሮች", "Rounds completed")} value={group.currentRound} />
            </dl>
            {action === "joined" && (
              <p role="status" className="mb-4 text-green-800">
                {t("እቁቡን ተቀላቅለዋል።", "You joined this group.")}
              </p>
            )}
            {group.status === "COMPLETED" ? (
              <p>{t("እቁቡ ተጠናቋል።", "This group has finished.")}</p>
            ) : member && hasPaidNextRound ? (
              <p className="font-bold text-green-800">{t(`ለዙር ${round} ከፍለዋል።`, `Round ${round} paid.`)}</p>
            ) : !member && (group.status !== "OPEN" || full) ? (
              <p>
                {full
                  ? t("እቁቡ ሞልቷል።", "This group is full.")
                  : t("እቁቡ ለአዲስ አባላት ክፍት አይደለም።", "This group is closed to new members.")}
              </p>
            ) : (
              <button className="primary w-full" onClick={submit} disabled={action === "busy"}>
                {action === "busy"
                  ? t("ይጠብቁ…", "Please wait…")
                  : member
                    ? t(`ለዙር ${round} ይክፈሉ`, `Pay for round ${round}`)
                    : t("እቁቡን ይቀላቀሉ", "Join group")}
              </button>
            )}
            {action === "failed" && (
              <p role="alert" className="mt-4 text-red-700">
                {member
                  ? t("የክፍያ ገጹን መክፈት አልተቻለም።", "Couldn’t open checkout.")
                  : t("እቁቡን መቀላቀል አልተቻለም።", "Couldn’t join this group.")}
              </p>
            )}
          </section>
          <section className="panel">
            <h2 className="mb-4 text-xl font-bold">{t("የእቁብ አባላት", "Members")}</h2>
            {!members.length && <p>{t("ገና አባል የለም።", "No members yet.")}</p>}
            <ul className="divide-y divide-blue-100">
              {members.map((m) => (
                <li className="flex items-center justify-between gap-3 py-3" key={m.id}>
                  <span>
                    {m.user.firstName} {m.user.lastName}
                  </span>
                  {m.hasWon && (
                    <span className="rounded-lg bg-green-50 px-3 py-1 text-sm text-green-800">
                      {t("ዕጣ የወጣላቸው", "Drawn")}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section className="panel">
          <h2 className="mb-4 text-xl font-bold">{t("የዕጣ ታሪክ", "Draw history")}</h2>
          {!history.length && <p className="text-gray-600">{t("ገና ዕጣ አልወጣም።", "No draws yet.")}</p>}
          <ol className="divide-y divide-blue-100">
            {history.map((r) => (
              <li key={r.id} className="flex flex-wrap justify-between gap-2 py-3">
                <span>
                  {t("ዙር", "Round")} {r.roundNumber}
                </span>
                <strong>{r.winner.firstName}</strong>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <MiniFooter />
    </div>
  );
}
