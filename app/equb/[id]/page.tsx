"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { 
  Users, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  ArrowLeft, 
  Loader2, 
  AlertCircle, 
  Wallet, 
  History,
  UserCheck,
  Lock
} from "lucide-react";
import MiniFooter from "@/components/MiniFooter";

export default function EqubDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [equb, setEqub] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchEqubDetails();
  }, [id]);

  const fetchEqubDetails = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const response = await api.get(`/api/equbs/${id}/details?userId=${userId}`);
      setEqub(response.data);
    } catch (err) {
      console.error("መረጃውን ማምጣት አልተቻለም");
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    setJoining(true);
    try {
      const userId = localStorage.getItem("userId");
      await api.post("/api/equbs/join", { userId, equbGroupId: id });
      alert("እቁቡን በትክክል ተቀላቅለዋል!");
      fetchEqubDetails();
    } catch (err: any) {
      alert(err.response?.data?.message || "መቀላቀል አልተቻለም");
    } finally {
      setJoining(false);
    }
  };

  const handlePayment = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const response = await api.post("/api/equb/pay/initiate", { userId, equbGroupId: id });
      window.location.href = response.data;
    } catch (err: any) {
      alert(err.response?.data?.message || "የክፍያ ሊንክ ማመንጨት አልተቻለም");
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
    </div>
  );

  const userId = localStorage.getItem("userId");
  const isMember = equb?.members?.some((m: any) => m.user.id == userId);
  const myMemberInfo = equb?.members?.find((m: any) => m.user.id == userId);
  const hasPaid = equb?.hasPaidNextRound;
  const status = equb?.groupInfo?.status;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <button onClick={() => router.push("/dashboard")} className="mb-6 flex items-center text-blue-600 hover:underline font-medium">
        <ArrowLeft className="mr-2 h-5 w-5" /> ወደ ዳሽቦርድ ተመለስ
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{equb?.groupInfo?.name}</h1>
                <div className="mt-2 flex items-center gap-2 text-gray-500 text-sm">
                  <UserCheck size={16} className="text-green-600" />
                  <span>የፈጠረው፡ <b>{equb?.groupInfo?.createdBy?.firstName} {equb?.groupInfo?.createdBy?.lastName}</b></span>
                </div>
              </div>
              <span className={`rounded-full px-4 py-1 text-sm font-bold ${
                status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 
                status === 'OPEN' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                {status}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatCard icon={<DollarSign />} label="መዋጮ" value={`${equb?.groupInfo?.amountPerRound} ETB`} color="blue" />
              <StatCard icon={<Users />} label="አባላት" value={`${equb?.members?.length} / ${equb?.groupInfo?.maxMembers}`} color="purple" />
              <StatCard icon={<Calendar />} label="አይነት" value={equb?.groupInfo?.equbType} color="orange" />
              <StatCard icon={<CheckCircle />} label="ዙር" value={`#${equb?.groupInfo?.currentRound}`} color="green" />
            </div>

            <div className="mt-8">
              {isMember ? (
                <div className="space-y-4">
                  {hasPaid ? (
                    <div className="w-full rounded-2xl bg-green-50 py-4 text-green-600 font-bold text-lg border border-green-200 flex items-center justify-center gap-2">
                      <CheckCircle size={20} /> ለዙር {equb?.groupInfo?.currentRound + 1} ከፍለዋል
                    </div>
                  ) : (
                    <button onClick={handlePayment} className="w-full rounded-2xl bg-blue-600 py-4 text-white font-bold text-lg hover:bg-blue-700 transition shadow-xl flex items-center justify-center gap-2">
                      <Wallet size={20} /> ለዙር {equb?.groupInfo?.currentRound + 1} ይክፈሉ
                    </button>
                  )}
                </div>
              ) : (
                <button 
                  onClick={handleJoin} 
                  disabled={joining || status === 'PENDING' || equb?.members?.length >= equb?.groupInfo?.maxMembers}
                  className={`w-full rounded-2xl py-4 text-white font-bold text-lg transition flex items-center justify-center gap-2 ${
                    status === 'PENDING' ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-black'
                  }`}
                >
                  {status === 'PENDING' ? (
                    <><Lock size={20} /> በአድሚን መጽደቅ አለበት</>
                  ) : joining ? (
                    "በመቀላቀል ላይ..."
                  ) : (
                    "እቁቡን ተቀላቀል"
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Members List */}
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Users size={20} className="text-blue-600" /> የእቁብ አባላት
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {equb?.members?.map((member: any) => (
                <div key={member.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
                      {member.user.firstName[0]}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{member.user.firstName} {member.user.lastName}</p>
                    </div>
                  </div>
                  {member.hasWon && <span className="text-[10px] font-bold bg-green-600 text-white px-2 py-1 rounded-full uppercase">አሸናፊ</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* History Section */}
        <div className="rounded-3xl bg-white p-8 shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <History size={20} className="text-blue-600" /> የእጣ ታሪክ
          </h2>
          <div className="space-y-6">
            {equb?.history?.length > 0 ? (
              equb.history.map((round: any) => (
                <div key={round.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">{round.roundNumber}</div>
                    <div className="w-0.5 h-full bg-gray-100"></div>
                  </div>
                  <div className="pb-6">
                    <p className="text-sm font-bold text-gray-900">ዙር {round.roundNumber} አሸናፊ</p>
                    <p className="text-blue-600 font-medium">{round.winner.firstName}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm text-center py-10">ገና እጣ አልወጣም።</p>
            )}
          </div>
        </div>
      </div>
      <MiniFooter />
    </div>
  );
}

function StatCard({ icon, label, value, color }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
  };
  return (
    <div className={`flex flex-col items-center p-4 rounded-2xl ${colors[color]}`}>
      <div className="mb-2">{icon}</div>
      <span className="text-[10px] uppercase font-bold opacity-60">{label}</span>
      <span className="font-extrabold text-sm">{value}</span>
    </div>
  );
}