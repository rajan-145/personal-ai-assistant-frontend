import {
  Activity,
  CheckCircle,
  Sparkles,
  Zap,
  MessageCircle,
  ThumbsUp,
  ShieldCheck,
} from "lucide-react";

function MetricsOverview({ metrics = {} }) {
  const metricItems = [
    {
      key: "responseQuality",
      label: "Response Quality",
      score: metrics.responseQuality ?? 0,
      icon: Sparkles,
      color: "from-teal-400 to-cyan-400",
      description: "Clarity, context-awareness, and helpfulness",
    },
    {
      key: "accuracy",
      label: "Fact Accuracy",
      score: metrics.accuracy ?? 0,
      icon: ShieldCheck,
      color: "from-emerald-400 to-teal-400",
      description: "Absence of hallucinations or contradictions",
    },
    {
      key: "relevance",
      label: "Relevance & Focus",
      score: metrics.relevance ?? 0,
      icon: Zap,
      color: "from-cyan-400 to-blue-400",
      description: "Efficiency without unnecessary repetition",
    },
    {
      key: "satisfaction",
      label: "Client Satisfaction",
      score: metrics.satisfaction ?? 0,
      icon: ThumbsUp,
      color: "from-sky-400 to-indigo-400",
      description: "Positive sentiment and goal fulfillment",
    },
    {
      key: "naturalness",
      label: "Human Naturalness",
      score: metrics.naturalness ?? 0,
      icon: MessageCircle,
      color: "from-purple-400 to-pink-400",
      description: "Conversational tone and polite engagement",
    },
    {
      key: "engagement",
      label: "Engagement",
      score: metrics.engagement ?? 0,
      icon: Activity,
      color: "from-violet-400 to-purple-400",
      description: "Proactive, productive conversational drive",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-[#0b1628]/60 p-6 md:p-8 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs tracking-wider uppercase">
            <Activity size={14} />
            <span>Detailed Breakdown</span>
          </div>
          <h2>
            <span className="mt-1 text-xl font-bold text-white">
              Conversational Metrics
            </span>
          </h2>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#081222] px-3 py-1.5 text-xs text-slate-400">
          Scale: 0 - 100
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricItems.map((item) => {
          const Icon = item.icon;
          const score = item.score;
          return (
            <div
              key={item.key}
              className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#081222]/80 p-4 transition-all duration-300 hover:border-slate-700 hover:bg-[#0c1c2e]"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.label}
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="text-lg font-bold text-cyan-300">
                  {score}%
                </span>
              </div>

              {/* Progress Track */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-500`}
                  style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MetricsOverview;
