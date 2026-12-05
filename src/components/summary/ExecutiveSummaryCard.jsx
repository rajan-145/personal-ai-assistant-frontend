import { FileText, CheckCircle, Sparkles } from "lucide-react";

function ExecutiveSummaryCard({ summaryList = [] }) {
  if (!summaryList || summaryList.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-[#0b1628]/60 p-6 md:p-8 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs tracking-wider uppercase">
            <FileText size={14} />
            <span>AI Synthesis</span>
          </div>
          <h2>
            <span className="mt-1 text-xl font-bold text-white">
              Executive Conversation Summary
            </span>
          </h2>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-300">
          <Sparkles size={12} />
          <span>{summaryList.length} Key Points</span>
        </div>
      </div>

      <div className="space-y-3">
        {summaryList.map((point, index) => (
          <div
            key={index}
            className="flex items-start gap-3.5 rounded-2xl border border-slate-800/80 bg-[#081222]/60 p-4 transition-all hover:border-slate-700 hover:bg-[#081222]"
          >
            <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <CheckCircle size={14} />
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{point}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExecutiveSummaryCard;
