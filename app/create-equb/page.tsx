"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { ArrowLeft, LayoutGrid, DollarSign, Users, Calendar, Info, Loader2 } from "lucide-react";

export default function CreateEqubPage() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    amountPerRound: "",
    maxMembers: "",
    equbType: "WEEKLY",
    startDate: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const userId = localStorage.getItem("userId");
      const requestBody = {
        ...formData,
        amountPerRound: parseFloat(formData.amountPerRound),
        maxMembers: parseInt(formData.maxMembers),
        createdByUserId: parseInt(userId || "0"),
      };

      await api.post("/api/equb/create", requestBody);
      alert("እቁቡ በትክክል ተፈጥሯል!");
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.response?.data?.message || "እቁብ መፍጠር አልተቻለም");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <button onClick={() => router.back()} className="mb-6 flex items-center text-blue-600 hover:underline font-medium">
          <ArrowLeft className="mr-2 h-5 w-5" /> ተመለስ
        </button>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-gray-900">አዲስ እቁብ ይፍጠሩ</h1>
            <p className="text-gray-500 mt-2">የእቁቡን ዝርዝር መረጃዎች እዚህ ያስገቡ።</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* የእቁብ ስም */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">የእቁብ ስም</label>
              <div className="relative">
                <LayoutGrid className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  required
                  className="w-full rounded-2xl border border-gray-200 p-3.5 pl-12 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                  placeholder="ምሳሌ፡ የሰፈር ጓደኞች እቁብ"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            {/* መግለጫ */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">መግለጫ (Description)</label>
              <div className="relative">
                <Info className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                <textarea
                  className="w-full rounded-2xl border border-gray-200 p-3.5 pl-12 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                  placeholder="ስለ እቁቡ አጭር መግለጫ..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* የመዋጮ መጠን */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">የመዋጮ መጠን (ETB)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="number"
                    required
                    className="w-full rounded-2xl border border-gray-200 p-3.5 pl-12 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                    placeholder="1000"
                    value={formData.amountPerRound}
                    onChange={(e) => setFormData({ ...formData, amountPerRound: e.target.value })}
                  />
                </div>
              </div>

              {/* የአባላት ብዛት */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">ከፍተኛ የአባላት ብዛት</label>
                <div className="relative">
                  <Users className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="number"
                    required
                    className="w-full rounded-2xl border border-gray-200 p-3.5 pl-12 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                    placeholder="10"
                    value={formData.maxMembers}
                    onChange={(e) => setFormData({ ...formData, maxMembers: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* የእቁብ አይነት */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">የእቁብ አይነት</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <select
                    className="w-full rounded-2xl border border-gray-200 p-3.5 pl-12 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition appearance-none bg-white"
                    value={formData.equbType}
                    onChange={(e) => setFormData({ ...formData, equbType: e.target.value })}
                  > <option value="DAILY">የ እንድ ቀን (Daily)</option>
                    <option value="WEEKLY">ሳምንታዊ (Weekly)</option>
                    <option value="MONTHLY">ወርሃዊ (Monthly)</option>
                  </select>
                </div>
              </div>

              {/* የሚጀመርበት ቀን */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">የመጀመሪያ ዙር ቀን</label>
                <input
                  type="date"
                  required
                  className="w-full rounded-2xl border border-gray-200 p-3.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-8 rounded-2xl bg-blue-600 py-4 text-white font-bold text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-100 flex items-center justify-center gap-2 disabled:bg-gray-300"
            >
              {loading ? <Loader2 className="animate-spin" /> : "እቁቡን ፍጠር"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}