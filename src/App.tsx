import "./App.css";
import React, { useState } from "react";
import { GraduationCap, LogIn, UserPlus } from "lucide-react";

type AuthTab = "login" | "register";

interface StatItem {
  value: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: "100+", label: "Établissements" },
  { value: "16", label: "Domaines" },
  { value: "60+", label: "Pays" },
];

function App() {
  const [activeTab, setActiveTab] = useState<AuthTab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  return (
    <>
      <div className="relative min-h-screen w-full overflow-x-hidden font-sans   text-white selection:bg-emerald-600 selection:text-white">
        {/* Background Image & Olive/Green Gradient Overlay */}
        <div
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat animate-zoom "
          style={{
            backgroundImage: "url('/src/assets/images/universiteAlger.jpg')",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(42, 64, 41, 0.88) 0%, rgba(56, 80, 51, 0.72) 48%, rgba(76, 94, 58, 0.55) 100%)",
            }}
          />
        </div>

        {/* Main Layout Container */}
        <div className=" mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 py-7 sm:px-10 lg:px-14">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <a href="/" className="flex items-center gap-2.5 text-[#ECEAC4]">
              <GraduationCap className="h-6 w-6 stroke-[2] " />
              <span className="text-2xl font-bold tracking-wider">PROGRES</span>
            </a>

            <div className="text-[#ECEAC4] rounded-full border border-white/25 bg-black/20 px-4 py-1.5 backdrop-blur-sm ">
              <span className=" text-[10px] font-medium tracking-[0.12em] sm:text-xs  ">
                RÉPUBLIQUE ALGÉRIENNE DÉMOCRATIQUE ET POPULAIRE
              </span>
            </div>
          </header>

          {/* Hero & Authentication Section */}
          <main className=" my-auto grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12 lg:gap-8 ">
            {/* Left Column: Hero Content & Stats */}
            <div className="lg:col-span-7">
              {/* Red Status Badge */}
              <div className="mb-6 inline-flex items-center rounded-full bg-[#C83737] px-4 py-2 shadow-sm">
                <span className="text-[11px] leading-none font-bold tracking-wider  uppercase">
                  INSCRIPTIONS OUVERTES 2026-2027
                </span>
              </div>

              {/* Serif Headline */}

              <h1 className="bg-gradient-to-r from-white to-[#ECEAC4] bg-clip-text text-transparent font-serif text-5xl leading-[1.14] font-bold tracking-tight  sm:text-5xl lg:text-6xl">
                Étudiez en Algérie,
                <br />
                construisez votre avenir
              </h1>

              {/* Subtitle */}
              <p className="mt-5 max-w-lg text-base leading-relaxed  sm:text-[17px]  ">
                La plateforme officielle d&apos;inscription des étudiants
                étrangers dans les universités algériennes.
              </p>

              {/* Glassmorphic Stat Cards */}

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-3.5 sm:gap-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-md transition hover:bg-white/15 sm:px-5"
                  >
                    <div className="text-xl font-bold tracking-tight  sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium ">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Authentication Card */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="w-full max-w-105 rounded-3xl bg-[#FAF9F6] p-7 text-slate-800 shadow-2xl sm:p-8">
                {/* Segmented Tab Switcher */}
                <div className="grid grid-cols-2 rounded-xl bg-[#EFECE6] p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("login")}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all
   ${
     activeTab === "login"
       ? "bg-white text-[#558961] shadow-sm "
       : "text-[#5e6f61] hover:scale-105 hover:text-[#558961]"
   }`}
                  >
                    <LogIn className="h-3.5 w-3.5 text-[#3B6E4C]" />
                    <span>Connexion</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("register")}
                    className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-semibold transition-all
   ${
     activeTab === "register"
       ? "bg-white text-[#558961] shadow-sm "
       : "text-[#5e6f61] hover:scale-105 hover:text-[#558961]"
   }`}
                  >
                    <UserPlus className="h-3.5 w-3.5 text-[#3B6E4C]" />
                    <span>Créer un compte</span>
                  </button>
                </div>

                {/* Form */}
                <form key={activeTab} className="mt-6 space-y-4 animate-form">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#5e6f61] uppercase"
                    >
                      ADRESSE ÉLECTRONIQUE
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm text-slate-900 transition outline-none focus:border-[#3B6E4C] focus:ring-2 focus:ring-[#3B6E4C]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="mb-1.5 block text-[10px] font-bold tracking-wider text-[#5e6f61] uppercase"
                    >
                      MOT DE PASSE
                    </label>
                    <input
                      id="password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-11 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm text-slate-900 transition outline-none focus:border-[#3B6E4C] focus:ring-2 focus:ring-[#3B6E4C]/20"
                    />
                  </div>
                  {/*  {activeTab === "register" && (
                    <div>
                      <label
                        htmlFor="confirm-password"
                        className="mb-1.5 block text-[10px] font-bold tracking-wider text-slate-600 uppercase"
                      >
                        CONFIRMER LE MOT DE PASSE
                      </label>
                      <input
                        id="confirm-password"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="h-11 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 text-sm text-slate-900 transition outline-none focus:border-[#3B6E4C] focus:ring-2 focus:ring-[#3B6E4C]/20"
                      />
                    </div>
                  )}*/}

                  <button
                    type="submit"
                    className="mt-2 h-11 w-full rounded-xl bg-[#3A6B4C] text-[14px] font-semibold text-white shadow-sm transition hover:bg-[#2F583E] active:scale-[0.99]"
                  >
                    {activeTab === "login" ? "Se connecter" : "Créer un compte"}
                  </button>
                </form>

                {/* Divider */}
                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-slate-200"></div>

                  <span className="text-[11px] font-medium text-slate-400">
                    ou
                  </span>

                  <div className="h-px flex-1 bg-slate-200"></div>
                </div>
                {/* Google SSO Button */}
                <button
                  type="button"
                  className="text-[14px] flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 bg-white text-xs font-semibold text-[#5e6f61]  shadow-2xs transition hover:bg-slate-50 active:scale-[0.99]"
                >
                  <span>Continuer avec Google</span>
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
