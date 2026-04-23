
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiMenu, FiX, FiSettings } from 'react-icons/fi'

const menuLinks = [
  { name: "Inicio", to: "/" },
  { name: "Transparencia", to: "/transparencia" },
  { name: "Atención y Servicios a la ciudadanía", to: "/atencion-ciudadania" },
  {
    name: "Participa",
    submenu: [
      { name: "Normatividad", to: "/normatividad" },
      { name: "Diagnóstico e Identificación de problemas", to: "/participa/diagnostico" },
      { name: "Planeación y presupuesto participativo", to: "/participa/planeacion" },
      { name: "Consulta ciudadana", to: "/participa/consulta" },
      { name: "Colaboración e innovación", to: "/participa/colaboracion" },
      { name: "Rendición de cuentas", to: "/participa/rendicion" },
      { name: "Control ciudadano", to: "/participa/control" },
    ]
  },
  {
    name: "Servicios",
    submenu: [
      { name: "Notificaciones a terceros", to: "/notificaciones" },
      { name: "Trámites en Línea", to: "/tramites" },
      { name: "Trámites Alcaldía", to: "/tramites-alcaldia" },
      { name: "Pagos en Línea", to: "/pagos" },
      { name: "Boletines de prensa", to: "/boletines" },
    ]
  },
  { name: "Secretarías", to: "/secretarias" },
  { name: "Páginas Asociadas", to: "/asociadas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [submenuIdx, setSubmenuIdx] = useState(null);
  const [submenuHover, setSubmenuHover] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseEnter = (idx) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setSubmenuIdx(idx);
    setSubmenuHover(true);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setSubmenuHover(false), 120);
  };
  const handleMenuLeave = () => {
    closeTimer.current = setTimeout(() => setSubmenuHover(false), 120);
  };

  return (
    <header className={`w-full sticky top-0 z-50 bg-white border-b border-gray-200 ${scrolled ? 'shadow-[0_1px_0_rgba(0,0,0,0.06)]' : ''}`}>

      <style>{`
        @keyframes menuDrop {
          0% { opacity: 0; transform: translateY(6px) scale(.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .menu-panel {
          animation: menuDrop .16s ease-out forwards;
          will-change: transform, opacity;
        }
      `}</style>

      <div className="max-w-[1600px] mx-auto h-[84px] px-4 md:px-8 flex items-center">


        <button
          className="ml-auto md:hidden p-2 text-gray-700"
          onClick={() => setOpen(true)}
          aria-label="Abrir menú"
        >
          <FiMenu size={24} />
        </button>


        <nav className="hidden md:flex flex-1 items-center justify-center">
          <ul className="flex items-stretch gap-6 lg:gap-10">
            {menuLinks.map((item, idx) =>
              item.submenu ? (
                <li
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => handleMouseEnter(idx)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onFocus={() => handleMouseEnter(idx)}
                    onBlur={handleMouseLeave}
                    className={`h-[84px] px-2 lg:px-3 flex items-center gap-1 uppercase tracking-[.10em] text-[13px] font-semibold
                      ${submenuIdx === idx && submenuHover
                        ? 'text-[#02487a] border-b-2 border-[#02487a]'
                        : 'text-[#303030] border-b-2 border-transparent hover:text-[#02487a] hover:border-[#02487a]'}
                      transition-colors`}
                    aria-haspopup="menu"
                    aria-expanded={submenuIdx === idx && submenuHover}
                  >
                    {item.name}
                    <svg
                      className={`w-4 h-4 ml-1 transition-transform duration-300
                        ${submenuIdx === idx && submenuHover ? 'rotate-180' : 'rotate-0'}`}
                      viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {(submenuIdx === idx && submenuHover) && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-full z-40 pt-3"
                      onMouseEnter={() => setSubmenuHover(true)}
                      onMouseLeave={handleMenuLeave}
                    >

                      <div className="mx-auto w-4 h-4 -mb-2 rotate-45 bg-white border-l border-t border-gray-100 shadow-[0_-2px_6px_rgba(0,0,0,0.04)]" />


                      <ul
                        className="menu-panel min-w-[320px] max-w-[560px] max-h-[70vh] overflow-auto
                                   bg-white border border-gray-100 shadow-[0_8px_28px_rgba(0,0,0,0.12)]
                                   rounded-xl ring-1 ring-black/5"
                      >
                        {item.submenu.map((sub) => (
                          <li key={sub.name} className="border-b last:border-0 border-gray-50/80">
                            <Link
                              to={sub.to}
                              className="block px-5 py-3 text-[15px] leading-6 text-[#1f2328]
                                         hover:bg-[#f6f8fa] focus:bg-[#eef2f7]
                                         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02487a]/40
                                         whitespace-normal"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.name} className="relative">
                  <Link
                    to={item.to}
                    className={`h-[84px] px-2 lg:px-3 flex items-center uppercase tracking-[.10em] text-[13px] font-semibold border-b-2 transition-colors
                      ${location.pathname === item.to
                        ? 'text-[#02487a] border-[#02487a]'
                        : 'text-[#303030] border-transparent hover:text-[#02487a] hover:border-[#02487a]'}
                    `}
                  >
                    {item.name}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>


        <button
          className="hidden md:inline-flex ml-auto p-2 text-gray-700 hover:text-[#02487a]"
          aria-label="Opciones"
          onClick={() => {/* abre modal de preferencias/idioma si lo necesitas */}}
        >
          <FiSettings size={20} />
        </button>
      </div>


      <div
        className={`fixed inset-0 z-[60] md:hidden transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[82%] max-w-[360px] bg-white border-l border-gray-200
            transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="h-[72px] px-4 flex items-center justify-between border-b border-gray-200">
            <div className="flex items-center gap-3">
              <img src="/images/logo-villagarzon.png" alt="Escudo" className="h-8 w-auto" />
              <span className="text-sm font-semibold tracking-wide">Menú</span>
            </div>
            <button className="p-2" onClick={() => setOpen(false)} aria-label="Cerrar menú">
              <FiX size={22} />
            </button>
          </div>

          <nav className="p-2">
            <ul className="flex flex-col">
              {menuLinks.map((item) =>
                item.submenu ? (
                  <li key={item.name} className="border-b border-gray-100">
                    <details className="group">
                      <summary className="list-none flex items-center justify-between py-3 px-3 font-semibold text-[13px] tracking-[.08em] uppercase cursor-pointer">
                        <span>{item.name}</span>
                        <svg className="w-4 h-4 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <ul className="pb-2">
                        {item.submenu.map(sub => (
                          <li key={sub.name}>
                            <Link
                              to={sub.to}
                              onClick={() => setOpen(false)}
                              className="block py-2 pl-6 pr-3 text-sm text-gray-800 hover:bg-gray-50"
                            >
                              {sub.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={item.name} className="border-b border-gray-100">
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={`block py-3 px-3 font-semibold text-[13px] tracking-[.08em] uppercase
                        ${location.pathname === item.to ? 'text-[#02487a]' : 'text-gray-900'}`}
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </aside>
      </div>
    </header>
  );
}
