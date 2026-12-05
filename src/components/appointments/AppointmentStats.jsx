import { Calendar, CalendarCheck2, CheckCircle2, XCircle } from "lucide-react";

function AppointmentStats({ appointments = [], activeFilter, onSelectFilter }) {
  const total = appointments.length;
  const confirmed = appointments.filter((a) => a.status === "confirmed").length;
  const completed = appointments.filter((a) => a.status === "completed").length;
  const cancelled = appointments.filter((a) => a.status === "cancelled").length;

  const stats = [
    {
      id: "all",
      label: "Total Appointments",
      count: total,
      icon: Calendar,
      accent: "from-slate-700/50 to-slate-800/40 border-slate-700/60 text-slate-300",
      iconColor: "text-slate-300",
      badgeColor: "bg-slate-800 text-slate-300 border-slate-700",
    },
    {
      id: "confirmed",
      label: "Confirmed / Upcoming",
      count: confirmed,
      icon: CalendarCheck2,
      accent: "from-teal-500/10 to-emerald-500/5 border-teal-500/30 text-teal-400",
      iconColor: "text-teal-400",
      badgeColor: "bg-teal-500/10 text-teal-300 border-teal-500/30",
    },
    {
      id: "completed",
      label: "Completed",
      count: completed,
      icon: CheckCircle2,
      accent: "from-cyan-500/10 to-blue-500/5 border-cyan-500/30 text-cyan-400",
      iconColor: "text-cyan-400",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    },
    {
      id: "cancelled",
      label: "Cancelled",
      count: cancelled,
      icon: XCircle,
      accent: "from-rose-500/10 to-red-500/5 border-rose-500/30 text-rose-400",
      iconColor: "text-rose-400",
      badgeColor: "bg-rose-500/10 text-rose-300 border-rose-500/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const isSelected = activeFilter === stat.id;

        return (
          <button
            key={stat.id}
            type="button"
            onClick={() => onSelectFilter(stat.id)}
            className={`group relative flex items-center justify-between rounded-2xl border bg-gradient-to-br p-5 text-left transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${stat.accent} ${
              isSelected ? "ring-2 ring-cyan-400 shadow-cyan-500/10" : ""
            }`}
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400 group-hover:text-slate-300">
                {stat.label}
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white tracking-tight">
                {stat.count}
              </h3>
            </div>

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border ${stat.badgeColor} transition-transform duration-300 group-hover:scale-110`}
            >
              <Icon size={24} className={stat.iconColor} />
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default AppointmentStats;
