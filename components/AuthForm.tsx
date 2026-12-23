"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isAxiosError } from "axios";
import api from "@/lib/axios";
import { useLanguage } from "./Language";

interface Session {
  token: string;
  firstName: string;
  userId: number;
  role: string;
}

export default function AuthForm({ register = false }: { register?: boolean }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [state, setState] = useState<"idle" | "busy" | "error" | "offline" | "registered">("idle");
  const signIn = t("ይግቡ", "Sign in");
  const create = t("አካውንት ይክፈቱ", "Create account");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState("busy");
    try {
      if (register) {
        await api.post("/api/users/register", data);
        setState("registered");
        return;
      }
      const { data: session } = await api.post<Session>("/api/auth/login", data);
      if (!session.token || !session.userId || !session.firstName) throw new Error("Incomplete session");
      for (const key of ["token", "firstName", "userId", "role"] as const) {
        localStorage.setItem(key, String(session[key]));
      }
      router.replace("/dashboard");
    } catch (err) {
      setState(isAxiosError(err) && err.response && err.response.status < 500 ? "error" : "offline");
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:py-16">
      <div className="panel">
        <h1 className="mb-6 text-3xl font-bold">{register ? create : signIn}</h1>
        {state === "registered" ? (
          <div role="status">
            <p>
              {t(
                "አካውንትዎ ተከፍቷል። በኢሜልዎና በይለፍ ቃልዎ ይግቡ።",
                "Your account is ready. Sign in with your email and password.",
              )}
            </p>
            <Link href="/login" className="primary mt-6 w-full">
              {signIn}
            </Link>
          </div>
        ) : (
          <>
            <form method="post" onSubmit={submit} className="space-y-5">
              {register && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="firstName" label={t("ስም", "First name")} autoComplete="given-name" />
                    <Field name="lastName" label={t("የአባት ስም", "Last name")} autoComplete="family-name" />
                  </div>
                  <Field
                    type="tel"
                    name="phoneNumber"
                    label={t("ስልክ ቁጥር", "Phone number")}
                    autoComplete="tel"
                    pattern="(\+251[0-9]{9}|09[0-9]{8})"
                    hint={t("09XXXXXXXX ወይም +251XXXXXXXXX", "09XXXXXXXX or +251XXXXXXXXX")}
                  />
                </>
              )}
              <Field
                type="email"
                name="email"
                label={t("ኢሜል", "Email")}
                autoComplete={register ? "email" : "username"}
              />
              <Field
                type="password"
                name="password"
                label={t("የይለፍ ቃል", "Password")}
                autoComplete={register ? "new-password" : "current-password"}
              />
              {state === "error" && (
                <p role="alert" className="text-red-700">
                  {register
                    ? t("ምዝገባው አልተሳካም። መረጃዎን ያረጋግጡ።", "Check your details and try registering again.")
                    : t("ኢሜልዎንና የይለፍ ቃልዎን ያረጋግጡ።", "Check your email and password and try again.")}
                </p>
              )}
              {state === "offline" && (
                <p role="alert" className="text-red-700">
                  {t("አገልግሎቱ ለጊዜው አይገኝም። ቆይተው ይሞክሩ።", "The service is unavailable. Please try again later.")}
                </p>
              )}
              <button className="primary w-full" disabled={state === "busy"}>
                {state === "busy" ? t("እባክዎ ይጠብቁ…", "Please wait…") : register ? create : signIn}
              </button>
            </form>
            <p className="mt-6 text-center text-gray-600">
              {register ? t("አካውንት አለዎት?", "Already have an account?") : t("አዲስ ነዎት?", "New to DigitalEqub?")}{" "}
              <Link
                className="font-bold text-blue-600 hover:underline"
                href={register ? "/login" : "/register"}
              >
                {register ? signIn : create}
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  ...props
}: {
  hint?: string;
  pattern?: string;
  label: string;
  name: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input pattern=".*\S.*" {...props} required className="field mt-2" />
      {hint && <span className="mt-1 block text-xs font-normal text-gray-600">{hint}</span>}
    </label>
  );
}
