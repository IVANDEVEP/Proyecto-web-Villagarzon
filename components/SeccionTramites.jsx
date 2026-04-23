
import React, { useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardList,   // Trámites en línea
  Home,            // Impuesto predial
  CreditCard,      // Pagos en línea
  FileText,        // Contratación
  ScrollText,      // Normatividad
  Megaphone        // Tablón de Anuncios
} from "lucide-react";

const GOLD = "#153D6A";


const ITEMS = [
  { icon: ClipboardList, label: ["Trámites en línea"],        to: "/tramites" },
  { icon: Home,          label: ["Impuesto predial"],         to: "/" },
  { icon: CreditCard,    label: ["Pagos en línea"],           to: "/" },
  { icon: FileText,      label: ["Contratación"],             to: "/contratacion" },
  { icon: ScrollText,    label: ["Normatividad"],             to: "/normatividad" },
  { icon: Megaphone,     label: ["Tablón de", "Anuncios"],    to: "/agenda" },
];

const SeccionTramites = () => {
  const gridRef = useRef(null);
  const delays = useMemo(() => ITEMS.map((_, i) => `${i * 90}ms`), []);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);


  const isExternalUrl = (url) => /^(?:[a-z]+:)?\/\//i.test(url);

  return (
    <section className="bg-white">

      <style>{`
        @keyframes slideUpTile {
          0%   { opacity: 0; transform: translateY(50px) scale(0.98); filter: blur(2px); }
          100% { opacity: 1; transform: translateY(0) scale(1);       filter: blur(0); }
        }
        .reveal-tile {
          opacity: 0;
          transform: translateY(50px) scale(0.98);
          will-change: transform, opacity, filter;
        }
        .reveal-grid.is-visible .reveal-tile {
          animation: slideUpTile 620ms cubic-bezier(.22,.8,.36,1) forwards;
          animation-delay: var(--reveal-delay, 0ms);
        }
      `}</style>

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 pt-12">
        <h2 className="text-[48px] md:text-[56px] font-semibold text-[#1d1d1d]">
          Trámites y servicios
        </h2>

        <div className="mt-4 border-t border-[#e6e6e6]" />


        <div className="relative z-30 mt-8 -mb-[130px]">
          <div className="border border-[#e6e6e6] bg-white rounded-none shadow-[0_14px_32px_rgba(0,0,0,0.18)]">
            <div
              ref={gridRef}
              className="reveal-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-[#e6e6e6]"
            >
              {ITEMS.map(({ icon: Icon, label, to }, i) => {
                const cls =
                  "reveal-tile h-[200px] flex flex-col items-center justify-center text-center px-6 hover:bg-[#f7f7f7] focus:bg-[#f0f0f0] transition-colors";
                const style = { ["--reveal-delay"]: delays[i] };

                const Inner = (
                  <>
                    <Icon className="w-16 h-16" style={{ color: GOLD }} />
                    <div className="mt-4 text-[#222] leading-tight">
                      {Array.isArray(label) ? (
                        <>
                          <div className="font-medium">{label[0]}</div>
                          {label[1] && <div className="font-medium">{label[1]}</div>}
                        </>
                      ) : (
                        <div className="font-medium">{label}</div>
                      )}
                    </div>
                  </>
                );


                if (to && isExternalUrl(to)) {
                  return (
                    <a
                      key={i}
                      href={to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                      style={style}
                    >
                      {Inner}
                    </a>
                  );
                }

                return (
                  <Link key={i} to={to || "#"} className={cls} style={style}>
                    {Inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeccionTramites;
