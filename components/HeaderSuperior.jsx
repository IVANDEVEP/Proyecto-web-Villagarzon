import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";


const GOV_BLUE = "#396ddb";
const BRAND_TEXT = "#1b1f23";
const BRAND_TEXT_SOFT = "#4a4f55";

export default function HeaderSuperior() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;

    navigate(`/buscar?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="w-full">
      {/* Fila 1*/}
      <div className="w-full bg-[#396ddb] border-b border-white/20">
        <div className="max-w-[1600px] mx-auto h-10 md:h-11 px-4 md:px-8 flex items-center">
          {/* Izquierda */}
          <div className="flex items-center gap-2">
            <img src="/images/govco-logo.svg" alt="GOV.CO" className="h-5 md:h-6 w-auto" />
            <span className="hidden sm:inline text-white/95 font-semibold tracking-wide text-xs md:text-sm">
              GOV.CO
            </span>
          </div>

          {/* Centro */}
          <div className="flex-1 flex items-center justify-center">
            <span className="hidden sm:flex items-center gap-2 text-white font-medium text-xs">
              <svg width="18" height="18" fill="white" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.011 2 17.52 6.477 22 12 22s10-4.48 10-9.989C22 6.484 17.523 2 12 2zm0 18.464c-4.642 0-8.464-3.819-8.464-8.453 0-4.64 3.822-8.453 8.464-8.453s8.464 3.813 8.464 8.453c0 4.634-3.822 8.453-8.464 8.453zm0-13.69a1.333 1.333 0 110 2.667 1.333 1.333 0 010-2.667zm-3.333 3.333a1 1 0 000 2h6.667a1 1 0 000-2H8.667zm-2 4a1 1 0 000 2h10.667a1 1 0 000-2H6.667z"/>
              </svg>
              Accesibilidad
            </span>
          </div>

          {/* Derecha */}
          <div className="flex items-center gap-2 md:gap-3">
            <button
              className="bg-white text-[#396ddb] px-2.5 md:px-3 py-0.5 md:py-1 rounded font-semibold text-xs md:text-sm hover:bg-white/90 transition"
              type="button"
              aria-label="Cambiar idioma a inglés"
            >
              EN
            </button>
            <button
              onClick={() => navigate("/admin")}
              className="bg-white text-[#396ddb] px-3 md:px-4 py-1 rounded font-semibold text-xs md:text-sm hover:bg-white/90 transition"
              type="button"
            >
              Administrar sitio
            </button>
          </div>
        </div>
      </div>

      {/* Fila 2*/}
      <div className="w-full bg-white">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-4 md:py-5 flex items-center gap-4 md:gap-6">
          {/* Identidad izquierda */}
          <div className="flex items-center gap-4 md:gap-5 flex-shrink">
            <img src="/images/escudo-colombia.png" alt="Escudo de Colombia" className="h-12 md:h-14 w-auto" />
            <span className="hidden sm:inline-block h-10 w-px bg-gray-200" />
            <img src="/images/logo-villagarzon.png" alt="Alcaldía de Villagarzón" className="h-12 md:h-14 w-auto" />
          </div>

          {/* Título */}
          <h1 className="flex-1 text-[22px] sm:text-[28px] md:text-[34px] font-extrabold leading-snug text-[color:var(--brand-text,#1b1f23)] tracking-[-0.01em]">
            Alcaldía de Villagarzón&nbsp;–&nbsp;Putumayo
          </h1>

          {/* Buscador */}
          <form
            onSubmit={onSubmit}
            role="search"
            aria-label="Buscar en sede electrónica"
            className="hidden lg:flex items-center border-2 rounded-full bg-white ps-4 pe-1 py-1.5 min-w-[420px] max-w-[560px]"
            style={{ borderColor: GOV_BLUE }}
          >
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar en sede electrónica"
              className="bg-transparent outline-none text-[15px] placeholder-gray-400 flex-1"
            />
            <button
              type="submit"
              className="rounded-full p-2 ms-2 me-1"
              style={{ backgroundColor: GOV_BLUE }}
              aria-label="Buscar"
            >
              <FiSearch className="text-white text-xl" />
            </button>
          </form>

          {/* Buscador compacto */}
          <form
            onSubmit={onSubmit}
            role="search"
            className="flex lg:hidden items-center gap-2"
          >
            <div
              className="flex items-center border-2 rounded-full bg-white ps-3 pe-1 py-1 min-w-[200px] sm:min-w-[280px]"
              style={{ borderColor: GOV_BLUE }}
            >
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar…"
                className="bg-transparent outline-none text-sm placeholder-gray-400 flex-1"
                aria-label="Buscar"
              />
              <button
                type="submit"
                className="rounded-full p-1.5"
                style={{ backgroundColor: GOV_BLUE }}
                aria-label="Buscar"
              >
                <FiSearch className="text-white text-lg" />
              </button>
            </div>
          </form>
        </div>

        {/* Lar */}
        <div className="border-t border-gray-200" />
      </div>


      <style>{`
        :root { --brand-text: ${BRAND_TEXT}; --brand-text-soft: ${BRAND_TEXT_SOFT}; }
      `}</style>
    </div>
  );
}
