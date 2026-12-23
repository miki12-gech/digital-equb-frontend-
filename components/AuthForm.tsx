"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { isAxiosError } from "axios";
import api from "@/lib/axios";
import { useLanguage } from "./Language";

const slowRequestMs = 5000;
const authTimeoutMs = 30000;
type FormState = "idle" | "busy" | "error" | "offline" | "registered" | "unconfirmed" | "conflict";

interface Session {
  token: string;
  firstName: string;
  userId: number;
  role: string;
}

export default function AuthForm({ register = false }: { register?: boolean }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [state, setState] = useState<FormState>("idle");
  const [slow, setSlow] = useState(false);
  const busy = state === "busy";

  useEffect(() => {
    // Start the API connection while the user fills in the form. Never submit credentials here.
    if (!api.defaults.baseURL) return;
    const controller = new AbortController();
    const path = register ? "/api/users/register" : "/api/auth/login";
    api.options(path, { signal: controller.signal, timeout: authTimeoutMs }).catch(() => {
      /* A failed preflight must not block the actual form submission. */
    });
    return () => controller.abort();
  }, [register]);

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setSlow(true), slowRequestMs);
    return () => clearTimeout(timer);
  }, [busy]);
  const signIn = t("ይግቡ", "Sign in");
  const create = t("አካውንት ይክፈቱ", "Create account");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "busy") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setSlow(false);
    setState("busy");
    try {
      if (register) {
        const response = await api.post<{ id: number }>("/api/users/register", data, {
          timeout: authTimeoutMs,
        });
        if (!response.data?.id) {
          setState("unconfirmed");
          return;
        }
        setState("registered");
        return;
      }
      const { data: session } = await api.post<Session>("/api/auth/login", data, { timeout: authTimeoutMs });
      if (!session.token || !session.userId || !session.firstName) throw new Error("Incomplete session");
      for (const key of ["token", "firstName", "userId", "role"] as const) {
        localStorage.setItem(key, String(session[key]));
      }
      router.replace("/dashboard");
    } catch (err) {
      const status = isAxiosError(err) ? err.response?.status : undefined;
      if (register && status === 409) setState("conflict");
      else if (status && [400, 401, 403, 422].includes(status)) setState("error");
      else setState(register ? "unconfirmed" : "offline");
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
              <fieldset className="min-w-0 space-y-5" disabled={busy}>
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
              </fieldset>
              {busy && slow && (
                <p role="status" className="text-sm text-blue-700">
                  {t(
                    "አገልጋዩ ምላሽ ለመስጠት ዘግይቷል። ጥያቄዎን እንደገና መላክ አያስፈልግም።",
                    "The server is taking longer than usual. No need to submit again.",
                  )}
                </p>
              )}
              {state === "unconfirmed" && (
                <p role="alert" className="text-sm text-red-800">
                  {t(
                    "አካውንትዎ መከፈቱን ማረጋገጥ አልቻልንም። እንደገና ከመመዝገብዎ በፊት ለመግባት ይሞክሩ።",
                    "We couldn’t confirm whether your account was created. Try signing in before registering again.",
                  )}
                </p>
              )}
              {state === "conflict" && (
                <p role="alert" className="text-sm text-red-800">
                  {t(
                    "በዚህ መረጃ የተከፈተ አካውንት አለ። ለመግባት ይሞክሩ።",
                    "An account already uses these details. Try signing in.",
                  )}
                </p>
              )}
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
              <button className="primary w-full" disabled={busy} aria-live="polite">
                {busy
                  ? register
                    ? t("አካውንትዎ በመከፈት ላይ ነው…", "Creating account…")
                    : t("በመግባት ላይ…", "Signing in…")
                  : register
                    ? create
                    : signIn}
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
