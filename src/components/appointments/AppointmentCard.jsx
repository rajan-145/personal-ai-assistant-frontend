import { useState } from "react";
import {
  Calendar,
  Clock,
  Mail,
  Phone,
  CheckCircle2,
  XCircle,
  MoreVertical,
  FileText,
  Copy,
  Check,
  Trash2,
  ExternalLink,
} from "lucide-react";

function formatAppointmentDate(startTime) {
  if (!startTime) return { dateStr: "N/A", timeStr: "N/A", relativeStr: "" };

  const date = new Date(startTime);
  const dateStr = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const timeStr = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  // Calculate relative day
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const apptDateOnly = new Date(date);
  apptDateOnly.setHours(0, 0, 0, 0);

  const diffDays = Math.round((apptDateOnly - today) / (1000 * 60 * 60 * 24));

  let relativeStr = "";
  if (diffDays === 0) relativeStr = "Today";
  else if (diffDays === 1) relativeStr = "Tomorrow";
  else if (diffDays > 1 && diffDays <= 7) relativeStr = `In ${diffDays} days`;
  else if (diffDays < 0) relativeStr = "Past";

  return { dateStr, timeStr, relativeStr };
}

function formatEndTime(endTime) {
  if (!endTime) return "";
  const date = new Date(endTime);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function AppointmentCard({
  appointment,
  onViewDetails,
  onStatusChange,
  onDelete,
}) {
  const [copiedField, setCopiedField] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const {
    _id,
    name,
    clientName,
    email,
    phoneNumber,
    startTime,
    endTime,
    status = "confirmed",
    notes,
  } = appointment;

  const { dateStr, timeStr, relativeStr } = formatAppointmentDate(startTime);
  const endFormatted = formatEndTime(endTime);

  const handleCopy = (text, fieldName, e) => {
    e.stopPropagation();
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
          label: "Confirmed",
        };
      case "completed":
        return {
          bg: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
          dot: "bg-cyan-400",
          label: "Completed",
        };
      case "cancelled":
        return {
          bg: "bg-rose-500/10 text-rose-300 border-rose-500/30",
          dot: "bg-rose-400",
          label: "Cancelled",
        };
      default:
        return {
          bg: "bg-slate-700/50 text-slate-300 border-slate-600",
          dot: "bg-slate-400",
          label: status,
        };
    }
  };

  const statusInfo = getStatusBadge();

  // Get initials for avatar
  const initials = clientName
    ? clientName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "CL";

  return (
    <div
      onClick={() => onViewDetails(appointment)}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1628]/80 p-5 transition-all duration-300 hover:border-slate-700 hover:bg-[#0e1c33] hover:shadow-xl hover:shadow-cyan-950/20 md:p-6 cursor-pointer"
    >
      {/* Top row: Avatar, Client Info, Date, Status */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* Left Side: Avatar + Client Name & Service */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/30 text-teal-300 font-bold text-base shadow-inner">
            {initials}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">
                {clientName || "Unknown Client"}
              </h3>
              {relativeStr && (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium border ${
                    relativeStr === "Today"
                      ? "bg-amber-500/10 text-amber-300 border-amber-500/30 animate-pulse"
                      : relativeStr === "Tomorrow"
                      ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/30"
                      : relativeStr === "Past"
                      ? "bg-slate-800 text-slate-400 border-slate-700"
                      : "bg-teal-500/10 text-teal-300 border-teal-500/30"
                  }`}
                >
                  {relativeStr}
                </span>
              )}
            </div>

            <p className="mt-0.5 text-sm font-medium text-slate-400">
              {name || "AI Consultation"}
            </p>
          </div>
        </div>

        {/* Right Side: Status Badge + Menu */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${statusInfo.bg}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusInfo.dot}`} />
            {statusInfo.label}
          </span>

          {/* Quick Actions Dropdown */}
          <div className="relative">
            <button
              type="button"
              title="More Actions"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu((prev) => !prev);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition"
            >
              <MoreVertical size={18} />
            </button>

            {showMenu && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-slate-700 bg-[#101b2d] py-1.5 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
              >
                <button
                  onClick={() => {
                    setShowMenu(false);
                    onViewDetails(appointment);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <ExternalLink size={14} className="text-cyan-400" />
                  View Full Details
                </button>

                {status !== "completed" && (
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onStatusChange(_id, "completed");
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-teal-300 hover:bg-teal-500/10"
                  >
                    <CheckCircle2 size={14} className="text-teal-400" />
                    Mark Completed
                  </button>
                )}

                {status !== "cancelled" && (
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onStatusChange(_id, "cancelled");
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                  >
                    <XCircle size={14} className="text-rose-400" />
                    Cancel Appointment
                  </button>
                )}

                {status !== "confirmed" && (
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      onStatusChange(_id, "confirmed");
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/10"
                  >
                    <CheckCircle2 size={14} className="text-emerald-400" />
                    Reopen / Confirm
                  </button>
                )}

                <div className="my-1 border-t border-slate-800" />

                <button
                  onClick={() => {
                    setShowMenu(false);
                    onDelete(_id);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Middle row: Schedule info and contact info pills */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-300">
        {/* Date & Time */}
        <div className="flex items-center gap-2 rounded-xl bg-[#081222]/90 border border-slate-800 px-3 py-2">
          <Calendar size={15} className="text-teal-400 shrink-0" />
          <span className="truncate font-medium">{dateStr}</span>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#081222]/90 border border-slate-800 px-3 py-2">
          <Clock size={15} className="text-cyan-400 shrink-0" />
          <span className="truncate font-medium">
            {timeStr} {endFormatted ? `– ${endFormatted}` : ""}
          </span>
        </div>

        {/* Email with copy */}
        {email ? (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#081222]/90 border border-slate-800 px-3 py-2">
            <div className="flex items-center gap-2 truncate">
              <Mail size={15} className="text-indigo-400 shrink-0" />
              <a
                href={`mailto:${email}`}
                onClick={(e) => e.stopPropagation()}
                className="truncate hover:text-indigo-300 transition"
              >
                {email}
              </a>
            </div>
            <button
              type="button"
              title="Copy Email"
              onClick={(e) => handleCopy(email, "email", e)}
              className="text-slate-400 hover:text-white"
            >
              {copiedField === "email" ? (
                <Check size={14} className="text-teal-400" />
              ) : (
                <Copy size={14} />
              )}
            </button>
          </div>
        ) : null}

        {/* Phone with copy */}
        {phoneNumber ? (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[#081222]/90 border border-slate-800 px-3 py-2">
            <div className="flex items-center gap-2 truncate">
              <Phone size={15} className="text-emerald-400 shrink-0" />
              <a
                href={`tel:${phoneNumber}`}
                onClick={(e) => e.stopPropagation()}
                className="truncate hover:text-emerald-300 transition"
              >
                {phoneNumber}
              </a>
            </div>
            <button
              type="button"
              title="Copy Phone"
              onClick={(e) => handleCopy(phoneNumber, "phone", e)}
              className="text-slate-400 hover:text-white"
            >
              {copiedField === "phone" ? (
                <Check size={14} className="text-teal-400" />
              ) : (
                <Copy size={14} />
              )}
            </button>
          </div>
        ) : null}
      </div>

      {/* Notes snippet if present */}
      {notes && (
        <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-slate-900/60 border border-slate-800/80 px-3.5 py-2.5 text-xs text-slate-400">
          <FileText size={14} className="text-slate-500 shrink-0 mt-0.5" />
          <p className="line-clamp-2 italic">{notes}</p>
        </div>
      )}

      {/* Bottom Action Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-800/60 pt-3">
        {status === "confirmed" && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(_id, "completed");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal-500/30 bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-300 hover:bg-teal-500/20 transition"
            >
              <CheckCircle2 size={13} />
              Mark Complete
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onStatusChange(_id, "cancelled");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition"
            >
              <XCircle size={13} />
              Cancel
            </button>
          </>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onViewDetails(appointment);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 hover:text-white transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default AppointmentCard;
