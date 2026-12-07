import Image from "next/image";
import {
  Target,
  Calendar,
  CheckCircle2,
  Wallet,
  ClipboardList,
  Gauge,
  ShieldCheck,
  HardHat,
} from "lucide-react";

const tunnel = {
  totalLength: 5629.0,
  excavated: 1869.32,
  remaining: 3759.68,
  progressPercent: 33.21,
};

const workPackages = [
  {
    name: "Tunnel Works",
    subtitle: "(Headrace & Outlet Tunnels)",
    components: "Adit D/S, Adit U/S, Inlet & Outlet Tunnel",
    contractValue: "1,803,492,935",
    progress: 33.21,
  },
  {
    name: "Headworks",
    subtitle: null,
    components: "Desander, Barrage, Spillway, Intake, etc.",
    contractValue: "556,026,537",
    progress: 70,
  },
  {
    name: "Powerhouse",
    subtitle: null,
    components: "Civil Works",
    contractValue: "283,076,072",
    progress: 10,
  },
];

const totalProject = {
  components: "All Major Civil Components",
  contractValue: "2,642,595,543",
  progress: 40,
};

const keyHighlights = [
  "Headrace tunnel excavation is advanced with both adits and inlet & outlet tunnels under active excavation.",
  "Headworks major structures including desander, barrage, spillway and intake are progressing well.",
  "Powerhouse civil works have started with excavation and initial structures under progress.",
  "All works are being executed with focus on quality, safety and timely completion.",
];

const keyMetrics = [
  { icon: Wallet, label: "Total Project Cost (NPR)", value: "4,400,000,000" },
  { icon: ClipboardList, label: "IPC Expenses to Date (NPR)", value: "1,054,889,659.90" },
  { icon: Gauge, label: "Overall Work Progress (Achieved)", value: "40%" },
];

export default function LowerBalephiHydroelectricProjectPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 bg-dark-900 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/sajha-project-image.png"
            alt="Lower Balephi Hydroelectric Project construction site"
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-dark-900/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-semibold mb-6">
            Our Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4">
            Lower Balephi Hydroelectric Project{" "}
            <span className="text-gradient">(22.5 MW)</span>
          </h1>
          <p className="text-lg text-slate-300 mb-10">
            Overall Physical Progress Till Ashad 2083
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm">
              <Target className="w-6 h-6 text-primary-400" />
              <div className="text-left">
                <p className="text-sm text-slate-400">Overall project physical progress achieved</p>
                <p className="text-2xl font-extrabold text-emerald-400">40%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm">
              <Calendar className="w-6 h-6 text-primary-400" />
              <div className="text-left">
                <p className="text-sm text-slate-400">Status up to</p>
                <p className="text-lg font-bold text-white">Ashad 2083</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tunnel Excavation Summary + Physical Progress by Work Package */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          {/* Tunnel Excavation Summary */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <div className="bg-dark-900 px-6 py-4">
              <h2 className="text-white font-bold tracking-wide">TUNNEL EXCAVATION SUMMARY</h2>
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Total Tunnel Length</span>
                <span className="font-bold text-slate-900">
                  {tunnel.totalLength.toLocaleString(undefined, { minimumFractionDigits: 2 })} m
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Total Excavated</span>
                <span className="font-bold text-slate-900">
                  {tunnel.excavated.toLocaleString(undefined, { minimumFractionDigits: 2 })} m
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Remaining Length</span>
                <span className="font-bold text-slate-900">
                  {tunnel.remaining.toLocaleString(undefined, { minimumFractionDigits: 2 })} m
                </span>
              </div>
              <div className="pt-3 mt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-sm text-slate-600">Overall Tunnel Progress</span>
                <span className="font-extrabold text-emerald-600 text-lg">
                  {tunnel.progressPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Physical Progress by Work Package */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <div className="bg-dark-900 px-6 py-4">
              <h2 className="text-white font-bold tracking-wide">PHYSICAL PROGRESS BY WORK PACKAGE</h2>
            </div>
            <div className="p-6 sm:p-8 space-y-6">
              {workPackages.map((pkg) => (
                <div key={pkg.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="font-bold text-slate-900">
                        {pkg.name}
                        {pkg.subtitle && (
                          <span className="text-sm font-normal text-slate-500"> {pkg.subtitle}</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">{pkg.components}</p>
                    </div>
                    <span className="font-extrabold text-emerald-600 flex-shrink-0 ml-4">
                      {pkg.progress}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Contract Value: NPR {pkg.contractValue}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <p className="font-extrabold text-slate-900">TOTAL PROJECT</p>
                    <p className="text-xs text-slate-500">{totalProject.components}</p>
                  </div>
                  <span className="font-extrabold text-primary-700 text-xl flex-shrink-0 ml-4">
                    {totalProject.progress}%
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Contract Value: NPR {totalProject.contractValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights + Project Cost & Key Metrics */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          {/* Key Highlights */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <div className="bg-dark-900 px-6 py-4">
              <h2 className="text-white font-bold tracking-wide">KEY HIGHLIGHTS</h2>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              {keyHighlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-relaxed">{highlight}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Cost & Key Metrics */}
          <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <div className="bg-dark-900 px-6 py-4">
              <h2 className="text-white font-bold tracking-wide">PROJECT COST &amp; KEY METRICS</h2>
            </div>
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {keyMetrics.map((metric) => (
                  <div key={metric.label} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-3">
                      <metric.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <p className="text-sm sm:text-base font-extrabold text-slate-900 break-words">
                      {metric.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{metric.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-3 bg-primary-50 rounded-xl p-4 border border-primary-100">
                <ShieldCheck className="w-6 h-6 text-primary-600 flex-shrink-0" />
                <div>
                  <p className="font-bold text-slate-900 text-sm mb-1">Our Commitment</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We are committed to completing the project with highest standards of quality,
                    safety and environmental responsibility within the planned timeline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-dark-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-center">
          <div className="flex items-center gap-3">
            <HardHat className="w-6 h-6 text-primary-400" />
            <p className="text-white font-medium">
              Overall Project Physical Progress Achieved:{" "}
              <span className="text-2xl font-extrabold text-amber-400 ml-1">40%</span>
            </p>
          </div>
          <div className="hidden sm:block w-px h-8 bg-white/20" />
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-primary-400" />
            <p className="text-white">
              Status Up To <span className="font-bold">Ashad 2083</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
