import { Bot, MessageSquare, Calendar, User, LogOut, Sparkles } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import { removeToken } from "../../../services/auth.service";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate("/login", { replace: true });
  };

  const menuClass = ({ isActive }) =>
    `group flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-br from-teal-500 to-cyan-400 text-slate-900 shadow-lg shadow-teal-500/30"
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside className="flex h-screen w-24 flex-col items-center border-r border-slate-800 bg-[#0b1628] py-6">
      {/* Logo */}
      <div className="mb-12">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-400 shadow-lg shadow-teal-500/20">
          <Bot size={30} className="text-slate-900" />
        </div>
      </div>

      {/* Menu */}
      <div className="flex flex-1 flex-col items-center gap-5">
        <NavLink to="/chat" className={menuClass} title="Chat">
          <MessageSquare size={24} />
        </NavLink>

        <NavLink to="/summary" className={menuClass} title="Conversation Summary & Grade">
          <Sparkles size={24} />
        </NavLink>

        <NavLink to="/appointments" className={menuClass} title="Appointments">
          <Calendar size={24} />
        </NavLink>

        <NavLink to="/profile" className={menuClass} title="Profile">
          <User size={24} />
        </NavLink>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        title="Logout"
        className="flex h-16 w-16 items-center justify-center rounded-2xl text-red-400 transition-all duration-300 hover:bg-red-500/10 hover:text-red-300"
      >
        <LogOut size={24} />
      </button>
    </aside>
  );
}

export default Sidebar;
