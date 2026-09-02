import { Award, Target, Smile, AlertTriangle, CheckCircle2 } from "lucide-react";

function GradeScoreCard({ summary }) {
  if (!summary) return null;

  const { overallScore = 0, grade = "N/A", clientGoal = {}, clientExperience = {} } = summary;

  // Grade color map
  const getGradeTheme = (g) => {
    if (g.startsWith("A")) {
      return {
        bg: "from-emerald-500/20 via-teal-500/10 to-transparent",
        border: "border-emerald-500/40",
        badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-emerald-500/20",
        text: "text-emerald-400",
        glow: "shadow-[0_0_50px_-12px_rgba(16,185,129,0.3)]",
      };
    }
    if (g.startsWith("B")) {
      return {
        bg: "from-cyan-500/20 via-teal-500/10 to-transparent",
        border: "border-cyan-500/40",
        badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-cyan-500/20",
        text: "text-cyan-400",
        glow: "shadow-[0_0_50px_-12px_rgba(6,182,212,0.3)]",
      };
    }
    if (g.startsWith("C")) {
      return {
        bg: "from-amber-500/20 via-yellow-500/10 to-transparent",
        border: "border-amber-500/40",
        badge: "bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-amber-500/20",
        text: "text-amber-400",
        glow: "shadow-[0_0_50px_-12px_rgba(245,158,11,0.3)]",
      };
    }
    return {
      bg: "from-rose-500/20 via-red-500/10 to-transparent",
      border: "border-rose-500/40",
      badge: "bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-rose-500/20",
      text: "text-rose-400",
      glow: "shadow-[0_0_50px_-12px_rgba(244,63,94,0.3)]",
    };
  };

  const theme = getGradeTheme(grade);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border bg-gradient-to-br ${theme.bg} ${theme.border} ${theme.glow} p-6 md:p-8 backdrop-blur-xl transition-all duration-300`}
    >
      {/* Background Accent Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Left Section: Grade & Score Display */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="relative flex h-28 w-28 md:h-32 md:md:w-32 items-center justify-center rounded-2xl border bg-[#081222]/90 shadow-2xl backdrop-blur-md">
            <span className={`text-4xl md:text-5xl font-black tracking-tight ${theme.text}`}>
              {grade}
            </span>
            <div className="absolute -bottom-2.5 rounded-full border border-slate-700 bg-[#0c1c2e] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
              Grade
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Award size={18} className={theme.text} />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Performance Evaluation
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-extrabold text-white">
                {overallScore}
              </span>
              <span className="text-base font-semibold text-slate-500">/ 100</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Comprehensive weighted quality score across coverage, accuracy, satisfaction, and relevance.
            </p>
          </div>
        </div>

        {/* Right Section: Key Signals (Goal Coverage, Satisfaction, Frustration) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
          {/* Goal Coverage */}
          <div className="rounded-2xl border border-slate-800 bg-[#081222]/70 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Target size={14} className="text-cyan-400" />
                Goal Coverage
              </span>
              <span className="font-semibold text-white">
                {clientGoal.goalCoverage ?? 0}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min(100, clientGoal.goalCoverage || 0)}%` }}
              />
            </div>
            <div className="mt-2 text-[11px] capitalize text-cyan-300/80">
              {clientGoal.goalStatus?.replace(/_/g, " ") || "In Progress"}
            </div>
          </div>

          {/* Client Satisfaction */}
          <div className="rounded-2xl border border-slate-800 bg-[#081222]/70 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
              <Smile size={14} className="text-emerald-400" />
              Satisfaction
            </div>
            <div className="text-lg font-bold capitalize text-white">
              {clientExperience.satisfactionLevel || "Neutral"}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[11px] text-emerald-400">
              <CheckCircle2 size={12} />
              <span>Observable feedback</span>
            </div>
          </div>

          {/* Frustration Level */}
          <div className="rounded-2xl border border-slate-800 bg-[#081222]/70 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
              <AlertTriangle size={14} className="text-amber-400" />
              Frustration Risk
            </div>
            <div className="text-lg font-bold capitalize text-white">
              {clientExperience.frustrationLevel || "None"}
            </div>
            <div className="mt-1 text-[11px] text-slate-400">
              Boredom risk: {clientExperience.boredomRisk || "Low"}
            </div>
          </div>
        </div>
      </div>

      {/* Goal Explanation Quote */}
      {clientGoal.primaryGoal && (
        <div className="mt-6 rounded-2xl border border-slate-800/80 bg-[#081222]/50 p-4 text-xs text-slate-300">
          <div className="font-semibold text-cyan-300 mb-1">Client Goal:</div>
          <p className="italic text-slate-300">"{clientGoal.primaryGoal}"</p>
          {clientGoal.explanation && (
            <p className="mt-1 text-slate-400">{clientGoal.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
}

export default GradeScoreCard;
