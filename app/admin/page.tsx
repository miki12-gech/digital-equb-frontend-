"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { 
  Users, 
  DollarSign, 
  ArrowLeft, 
  Loader2, 
  ShieldAlert,
  CheckCircle2,
  Clock,
  Trash2,
  Check
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [allEqubs, setAllEqubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "ADMIN") {
      setIsAdmin(false);
      setLoading(false);
    } else {
      setIsAdmin(true);
      fetchAdminData();
    }
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, equbsRes] = await Promise.all([
        api.get("/api/admin/stats"),
        api.get("/api/admin/all-equbs")
      ]);
      setStats(statsRes.data);
      setAllEqubs(equbsRes.data);
    } catch (err) {
      console.error("የአድሚን መረጃ ማምጣት አልተቻለም");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    if (confirm("ይህንን እቁብ ማጽደቅ ይፈልጋሉ?")) {
      await api.post(`/api/admin/equb/${id}/approve`);
      fetchAdminData();
    }
  };

  const handleStart = async (id: number) => {
    if (confirm("ይህንን እቁብ ማስጀመር ይፈልጋሉ?")) {
      try {
        await api.post(`/api/admin/equb/${id}/start`);
        fetchAdminData();
      } catch (err: any) {
        alert(err.response?.data?.message || "ማስጀመር አልተቻለም");
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("እርግጠኛ ነዎት? ይህ እቁብ ሙሉ በሙሉ ይጠፋል!")) {
      await api.delete(`/api/admin/equb/${id}`);
      fetchAdminData();
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
    </div>
  );

  if (!isAdmin) return (
    <div className="flex h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <ShieldAlert size={64} className="text-red-500 mb-4" />
      <h1 className="text-2xl font-bold text-gray-900">ይቅርታ፣ ይህ ገጽ ለአድሚን ብቻ የተፈቀደ ነው!</h1>
      <button onClick={() => router.push("/dashboard")} className="mt-6 rounded-xl bg-blue-600 px-6 py-2 text-white font-bold">
        ወደ ዳሽቦርድ ተመለስ
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <button onClick={() => router.push("/dashboard")} className="mb-2 flex items-center text-blue-600 hover:underline text-sm font-medium">
              <ArrowLeft size={16} className="mr-1" /> ወደ ዳሽቦርድ
            </button>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">የአድሚን መቆጣጠሪያ</h1>
          </div>
          <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-2xl text-sm font-bold flex items-center gap-2">
            <ShieldAlert size={18} /> ADMIN MODE
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard icon={<Users size={24} />} label="ጠቅላላ ተጠቃሚዎች" value={stats?.totalUsers} color="blue" />
          <StatCard icon={<DollarSign size={24} />} label="ጠቅላላ የተሰበሰበ ብር" value={`${stats?.totalMoneyCollected?.toLocaleString()} ETB`} color="green" />
          <StatCard icon={<CheckCircle2 size={24} />} label="ንቁ እቁቦች" value={stats?.activeEqubs} color="purple" />
          <StatCard icon={<Clock size={24} />} label="በመጠባበቅ ላይ" value={stats?.pendingEqubs} color="orange" />
        </div>

        <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">ሁሉንም እቁቦች ይቆጣጠሩ</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">የእቁብ ስም</th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">ፈጣሪ</th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">ሁኔታ</th>
                  <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">ድርጊት</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {allEqubs.map((equb: any) => (
                  <tr key={equb.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">{equb.name}</td>
                    <td className="p-4 text-sm text-gray-600">{equb.createdBy?.firstName}</td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                        equb.status === 'ACTIVE' ? 'bg-green-100 text-green-600' : 
                        equb.status === 'OPEN' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                      }`}>
                        {equb.status}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      {equb.status === 'PENDING' && (
                        <button onClick={() => handleApprove(equb.id)} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
                          <Check size={16} />
                        </button>
                      )}
                      {equb.status === 'OPEN' && (
                        <button onClick={() => handleStart(equb.id)} className="bg-green-600 text-white px-3 py-1 rounded-lg text-xs font-bold hover:bg-green-700 transition">
                          አስጀምር
                        </button>
                      )}
                      <button onClick={() => handleDelete(equb.id)} className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: any) {
  const colors: any = {
    blue: "bg-blue-600 shadow-blue-100",
    green: "bg-emerald-600 shadow-emerald-100",
    purple: "bg-violet-600 shadow-violet-100",
    orange: "bg-orange-500 shadow-orange-100",
  };
  return (
    <div className={`${colors[color]} p-6 rounded-[24px] text-white shadow-xl`}>
      <div className="bg-white/20 w-fit p-3 rounded-2xl mb-4">{icon}</div>
      <p className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-black">{value}</p>
    </div>
  );
}