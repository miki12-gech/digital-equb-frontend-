"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/axios";
import { useLanguage } from "@/components/Language";
import { BackToGroups } from "@/components/Groups";

function Verify({ reference }: { reference: string }) {
  const { t } = useLanguage();
  const router = useRouter();
  const groupId = /^equb-u\d+-g(\d+)-r\d+-\d+$/.exec(reference)?.[1];
  const [status, setStatus] = useState(groupId ? "verifying" : "error");
  useEffect(() => {
    if (!groupId) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    api
      .get(`/api/equb/pay/verify/${reference}`, { signal: controller.signal, timeout: 30000 })
      .then((response) => {
        if (controller.signal.aborted) return;
        if (
          response.status !== 200 ||
          !response.data ||
          response.headers["content-type"]?.includes("text/html")
        )
          throw new Error("Unexpected response");
        setStatus("success");
        timer = setTimeout(() => router.replace(`/equb/${groupId}`), 2000);
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [groupId, reference, router]);
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="panel text-center" role="status">
        <h1 className="text-2xl font-bold">
          {status === "verifying"
            ? t("ክፍያዎን እያረጋገጥን ነው…", "Verifying your payment…")
            : status === "success"
              ? t("ክፍያዎ ተረጋግጧል።", "Payment confirmed")
              : t("ክፍያዎን ማረጋገጥ አልተቻለም።", "Couldn’t verify your payment")}
        </h1>
        {status === "error" && (
          <>
            <p className="my-5">
              {t(
                "እንደገና ከመክፈልዎ በፊት በእቁብዎ ገጽ ላይ የክፍያውን ሁኔታ ያረጋግጡ።",
                "Check the payment status in your group before paying again.",
              )}
            </p>
            <BackToGroups />
          </>
        )}
      </div>
    </div>
  );
}
function PaymentReference() {
  const reference = useSearchParams().get("txRef") ?? "";
  return <Verify key={reference} reference={reference} />;
}
export default function PaymentVerifyPage() {
  return (
    <Suspense>
      <PaymentReference />
    </Suspense>
  );
}
