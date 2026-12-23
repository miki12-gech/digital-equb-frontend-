"use client";

import Image from "next/image";
import heroPhoto from "@/public/digital-banking.png";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Smartphone, 
  TrendingUp,
  Lock,
  MousePointerClick,
  Award
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-white via-white to-blue-50 px-6 py-12 lg:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-12 items-center">
          <div className="z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent ring-1 ring-blue-600/20" />
              የወደፊቱ ቁጠባ እዚህ ይጀምራል
            </span>
            <h1 className="text-[clamp(1.75rem,10vw,4.5rem)] lg:text-[clamp(3rem,5.2vw,4.5rem)] font-black text-gray-900 leading-[1.14] tracking-tight">
              እቁብን በዲጂታል <br /> <span className="text-blue-600">ያጣጥሙ።</span>
            </h1>
            <p className="mt-6 text-base sm:text-xl text-gray-600 max-w-lg leading-relaxed">
              ከጓደኞችዎ እና ከቤተሰብዎ ጋር ደህንነቱ በተጠበቀ ሁኔታ ይቆጥቡ። በቻፓ (Chapa) የተደገፈ ፈጣን ክፍያ እና ግልጽ የእጣ አወጣጥ ሲስተም።
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => router.push("/register")}
                className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200 flex items-center justify-center gap-2 group"
              >
                አሁኑኑ ይጀምሩ <ArrowRight className="text-accent group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          <div className="rounded-[28px] bg-blue-100 p-1.5 shadow-xl shadow-blue-600/15 sm:rounded-[40px] sm:p-2">
            <Image
              src={heroPhoto}
              alt="የዲጂታል እቁብ መተግበሪያን በስልኩ የሚያሳይ ወጣት"
              preload
              placeholder="blur"
              sizes="(min-width: 1328px) 600px, (min-width: 1024px) calc(50vw - 64px), calc(100vw - 60px)"
              className="h-auto w-full rounded-[22px] sm:rounded-[32px]"
            />
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="bg-gray-900 py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
          <StatItem label="ተጠቃሚዎች" value="10,000+" />
          <StatItem label="ጠቅላላ ቁጠባ" value="50M+ ETB" />
          <StatItem label="ንቁ እቁቦች" value="500+" />
          <StatItem label="አሸናፊዎች" value="2,500+" />
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">ለምን ዲጂታል እቁብ?</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">ሲስተማችን ለተጠቃሚዎች ምቾት፣ ፍጥነት እና አስተማማኝ ደህንነት ተብሎ የተገነባ ነው።</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <FeatureCard 
            icon={<ShieldCheck size={48} />}
            title="ከፍተኛ ደህንነት"
            desc="የእርስዎ ገንዘብ እና መረጃ በዘመናዊ የባንክ ደረጃ ኢንክሪፕሽን የተጠበቀ ነው።"
          />
          <FeatureCard 
            icon={<Zap size={48} />}
            title="ፈጣን ክፍያ"
            desc="በቴሌብር፣ በሲቢኢ ብር እና በሌሎችም ባንኮች በሰከንዶች ውስጥ ይክፈሉ።"
          />
          <FeatureCard 
            icon={<TrendingUp size={48} />}
            title="ግልጽነት"
            desc="የእጣ አወጣጥ ሂደቱን እና የክፍያ ታሪክዎን በማንኛውም ሰዓት ይከታተሉ።"
          />
        </div>
      </section>

      {/* 4. How it Works (With p2.png) */}
      <section id="how-it-works" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1">
              <img 
                src="/p2.png" 
                alt="How it works" 
                className="w-full rounded-[50px] shadow-2xl border-8 border-white"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-12 leading-tight">በ 3 ቀላል እርምጃዎች <br/><span className="text-blue-600">መቆጠብ ይጀምሩ</span></h2>
              <div className="space-y-12">
                <StepItem number="01" title="ይመዝገቡ" desc="በጥቂት ሰከንዶች ውስጥ ስምዎን እና ስልክዎን በመጠቀም አካውንትዎን ይክፈቱ።" />
                <StepItem number="02" title="እቁብ ይቀላቀሉ" desc="የሚፈልጉትን የእቁብ አይነት ይምረጡ ወይም የራስዎን እቁብ በመፍጠር ጓደኞችዎን ይጋብዙ።" />
                <StepItem number="03" title="እጣዎን ይውሰዱ" desc="ክፍያዎን በወቅቱ ይፈጽሙ፣ ሲስተሙ በራሱ እጣ አውጥቶ ብርዎን በቀጥታ ገቢ ያደርጋል።" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Mobile Experience Section (With p3.png) */}
      <section className="py-32 px-6 bg-blue-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">በየትኛውም ቦታ ሆነው <br/><span className="text-blue-600">ይቆጣጠሩ</span></h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                የእኛ ሲስተም በስልክዎ ላይ በጣም ቀላል እና ፈጣን እንዲሆን ተደርጎ የተሰራ ነው። የትም ቦታ ይሁኑ፣ በማንኛውም ሰዓት ክፍያ መፈጸም እና አሸናፊዎችን ማየት ይችላሉ።
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3 font-bold text-gray-800">
                  <CheckCircle2 className="text-green-500" /> 24/7 አገልግሎት
                </div>
                <div className="flex items-center gap-3 font-bold text-gray-800">
                  <CheckCircle2 className="text-green-500" /> ፈጣን ኖቲፊኬሽን
                </div>
                <div className="flex items-center gap-3 font-bold text-gray-800">
                  <CheckCircle2 className="text-green-500" /> ቀላል አጠቃቀም
                </div>
                <div className="flex items-center gap-3 font-bold text-gray-800">
                  <CheckCircle2 className="text-green-500" /> አስተማማኝ
                </div>
              </div>
            </div>
            <div className="relative">
               <div className="absolute inset-0 bg-blue-600 rounded-full blur-[120px] opacity-20"></div>
               <img 
                src="/p3.png" 
                alt="Mobile Experience" 
                className="relative z-10 w-full h-auto rounded-[40px] shadow-2xl rotate-2 hover:rotate-0 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[50px] p-12 md:p-24 text-center text-white shadow-2xl shadow-blue-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <h2 className="text-4xl md:text-7xl font-black mb-8 leading-tight relative z-10">ዛሬውኑ መቆጠብ ይጀምሩ!</h2>
          <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto relative z-10">
            በሺዎች የሚቆጠሩ ኢትዮጵያውያንን ይቀላቀሉ እና የፋይናንስ ህይወትዎን በዘመናዊ መንገድ ያዘምኑ።
          </p>
          <button 
            onClick={() => router.push("/register")}
            className="px-16 py-6 bg-accent text-gray-900 rounded-3xl font-black text-2xl hover:scale-105 transition-all shadow-xl relative z-10"
          >
            አሁኑኑ ይጀምሩ
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// --- Helper Components ---

function StatItem({ label, value }: any) {
  return (
    <div className="group">
      <p className="text-5xl font-black text-white mb-3 group-hover:text-accent transition-colors">{value}</p>
      <p className="text-blue-100 text-sm uppercase tracking-[0.2em] font-bold">{label}</p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: any) {
  return (
    <div className="p-12 rounded-[50px] bg-white border border-gray-100 hover:shadow-3xl hover:-translate-y-2 transition-all duration-500 group">
      <div className="text-blue-600 mb-10 group-hover:scale-110 transition-transform inline-block p-4 bg-blue-50 rounded-3xl">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed text-lg">{desc}</p>
    </div>
  );
}

function StepItem({ number, title, desc }: any) {
  return (
    <div className="flex gap-8 group">
      <span className="text-7xl font-black text-blue-500 group-hover:text-blue-600 transition-colors">{number}</span>
      <div>
        <h4 className="text-2xl font-bold text-gray-900 mb-3">{title}</h4>
        <p className="text-gray-500 text-lg leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}