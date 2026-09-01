import { useEffect, useState, useMemo } from "react";
import {
  Calendar,
  Search,
  RefreshCw,
  ArrowUpDown,
  CalendarX2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import {
  getAppointments,
  updateAppointment,
  deleteAppointment,
} from "../../api/appointment.api";

import AppointmentStats from "../../components/appointments/AppointmentStats";
import AppointmentCard from "../../components/appointments/AppointmentCard";
import AppointmentDetailsModal from "../../components/appointments/AppointmentDetailsModal";

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [toastMessage, setToastMessage] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("upcoming"); // "upcoming", "newest", "oldest"

  // Modal State
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  const showToast = (message, type = "success") => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const loadAppointments = async (showRefreshSpinner = false) => {
    try {
      if (showRefreshSpinner) setIsRefreshing(true);
      else setIsLoading(true);
      setErrorMessage("");

      const response = await getAppointments();
      setAppointments(response.data || []);
    } catch (error) {
      console.error("Failed to load appointments:", error);
      setErrorMessage("Failed to load appointments. Please check connection.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  // Filter & Sort Appointments
  const filteredAppointments = useMemo(() => {
    return appointments
      .filter((item) => {
        // Status filter
        if (statusFilter !== "all" && item.status !== statusFilter) {
          return false;
        }

        // Search query
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        const client = (item.clientName || "").toLowerCase();
        const name = (item.name || "").toLowerCase();
        const email = (item.email || "").toLowerCase();
        const phone = (item.phoneNumber || "").toLowerCase();
        const notes = (item.notes || "").toLowerCase();

        return (
          client.includes(q) ||
          name.includes(q) ||
          email.includes(q) ||
          phone.includes(q) ||
          notes.includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === "upcoming") {
          return (Number(a.startTime) || 0) - (Number(b.startTime) || 0);
        }
        if (sortBy === "newest") {
          return new Date(b.createdAt || b.startTime) - new Date(a.createdAt || a.startTime);
        }
        if (sortBy === "oldest") {
          return new Date(a.createdAt || a.startTime) - new Date(b.createdAt || b.startTime);
        }
        return 0;
      });
  }, [appointments, searchQuery, statusFilter, sortBy]);

  // Handlers
  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await updateAppointment(appointmentId, { status: newStatus });
      setAppointments((prev) =>
        prev.map((appt) =>
          appt._id === appointmentId ? { ...appt, status: newStatus } : appt
        )
      );
      showToast(`Appointment marked as ${newStatus}!`);
    } catch (error) {
      console.error("Failed to update status:", error);
      showToast("Failed to update status.", "error");
    }
  };

  const handleDeleteAppointment = async (appointmentId) => {
    try {
      await deleteAppointment(appointmentId);
      setAppointments((prev) => prev.filter((appt) => appt._id !== appointmentId));
      showToast("Appointment deleted.");
    } catch (error) {
      console.error("Failed to delete appointment:", error);
      showToast("Failed to delete appointment.", "error");
    }
  };

  return (
    <div className="h-full overflow-y-auto px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
            <div
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur-md ${toastMessage.type === "error"
                ? "border-rose-500/40 bg-rose-950/80 text-rose-200"
                : "border-teal-500/40 bg-[#0c1c2e]/90 text-teal-200"
                }`}
            >
              {toastMessage.type === "error" ? (
                <AlertCircle size={18} className="text-rose-400" />
              ) : (
                <CheckCircle size={18} className="text-teal-400" />
              )}
              <span className="text-sm font-medium">{toastMessage.message}</span>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs tracking-wider uppercase">
              <Calendar size={14} />
              <span>Schedule Management</span>
            </div>
            <h1 >
              <span className="mt-1 text-2xl md:text-3xl font-bold tracking-tight text-white">
                Scheduled Appointments
              </span>
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              View and manage consultations booked with your AI Assistant.
            </p>
          </div>

          {/* Action Button: Refresh */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => loadAppointments(true)}
              disabled={isRefreshing}
              title="Refresh List"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-800 bg-[#0b1628] text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
            >
              <RefreshCw
                size={18}
                className={isRefreshing ? "animate-spin text-cyan-400" : ""}
              />
            </button>
          </div>
        </div>

        {/* Metric Stats Cards */}
        <AppointmentStats
          appointments={appointments}
          activeFilter={statusFilter}
          onSelectFilter={(filterId) => setStatusFilter(filterId)}
        />

        {/* Search, Filter Tabs & Sort Controls */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-[#0b1628]/60 p-4 md:flex-row md:items-center md:justify-between">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              placeholder="Search by client name, email, phone, or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-[#081222] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Controls: Filter Status + Sort */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status Filter Tabs */}
            <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-[#081222] p-1 text-xs">
              {[
                { id: "all", label: "All" },
                { id: "confirmed", label: "Confirmed" },
                { id: "completed", label: "Completed" },
                { id: "cancelled", label: "Cancelled" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition ${statusFilter === tab.id
                    ? "bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                    : "text-slate-400 hover:text-white"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#081222] px-3 py-1.5 text-xs text-slate-300">
              <ArrowUpDown size={14} className="text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-slate-300 outline-none cursor-pointer"
              >
                <option value="upcoming" className="bg-[#0b1628] text-white">
                  Sort: Slot Time
                </option>
                <option value="newest" className="bg-[#0b1628] text-white">
                  Sort: Newest Created
                </option>
                <option value="oldest" className="bg-[#0b1628] text-white">
                  Sort: Oldest Created
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Appointment List Section */}
        <div>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-36 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1628]/40"
                />
              ))}
            </div>
          ) : errorMessage ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-rose-500/20 bg-rose-500/5 p-12 text-center">
              <AlertCircle size={40} className="text-rose-400 mb-3" />
              <h3 className="text-lg font-semibold text-white">
                Something went wrong
              </h3>
              <p className="mt-1 text-sm text-slate-400">{errorMessage}</p>
              <button
                type="button"
                onClick={() => loadAppointments()}
                className="mt-4 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-[#0b1628]/30 p-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 mb-4">
                <CalendarX2 size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white">
                No scheduled appointments found
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-slate-400">
                {searchQuery || statusFilter !== "all"
                  ? "No appointments match your search or filter criteria."
                  : "You don't have any appointments booked yet. When clients schedule via AI chat, they'll appear here."}
              </p>

              {(searchQuery || statusFilter !== "all") && (
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setStatusFilter("all");
                    }}
                    className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1 text-xs text-slate-400">
                <span>
                  Showing {filteredAppointments.length} appointment
                  {filteredAppointments.length > 1 ? "s" : ""}
                </span>
                {statusFilter !== "all" && (
                  <span className="capitalize">Filtered by: {statusFilter}</span>
                )}
              </div>

              {filteredAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment._id}
                  appointment={appointment}
                  onViewDetails={(appt) => setSelectedAppointment(appt)}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteAppointment}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Details Modal (Read-only View) */}
      {selectedAppointment && (
        <AppointmentDetailsModal
          appointment={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
        />
      )}
    </div>
  );
}

export default AppointmentsPage;
