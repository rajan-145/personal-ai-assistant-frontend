import { useEffect, useState } from "react";
import {
  Sparkles,
  RefreshCw,
  Award,
  AlertCircle,
  CheckCircle,
  Calendar,
  Clock,
  MessageSquareOff,
} from "lucide-react";
import { getSummary, generateSummary } from "../../api/summary.api";
import GradeScoreCard from "../../components/summary/GradeScoreCard";
import MetricsOverview from "../../components/summary/MetricsOverview";
import ExecutiveSummaryCard from "../../components/summary/ExecutiveSummaryCard";
import AnalysisInsights from "../../components/summary/AnalysisInsights";

function SummaryPage() {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = "success") => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const loadSummary = async () => {
    try {
      setIsLoading(true);
      const res = await getSummary();
      if (res?.data) {
        setSummary(res.data);
      } else {
        setSummary(null);
      }
    } catch (err) {
      console.error("Failed to load summary:", err);
      // Non-blocking error if just empty
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      const res = await generateSummary();
      if (res?.data) {
        setSummary(res.data);
        showToast("Conversational grade & summary generated successfully!");
      }
    } catch (err) {
      console.error("Failed to generate summary:", err);
      const msg =
        err.response?.data?.message ||
        "Failed to generate summary. Make sure conversation history is present.";
      showToast(msg, "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return null;
    try {
      return new Date(dateStr).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="h-full overflow-y-auto px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
            <div
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-md ${
                toastMessage.type === "error"
                  ? "border-rose-500/40 bg-rose-950/90 text-rose-200"
                  : "border-teal-500/40 bg-[#0c1c2e]/90 text-teal-200"
              }`}
            >
              {toastMessage.type === "error" ? (
                <AlertCircle size={18} className="text-rose-400" />
              ) : (
                <CheckCircle size={18} className="text-teal-400" />
              )}
              <span className="text-sm font-medium">
                {toastMessage.message}
              </span>
            </div>
          </div>
        )}

        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs tracking-wider uppercase">
              <Award size={14} />
              <span>AI Evaluation & Insights</span>
            </div>
            <h1>
              <span className="mt-1 text-2xl md:text-3xl font-bold tracking-tight text-white">
                Conversation Grade & Summary
              </span>
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Objective AI audit of your conversations, client goals,
              satisfaction, and executive summary.
            </p>
          </div>

          {/* Action Button: Generate / Re-generate */}
          <div className="flex flex-wrap items-center gap-3">
            {summary?.updatedAt && (
              <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#081222] px-3 py-2 text-xs text-slate-400">
                <Clock size={13} className="text-slate-500" />
                <span>Updated {formatDate(summary.updatedAt)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/20 transition-all duration-300 hover:opacity-95 hover:shadow-cyan-500/30 active:scale-98 ${
                isGenerating ? "cursor-not-allowed opacity-80" : ""
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw
                    size={17}
                    className="animate-spin text-slate-950"
                  />
                  <span>Evaluating Conversation...</span>
                </>
              ) : (
                <>
                  <Sparkles size={17} className="text-slate-950" />
                  <span>{summary ? "Update Summary" : "Generate Summary"}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Content Body */}
        {isLoading ? (
          <div className="space-y-6">
            <div className="h-44 animate-pulse rounded-3xl border border-slate-800 bg-[#0b1628]/40" />
            <div className="h-64 animate-pulse rounded-3xl border border-slate-800 bg-[#0b1628]/40" />
          </div>
        ) : !summary ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-[#0b1628]/30 p-16 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-500/10 to-cyan-500/10 border border-teal-500/20 text-teal-400 mb-5 shadow-inner">
              <Sparkles size={36} />
            </div>
            <h2 className="text-xl font-bold text-white">
              No Conversation Grade Generated Yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Run an automated AI evaluation on your client conversations to see
              quality score, client goal coverage, strengths, and synthesis.
            </p>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="mt-6 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:shadow-cyan-500/30"
            >
              {isGenerating ? (
                <>
                  <RefreshCw
                    size={17}
                    className="animate-spin text-slate-950"
                  />
                  <span>Generating Analysis...</span>
                </>
              ) : (
                <>
                  <Sparkles size={17} />
                  <span>Generate Your Summary</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Main Dashboard */
          <div className="space-y-6">
            {/* 1. Grade & Score Header Card */}
            <GradeScoreCard summary={summary} />

            {/* 2. Executive Bullet Points Summary */}
            <ExecutiveSummaryCard summaryList={summary.summary} />

            {/* 3. Detailed Metrics Breakdown */}
            <MetricsOverview metrics={summary.metrics} />

            {/* 4. Deep Insights, Strengths, Issues & Outcomes */}
            <AnalysisInsights
              strengths={summary.strengths}
              improvements={summary.improvements}
              majorIssues={summary.majorIssues}
              appointment={summary.appointment}
              businessOutcome={summary.businessOutcome}
              accuracyDetails={summary.accuracyDetails}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default SummaryPage;
