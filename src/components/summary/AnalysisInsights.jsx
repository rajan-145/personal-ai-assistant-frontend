import {
  CheckCircle2,
  Lightbulb,
  AlertOctagon,
  CalendarCheck,
  TrendingUp,
  ShieldAlert,
} from "lucide-react";

function AnalysisInsights({
  strengths = [],
  improvements = [],
  majorIssues = [],
  appointment = {},
  businessOutcome = {},
  accuracyDetails = {},
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Strengths Card */}
      <div className="rounded-3xl border border-slate-800 bg-[#0b1628]/60 p-6 md:p-8 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs tracking-wider uppercase mb-2">
          <CheckCircle2 size={14} />
          <span>Observed Strengths</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-4">
          What the AI Did Well
        </h3>

        {strengths.length === 0 ? (
          <p className="text-xs text-slate-500 italic">No specific strengths recorded.</p>
        ) : (
          <ul className="space-y-2.5">
            {strengths.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-3.5 text-xs text-slate-200"
              >
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-emerald-400"
                />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Recommended Improvements */}
      <div className="rounded-3xl border border-slate-800 bg-[#0b1628]/60 p-6 md:p-8 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-wider uppercase mb-2">
          <Lightbulb size={14} />
          <span>Actionable Feedback</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-4">
          Areas for Improvement
        </h3>

        {improvements.length === 0 ? (
          <p className="text-xs text-slate-500 italic">No critical improvements needed.</p>
        ) : (
          <ul className="space-y-2.5">
            {improvements.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-amber-500/10 bg-amber-500/5 p-3.5 text-xs text-slate-200"
              >
                <Lightbulb
                  size={15}
                  className="mt-0.5 shrink-0 text-amber-400"
                />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Major Issues & Accuracy Alert (if any) */}
      <div className="rounded-3xl border border-slate-800 bg-[#0b1628]/60 p-6 md:p-8 backdrop-blur-xl lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs tracking-wider uppercase">
              <AlertOctagon size={14} />
              <span>Diagnostic & Risk Audit</span>
            </div>
            <h3 className="mt-1 text-lg font-bold text-white">
              Major Issues & Verification
            </h3>
          </div>

          <div
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              accuracyDetails.errorsFound || majorIssues.length > 0
                ? "border-rose-500/40 bg-rose-500/10 text-rose-300"
                : "border-teal-500/40 bg-teal-500/10 text-teal-300"
            }`}
          >
            {accuracyDetails.errorsFound || majorIssues.length > 0
              ? `${majorIssues.length} issue(s) detected`
              : "0 Errors Detected"}
          </div>
        </div>

        {majorIssues.length === 0 && !accuracyDetails.errorsFound ? (
          <div className="rounded-2xl border border-teal-500/20 bg-teal-500/5 p-5 text-center text-xs text-teal-300">
            <CheckCircle2 size={24} className="mx-auto mb-1.5 text-teal-400" />
            No major conversational anomalies or hallucinations found in this conversation.
          </div>
        ) : (
          <div className="space-y-3">
            {majorIssues.map((issue, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 text-xs"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="font-semibold text-rose-300 flex items-center gap-1.5">
                    <ShieldAlert size={14} />
                    <span>{issue.issue}</span>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      issue.severity === "high"
                        ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        : issue.severity === "medium"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-slate-700 text-slate-300"
                    }`}
                  >
                    {issue.severity}
                  </span>
                </div>
                {issue.evidence && (
                  <p className="mt-1 text-slate-400 italic">
                    Evidence: "{issue.evidence}"
                  </p>
                )}
              </div>
            ))}

            {accuracyDetails.errors?.map((err, idx) => (
              <div
                key={`err-${idx}`}
                className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-3 text-xs text-rose-200"
              >
                <span className="font-semibold text-rose-400">Error: </span>
                {err}
              </div>
            ))}
          </div>
        )}

        {/* Business & Appointment Outcomes Row */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Appointment Outcome */}
          <div className="rounded-2xl border border-slate-800 bg-[#081222]/80 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400">
                <CalendarCheck size={14} />
                Appointment Outcome
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-300">
                Score: {appointment.score ?? 0}
              </span>
            </div>
            <div className="text-sm font-semibold text-white capitalize">
              {appointment.status?.replace(/_/g, " ") || "Not Requested"}
            </div>
            {appointment.explanation && (
              <p className="mt-1 text-xs text-slate-400">
                {appointment.explanation}
              </p>
            )}
          </div>

          {/* Business Outcome */}
          <div className="rounded-2xl border border-slate-800 bg-[#081222]/80 p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-teal-400">
                <TrendingUp size={14} />
                Business Value
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-300">
                Score: {businessOutcome.score ?? 0}
              </span>
            </div>
            <div className="text-sm font-semibold text-white capitalize">
              {businessOutcome.outcome || "General Inquiry"}
            </div>
            {businessOutcome.explanation && (
              <p className="mt-1 text-xs text-slate-400">
                {businessOutcome.explanation}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalysisInsights;
