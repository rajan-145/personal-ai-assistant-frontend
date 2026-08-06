import { Outlet } from "react-router-dom";
import Sidebar from "../components/chat/Sidebar/Sidebar";

function MainLayout() {
  return (
    <div className="flex h-screen bg-[#071018]">
      <Sidebar />

      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
