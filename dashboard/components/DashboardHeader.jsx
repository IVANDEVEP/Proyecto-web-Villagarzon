import { Bell, Settings, UserRound } from "lucide-react";

export default function DashboardHeader() {
  return (
    <div className="bg-white border-b">
      <div className="max-w-7xl mx-auto h-12 sm:h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        <div className="flex items-center gap-2">

          <img src="/logo-dashboard.svg" alt="Logo" className="h-6 w-auto hidden sm:block" />
          <span className="font-semibold tracking-wide text-slate-700 uppercase">
            Dashboard
          </span>
        </div>


        <div className="flex items-center gap-1.5 sm:gap-2">
          <button className="p-2 rounded-full hover:bg-slate-100" aria-label="Notificaciones">
            <Bell size={18} className="text-slate-600" />
          </button>
          <button className="p-2 rounded-full hover:bg-slate-100" aria-label="Configuración">
            <Settings size={18} className="text-slate-600" />
          </button>
          <button className="flex items-center gap-2 p-1.5 pr-2 rounded-full hover:bg-slate-100" aria-label="Perfil">
            <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-indigo-600 text-white text-xs font-bold">
              B
            </span>
            <UserRound size={18} className="text-slate-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
