"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Users, CalendarDays, History } from "lucide-react";
import heroPhoto from "@/public/digital-banking.png";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/Language";

export default function LandingPage() {
  const { t } = useLanguage();
  const steps = [
    [
      Users,
      t("እቁብ ይምረጡ", "Choose a group"),
      t(
        "ክፍት እቁቦችን ይመልከቱ። መዋጮውና የክፍያ ጊዜው የሚስማማዎትን ይቀላቀሉ።",
        "Compare the contribution and payment schedule before joining an open group.",
      ),
    ],
    [
      CalendarDays,
      t("መዋጮዎን ይክፈሉ", "Make a contribution"),
      t(
        "ከእቁብዎ ገጽ የዙሩን ክፍያ በቻፓ ይፈጽሙ። ሲመለሱ የክፍያውን ሁኔታ ያረጋግጡ።",
        "Pay for the round through Chapa, then check the payment status on your group page.",
      ),
    ],
    [
      History,
      t("የዕጣ ውጤቱን ይመልከቱ", "Check the draw"),
      t(
        "በእቁብዎ ገጽ ላይ በየዙሩ ዕጣው ለማን እንደወጣ ይመልከቱ።",
        "Open the draw history to see whose turn it was to receive the pooled contributions each round.",
      ),
    ],
  ] as const;
  const questions = [
    [
      t("እቁብ ምንድን ነው?", "What is an equb?"),
      t(
        "አባላት በየዙሩ እኩል ገንዘብ ያዋጣሉ። የተሰበሰበውን ገንዘብ በየተራ ይወስዳሉ።",
        "An equb is a rotating savings group. Members contribute the same amount each round and take turns receiving the pool.",
      ),
    ],
    [
      t("የራሴን እቁብ እንዴት እፈጥራለሁ?", "How do I start a group?"),
      t(
        "ከገቡ በኋላ «አዲስ እቁብ» ይምረጡ። የመዋጮውን መጠን፣ የአባላትን ብዛትና የክፍያ ጊዜ ያስገቡ። አስተዳዳሪው ሲያጸድቀው ለአባላት ይከፈታል።",
        "Sign in and select New group. Enter the contribution, member limit and schedule. An administrator reviews the group before it opens for members.",
      ),
    ],
    [
      t("መዋጮው መቼ ይከፈላል?", "How often do members pay?"),
      t(
        "እንደ እቁቡ ዓይነት በየቀኑ፣ በየሳምንቱ ወይም በየወሩ ይከፈላል።",
        "Each group follows a daily, weekly or monthly schedule. Check the group details before you join.",
      ),
    ],
  ];

  return (
    <div className="bg-white">
      <section className="bg-linear-to-br from-white via-white to-blue-50">
        <div className="shell grid items-center gap-9 py-12 lg:grid-cols-2 lg:gap-12 lg:py-24">
          <div>
            <h1 className="text-[clamp(2.1rem,9vw,4.25rem)] leading-[1.15] font-bold tracking-tight lg:text-[clamp(3rem,5vw,4.25rem)]">
              {t("እቁብ ይፍጠሩ", "Start or join")}
              <br />
              <span className="text-blue-600">{t("ወይም ይቀላቀሉ", "an equb")}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-600">
              {t(
                "የእቁብዎን አባላት ይመልከቱ፣ መዋጮዎን ይክፈሉ፣ በየዙሩም ዕጣው ለማን እንደወጣ ይከታተሉ።",
                "See who’s in your savings group, pay your contribution and check the draw each round.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/register" className="primary">
                {t("አካውንት ይክፈቱ", "Create account")}
                <ArrowRight className="text-accent" size={20} />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline md:hidden"
              >
                {t("እንዴት ይሠራል?", "How it works")}
                <ChevronDown size={16} />
              </a>
            </div>
          </div>
          <div className="rounded-[28px] bg-blue-100 p-1.5 shadow-xl shadow-blue-600/15 sm:rounded-[40px] sm:p-2">
            <Image
              src={heroPhoto}
              preload
              placeholder="blur"
              alt={t("ዲጂታል እቁብን በስልኩ የሚያሳይ ወጣት", "A member showing DigitalEqub on his phone")}
              sizes="(min-width: 1280px) 568px, (min-width: 1024px) calc(50vw - 72px), calc(100vw - 52px)"
              className="h-auto w-full rounded-[22px] sm:rounded-[32px]"
            />
          </div>
        </div>
      </section>
      <section id="how-it-works" className="bg-gray-900 text-white">
        <div className="shell py-12 sm:py-16">
          <h2 className="text-3xl font-bold">{t("እቁቡ እንዴት ይሠራል?", "How it works")}</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
            {steps.map(([Icon, title, text]) => (
              <li key={title}>
                <h3 className="flex items-center gap-3 text-xl font-bold">
                  <Icon className="shrink-0 text-accent" />
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-blue-100">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="features" className="shell grid gap-6 py-14 md:grid-cols-3 md:py-20">
        <h2 className="text-3xl font-bold">{t("ተደጋጋሚ ጥያቄዎች", "Common questions")}</h2>
        <div className="divide-y divide-blue-100 border-y border-blue-100 md:col-span-2">
          {questions.map(([question, answer], i) => (
            <details key={i} className="group py-5">
              <summary className="flex items-center justify-between gap-4 text-lg font-bold text-blue-600">
                {question}
                <ChevronDown className="shrink-0 group-open:rotate-180" />
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-gray-600">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
