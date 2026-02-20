"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { Lock, Mail, Loader2 } from "lucide-react";
import Link from "next/link"; // አዲስ የተጨመረ

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/api/auth/login", { email, password });
      
      // መረጃዎቹን ማስቀመጥ
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("userId", response.data.userId);
      localStorage.setItem("firstName", response.data.firstName);
      localStorage.setItem("role", response.data.role);

      router.push("/dashboard");
    } catch (err: any) {
      setError("የተሳሳተ ኢሜል ወይም ፓስወርድ!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-[32px] bg-white p-8 md:p-12 shadow-xl border border-gray-100">
        <h2 className="mb-2 text-center text-3xl font-black text-gray-900 tracking-tight">Digital Equb</h2>
        <p className="mb-10 text-center text-gray-500">ወደ አካውንትዎ ይግቡ</p>

        {error && <div className="mb-6 rounded-2xl bg-red-50 p-4 text-sm text-red-600 border border-red-100">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">ኢሜል</label>
            <div className="relative">
              <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
              <input
                type="email"
                required
                className="w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 pl-12 focus:border-blue-500 focus:bg-white outline-none transition-all"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">ፓስወርድ</label>
            <div className="relative">
              <Lock className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
              <input
                type="password"
                required
                className="w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 pl-12 focus:border-blue-500 focus:bg-white outline-none transition-all"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:bg-gray-300"
          >
            {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "ግባ"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          አዲስ ነዎት?{" "}
          <Link href="/register" className="font-bold text-blue-600 hover:underline">
            አካውንት ይክፈቱ
          </Link>
        </p>
      </div>
    </div>
  );
}