"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { User, Mail, Phone, Lock, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

// TypeScript ስህተቱን ለመከላከል የ Props አይነትን እዚህ እንገልጻለን
interface InputGroupProps {
  icon: React.ReactNode;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("/api/users/register", formData);
      alert("ምዝገባዎ ተሳክቷል! አሁን መግባት ይችላሉ።");
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "ምዝገባው አልተሳካም፤ እባክዎ በድጋሚ ይሞክሩ።");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-[32px] bg-white p-8 md:p-12 shadow-xl shadow-blue-100 border border-gray-100">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">አዲስ አካውንት</h2>
          <p className="mt-2 text-gray-500">የዲጂታል እቁብ ቤተሰብን ይቀላቀሉ</p>
        </div>

        {error && <div className="mb-6 rounded-2xl bg-red-50 p-4 text-sm text-red-600 border border-red-100">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <InputGroup 
              icon={<User size={18} />} 
              placeholder="ስም" 
              value={formData.firstName} 
              onChange={(v: string) => setFormData({...formData, firstName: v})} 
            />
            <InputGroup 
              icon={<User size={18} />} 
              placeholder="የአባት ስም" 
              value={formData.lastName} 
              onChange={(v: string) => setFormData({...formData, lastName: v})} 
            />
          </div>

          <InputGroup 
            icon={<Phone size={18} />} 
            type="tel" 
            placeholder="ስልክ ቁጥር" 
            value={formData.phoneNumber} 
            onChange={(v: string) => setFormData({...formData, phoneNumber: v})} 
          />

          <InputGroup 
            icon={<Mail size={18} />} 
            type="email" 
            placeholder="ኢሜል" 
            value={formData.email} 
            onChange={(v: string) => setFormData({...formData, email: v})} 
          />

          <InputGroup 
            icon={<Lock size={18} />} 
            type="password" 
            placeholder="ፓስወርድ" 
            value={formData.password} 
            onChange={(v: string) => setFormData({...formData, password: v})} 
          />

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:bg-gray-300"
          >
            {loading ? <Loader2 className="animate-spin" /> : "ይመዝገቡ"}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          አካውንት አለዎት?{" "}
          <Link href="/login" className="font-bold text-blue-600 hover:underline">
            ይግቡ
          </Link>
        </p>
      </div>
    </div>
  );
}

// እዚህ ጋር Props በትክክል ተገልጸዋል
function InputGroup({ icon, type = "text", placeholder, value, onChange }: InputGroupProps) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-4 text-gray-400">{icon}</div>
      <input
        type={type}
        required
        className="w-full rounded-2xl border border-gray-100 bg-gray-50 p-4 pl-12 text-sm focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}