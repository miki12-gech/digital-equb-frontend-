"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/axios";
import { Loader2, CheckCircle, XCircle } from "lucide-react";

function VerifyContent() {
  const searchParams = useSearchParams();
  const txRef = searchParams.get("txRef");
  const [status, setStatus] = useState("verifying");
  const router = useRouter();

  useEffect(() => {
    if (txRef) verify();
  }, [txRef]);

  const verify = async () => {
    try {
      await api.get(`/api/equb/pay/verify/${txRef}`);
      setStatus("success");

      const parts = txRef?.split("-") || [];
      const groupId = parts[2]?.substring(1);

      setTimeout(() => {
        if (groupId) {
          // router.push ሳይሆን router.replace እንጠቀማለን
          // ይህ ማለት ይህ ገጽ በብሮውዘር ታሪክ ውስጥ አይቀመጥም
          router.replace(`/equb/${groupId}`); 
        } else {
          router.replace("/dashboard");
        }
      }, 2000);
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-xl text-center">
        {status === "verifying" && (
          <>
            <Loader2 className="h-16 w-16 animate-spin text-blue-600 mx-auto" />
            <h2 className="mt-6 text-2xl font-bold text-gray-800">ክፍያዎን እያረጋገጥን ነው</h2>
          </>
        )}
        {status === "success" && (
          <>
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-green-600">ክፍያው ተሳክቷል!</h2>
          </>
        )}
        {status === "error" && (
          <>
            <XCircle className="h-12 w-12 text-red-600 mx-auto" />
            <h2 className="mt-6 text-2xl font-bold text-red-600">ማረጋገጥ አልተቻለም</h2>
            <button onClick={() => router.replace("/dashboard")} className="mt-8 w-full rounded-2xl bg-blue-600 py-4 text-white font-bold">
              ወደ ዳሽቦርድ ተመለስ
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentVerifyPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>}>
      <VerifyContent />
    </Suspense>
  );
}