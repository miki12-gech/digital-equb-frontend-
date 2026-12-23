"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { 
  Users, 
  PlusCircle, 
  Wallet, 
  LogOut, 
  LayoutDashboard, 
  History, 
  ShieldCheck, 
  ArrowRight 
} from "lucide-react";
import MiniFooter from "@/components/MiniFooter";
export default function DashboardPage() {
  const [availableEqubs, setAvailableEqubs] = useState([]);
  const [myEqubs, setMyEqubs] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [role, setRole] = useState("");
  const [activeTab, setActiveTab] = useState("available"); // "available" ወይም "my"
  const router = useRouter();

  useEffect(() => {
    const name = localStorage.getItem("firstName");
    const userId = localStorage.getItem("userId");
    const userRole = localStorage.getItem("role");
    
    if (!name || !userId) {
      router.push("/login");
    } else {
      setFirstName(name);
      setRole(userRole || "MEMBER");
      fetchData(userId);
    }
  }, []);

  const fetchData = async (userId: string) => {
    try {
      const [availableRes, myRes] = await Promise.all([
        api.get("/api/equbs/available"),
        api.get(`/api/equbs/my-equbs/${userId}`)
      ]);
      setAvailableEqubs(availableRes.data);
      setMyEqubs(myRes.data);
    } catch (err) {
      console.error("መረጃ ማምጣት አልተቻለም");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-white px-6 py-4 border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Wallet className="text-accent" size={24} />
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Digital Equb</h1>
        </div>
        
        <div className="flex items-center gap-4">
          {/* አድሚን ከሆነ ብቻ የሚታይ በተን */}
          {role === "ADMIN" && (
            <button 
              onClick={() => router.push("/admin")}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-xl font-semibold hover:bg-amber-100 transition"
            >
              <ShieldCheck size={18} /> አድሚን ፓናል
            </button>
          )}
          
          <div className="h-8 w-px bg-gray-200 mx-2 hidden md:block"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-gray-900">{firstName}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{role}</p>
            </div>
            <button onClick={handleLogout} className="rounded-xl bg-gray-100 p-2.5 text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">
        {/* Welcome & Action Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">ሰላም፣ {firstName}! 👋</h2>
            <p className="text-gray-500 mt-1">የእርስዎን እቁቦች እዚህ ያስተዳድሩ።</p>
          </div>
          
          <button 
            onClick={() => router.push("/create-equb")}
            className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-white font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 active:scale-95"
          >
            <PlusCircle size={22} /> አዲስ እቁብ ፍጠር
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-8 border-b border-gray-200">
          <button 
            onClick={() => setActiveTab("available")}
            className={`pb-4 px-2 font-bold text-sm uppercase tracking-wider transition-all ${activeTab === "available" ? "border-b-4 border-blue-600 text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          >
            ክፍት እቁቦች ({availableEqubs.length})
          </button>
          <button 
            onClick={() => setActiveTab("my")}
            className={`pb-4 px-2 font-bold text-sm uppercase tracking-wider transition-all ${activeTab === "my" ? "border-b-4 border-blue-600 text-blue-600" : "text-gray-400 hover:text-gray-600"}`}
          >
            የእኔ እቁቦች ({my_equbs_count(myEqubs)})
          </button>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {activeTab === "available" ? (
            availableEqubs.length > 0 ? (
              availableEqubs.map((equb: any) => <EqubCard key={equb.id} equb={equb} router={router} />)
            ) : (
              <EmptyState message="ምንም ክፍት እቁብ የለም።" />
            )
          ) : (
            myEqubs.length > 0 ? (
              myEqubs.map((equb: any) => <EqubCard key={equb.id} equb={equb} router={router} isMyEqub={true} />)
            ) : (
              <EmptyState message="እስካሁን የገቡበት እቁብ የለም።" />
            )
          )}
        </div>
      </div> {/* የ max-w-7xl div መዝጊያ */}
      <MiniFooter />
    </div>
  );
}

// Helper function to count my equbs safely
function my_equbs_count(list: any[]) {
  return list ? list.length : 0;
}

// Equb Card Component
function EqubCard({ equb, router, isMyEqub = false }: any) {
  return (
    <div className="group relative rounded-3xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-2xl ${isMyEqub ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'} group-hover:scale-110 transition-transform`}>
          {isMyEqub ? <History size={24} /> : <Users size={24} />}
        </div>
        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${equb.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
          {equb.status}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{equb.name}</h3>
      <p className="text-gray-500 text-sm line-clamp-2 mb-6 leading-relaxed">{equb.description || "ምንም መግለጫ አልተሰጠም።"}</p>
      
      <div className="grid grid-cols-2 gap-4 py-4 border-t border-gray-50">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">መዋጮ</p>
          <p className="text-lg font-black text-gray-800">{equb.amountPerRound} <span className="text-xs font-normal text-gray-500">ETB</span></p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">ዙር</p>
          <p className="text-lg font-black text-gray-800">#{equb.currentRound}</p>
        </div>
      </div>

      <button 
        onClick={() => router.push(`/equb/${equb.id}`)}
        className={`mt-4 w-full flex items-center justify-center gap-2 rounded-2xl py-4 font-bold transition-all ${
          isMyEqub 
          ? "bg-gray-900 text-white hover:bg-blue-600" 
          : "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white"
        }`}
      >
        {isMyEqub ? "ዝርዝርና ክፍያ" : "ዝርዝር መረጃ"}
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

// Empty State Component
function EmptyState({ message }: { message: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 bg-white rounded-[40px] border-2 border-dashed border-gray-100">
      <div className="bg-gray-50 p-6 rounded-full mb-4">
        <LayoutDashboard size={48} className="text-gray-200" />
      </div>
      <p className="text-gray-400 font-bold text-lg">{message}</p>
      <p className="text-gray-300 text-sm mt-1">አዲስ እቁብ በመፍጠር ይጀምሩ።</p>
    </div>
     
  
  );
}