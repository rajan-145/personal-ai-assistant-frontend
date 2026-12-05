import {
  X,
  Calendar,
  Clock,
  Mail,
  Phone,
  User,
  CheckCircle2,
  XCircle,
  FileText,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";

function AppointmentDetailsModal({ appointment, onClose }) {
  const [copiedField, setCopiedField] = useState(null);

  if (!appointment) return null;

  const {
    name,
    clientName,
    email,
    phoneNumber,
    startTime,
    endTime,
    status = "confirmed",
    notes,
  } = appointment;

  const date = startTime ? new Date(startTime) : new Date();
  const dateFormatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const startTimeFormatted = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const endTimeFormatted = endTime
    ? new Date(endTime).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "";

  const handleCopy = (text, fieldName) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getStatusBadge = () => {
    switch (status) {
      case "confirmed":
        return {
          bg: "bg-teal-500/10 text-teal-300 border-teal-500/30",
          dot: "bg-teal-400 animate-pulse",
          icon: CheckCircle2,
          label: "Confirmed",
        };
      case "completed":
        return {
          bg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
          dot: "bg-cyan-400",
          icon: CheckCircle2,
          label: "Completed",
        };
      case "cancelled":
        return {
          bg: "bg-rose-500/10 text-rose-300 border-rose-500/30",
          dot: "bg-rose-400",
          icon: XCircle,
          label: "Cancelled",
        };
      default:
        return {
          bg: "bg-slate-700/50 text-slate-300 border-slate-600",
          dot: "bg-slate-400",
          icon: CheckCircle2,
          label: status,
        };
    }
  };

  const statusBadge = getStatusBadge();
  const StatusIcon = statusBadge.icon;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-3xl border border-slate-700 bg-[#0c1626] p-6 shadow-2xl md:p-8 animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Appointment Details
            </span>
            <h2 className="text-xl font-bold text-white mt-1">
              {name || "AI Consultation"}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body (Read-only) */}
        <div className="mt-6 space-y-5">
          {/* Time & Date Display Banner */}
          <div className="rounded-2xl border border-teal-500/20 bg-teal-500/5 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Scheduled Date</p>
                <p className="text-sm font-semibold text-white">{dateFormatted}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Time Slot (1 hour)</p>
                <p className="text-sm font-semibold text-white">
                  {startTimeFormatted} {endTimeFormatted ? `– ${endTimeFormatted}` : ""}
                </p>
              </div>
            </div>
          </div>

          {/* Status Display */}
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">
              Status
            </label>
            <div className="inline-flex">
              <span
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold uppercase tracking-wider ${statusBadge.bg}`}
              >
                <StatusIcon size={16} />
                <span>{statusBadge.label}</span>
              </span>
            </div>
          </div>

          {/* Client Details Info Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Client Name */}
            <div className="rounded-2xl border border-slate-800 bg-[#081222] p-3.5">
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <User size={13} className="text-cyan-400" /> Client Name
              </span>
              <p className="mt-1 text-sm font-semibold text-white truncate">
                {clientName || "N/A"}
              </p>
            </div>

            {/* Phone Number */}
            <div className="rounded-2xl border border-slate-800 bg-[#081222] p-3.5 flex items-center justify-between gap-2">
              <div className="truncate">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Phone size={13} className="text-emerald-400" /> Phone Number
                </span>
                <p className="mt-1 text-sm font-semibold text-white truncate">
                  {phoneNumber || "Not provided"}
                </p>
              </div>
              {phoneNumber && (
                <button
                  type="button"
                  title="Copy Phone"
                  onClick={() => handleCopy(phoneNumber, "phone")}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
                >
                  {copiedField === "phone" ? (
                    <Check size={14} className="text-teal-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              )}
            </div>

            {/* Email Address */}
            <div className="sm:col-span-2 rounded-2xl border border-slate-800 bg-[#081222] p-3.5 flex items-center justify-between gap-2">
              <div className="truncate">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Mail size={13} className="text-indigo-400" /> Email Address
                </span>
                <p className="mt-1 text-sm font-semibold text-white truncate">
                  {email || "Not provided"}
                </p>
              </div>
              {email && (
                <button
                  type="button"
                  title="Copy Email"
                  onClick={() => handleCopy(email, "email")}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition"
                >
                  {copiedField === "email" ? (
                    <Check size={14} className="text-teal-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Notes & Remarks */}
          <div>
            <label className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">
              <FileText size={13} className="text-amber-400" /> Notes & Remarks
            </label>
            <div className="rounded-2xl border border-slate-800 bg-[#081222] p-4 text-sm text-slate-300 leading-relaxed min-h-[70px]">
              {notes ? (
                <p className="whitespace-pre-wrap">{notes}</p>
              ) : (
                <p className="italic text-slate-500">No notes or special remarks added for this appointment.</p>
              )}
            </div>
          </div>

          {/* Footer Actions (Only Close button) */}
          <div className="flex items-center justify-end border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-slate-800 px-6 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition shadow-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentDetailsModal;
