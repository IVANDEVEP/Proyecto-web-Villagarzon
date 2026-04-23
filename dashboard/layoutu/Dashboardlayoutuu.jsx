import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import DashboardHeader from "../components/DashboardHeader";
import TopNav from "../components/TopNav";

export default function Dashboardlayoutuu() {
  useEffect(() => {
    document.body.classList.add("dashboard-body");
    return () => document.body.classList.remove("dashboard-body");
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F8FB]">
      <header className="sticky top-0 z-50 shadow-sm">
        <DashboardHeader />
        <TopNav />
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
}
