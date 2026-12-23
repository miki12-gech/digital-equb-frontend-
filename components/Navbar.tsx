"use client";
import Link from "next/link";
import { Wallet } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Wallet className="text-accent" size={24} />
        </div>
        <span className="text-2xl font-black text-gray-900 tracking-tighter">DigitalEqub</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-600">
        <Link href="#features" className="hover:text-blue-600 transition">ጥቅሞች</Link>
        <Link href="#how-it-works" className="hover:text-blue-600 transition">እንዴት ይሰራል?</Link>
        <Link href="/login" className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-200">ይጀምሩ</Link>
      </div>
    </nav>
  );
}