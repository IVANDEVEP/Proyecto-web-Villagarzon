import { Link, NavLink, Outlet, useLocation, useParams, Navigate } from "react-router-dom";
import { SECTIONS } from "../../config/sections.config";


function BreadcrumbBar({ title, catLabel }) {
  return (
    <div className="mb-6">
      <div className="bg-[#f5f5f5] border border-gray-200 rounded-none px-4 md:px-6 py-3">
        <nav className="flex items-center gap-2 text-sm md:text-[15px] font-semibold">
          {/* icono Home SIN círculo */}
          <Link to="/" aria-label="Inicio" className="text-[#5b3a16] hover:opacity-80">
            <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true">
              <path d="M12 3 3 11h2v10h6V15h2v6h6V11h2L12 3z" fill="currentColor" />
            </svg>
          </Link>

          <span className="text-gray-300">/</span>
          <span className="text-[#5b3a16]">{title}</span>

          {catLabel && (
            <>
              <span className="text-gray-300">/</span>
              <span className="text-[#5b3a16]">{catLabel}</span>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}

export default function SectionLayout() {
  const { sectionKey } = useParams();
  const cfg = SECTIONS[sectionKey];

  if (!cfg) return <div className="max-w-6xl mx-auto p-6">Sección no configurada.</div>;

  const { title, categories } = cfg;
  const location = useLocation();
  const seg = location.pathname.split("/").filter(Boolean);
  const idx = seg.indexOf(sectionKey);
  const catSlug = idx >= 0 ? seg[idx + 1] : null;
  const catLabel = categories.find(c => c.slug === catSlug)?.label;

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-6">

      <BreadcrumbBar title={title} catLabel={catLabel} />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
   
        <aside className="md:col-span-3">

          <div className="rounded-none border border-gray-200 bg-[#f2f3f5] overflow-hidden">
            <nav className="flex flex-col">
              {categories.map((c) => (
                <NavLink
                  key={c.slug}
                  to={c.slug}
                  className={({ isActive }) =>
                    [
                      
                      "group relative block w-full px-5 py-3 text-[15px]",

                      "transition-all duration-150 ease-out hover:translate-x-2",
  
                      "text-gray-700 hover:bg-gray-200",
           
                      isActive && "bg-gray-200 font-semibold text-gray-900",
                    ]
                      .filter(Boolean)
                      .join(" ")
                  }
                >
                  <span className="inline-flex items-center">
                 
                    <span className="mr-2 text-gray-400 transition-opacity duration-150 opacity-70 group-hover:opacity-100">–</span>
                    {c.label}
                  </span>
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>

      
        <section className="md:col-span-9">
         
          {!catSlug && <Navigate to={categories[0]?.slug || ""} replace />}
          <Outlet />
        </section>
      </div>
    </div>
  );
}
