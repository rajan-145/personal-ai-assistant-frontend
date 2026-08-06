import { Bot, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { removeToken } from "../../services/auth.service";

function DashboardPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#071018] text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0b1628]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-teal-500/10 p-3">
              <Bot className="text-teal-400" size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">AI Client Agent</h1>

              <p className="text-sm text-slate-400">Production Dashboard</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-red-400 transition hover:bg-red-500/20"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-7xl px-8 py-12">
        <div className="rounded-3xl border border-slate-800 bg-[#101b2d] p-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-full bg-teal-500/10 p-4">
              <User size={30} className="text-teal-400" />
            </div>

            <div>
              <h2 className="text-3xl font-bold">Welcome 👋</h2>

              <p className="text-slate-400">You have successfully logged in.</p>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-500/20 bg-teal-500/10 p-6">
            <h3 className="text-xl font-semibold text-teal-400">
              Authentication Successful
            </h3>

            <p className="mt-3 text-slate-300">
              Your JWT authentication is working correctly. Next, we'll build
              the AI Client Agent dashboard, conversations, contacts, and chat
              modules.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1628] p-6">
              <h4 className="text-lg font-semibold">Contacts</h4>

              <p className="mt-2 text-slate-400">Coming Soon</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b1628] p-6">
              <h4 className="text-lg font-semibold">AI Conversations</h4>

              <p className="mt-2 text-slate-400">Coming Soon</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b1628] p-6">
              <h4 className="text-lg font-semibold">Settings</h4>

              <p className="mt-2 text-slate-400">Coming Soon</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
