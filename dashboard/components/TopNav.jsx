import { NavLink } from "react-router-dom";

const TABS = [
  { to: "/dashboard", label: "DASHBOARD", end: true },
  { to: "/dashboard/pqrds-identificacion", label: "PQRDS IDENTIFICACIÓN" },
  { to: "/dashboard/pqrds-anonima", label: "PQRDS ANÓNIMA" },
  { to: "/dashboard/tramites", label: "TRÁMITES" },
  { to: "/dashboard/secretarias", label: "SECRETARÍAS" },
  { to: "/dashboard/funcionarios", label: "FUNCIONARIOS" },
  { to: "/dashboard/recaudo", label: "RECAUDO" },
  { to: "/dashboard/soporte", label: "SOPORTE" },
  { to: "/dashboard/archivos-planos", label: "ARCHIVOS PLANOS" },
];

export default function TopNav() {
  return (
    <div className="bg-white border-b shadow-[inset_0_-1px_0_0_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className="flex items-center gap-6 overflow-x-auto no-scrollbar h-12 sm:h-[52px]"
          role="tablist"
          aria-label="Secciones del dashboard"
        >
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.end}
              className={({ isActive }) =>
                [
                  "relative -mb-[1px] pb-3 whitespace-nowrap",
                  "text-xs sm:text-sm font-bold tracking-wide uppercase transition-colors",
                  isActive
                    ? "text-indigo-600"
                    : "text-slate-700 hover:text-slate-900",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {t.label}
                  <span
                    aria-hidden="true"
                    className={[
                      "absolute left-0 -bottom-[1px] h-[3px] w-full rounded-full transition-all",
                      isActive ? "bg-indigo-600" : "bg-transparent",
                    ].join(" ")}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="h-[10px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
    </div>
  );
}
