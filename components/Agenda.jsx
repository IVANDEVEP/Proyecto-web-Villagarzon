
import React, { useEffect, useRef } from "react";


const AGENDA = [
  {
    mes: "AGOSTO",
    resumen: "5 EVENTOS",
    items: [
      { tipo: "rangoCruzaMes", ini: { d: "1", m: "JUL", y: "2025" }, fin: { d: "31", m: "AGO", y: "2025" }, titulo: "Apertura Escuela de Verano", href: "#" },
      { tipo: "rangoMismoMes", ini: { d: "23", m: "AGO", y: "2025" }, fin: { d: "25", m: "AGO", y: "2025" }, titulo: "Romería San Benito Abad", href: "#" },
      { tipo: "unDia", ini: { d: "20", m: "AGO", y: "2025" }, titulo: "II Romería Infantil en honor a San Benito Abad", href: "#" },
      { tipo: "rangoMismoMes", ini: { d: "14", m: "AGO", y: "2025" }, fin: { d: "29", m: "AGO", y: "2025" }, titulo: "Inscripción en el programa Voluntariado Juvenil", href: "#" },
      { tipo: "unDia", ini: { d: "27", m: "AGO", y: "2025" }, titulo: "Campaña Donación de Sangre", href: "#" },
    ],
  },
];


const COL_MONTH = 300; // px — columna del mes
const COL_DATE  = 330; // px — bloque gris fecha
const ROW_MIN_H = 112; // px — altura mínima de fila

const DateBlock = ({ tipo, ini, fin }) => {
  const base = "bg-[#b9b9b9] text-white h-full w-full px-7 py-6 flex items-center";
  const num  = "text-[40px] leading-none font-extrabold";
  const mmYY = "uppercase text-[11px] leading-tight font-semibold";

  if (tipo === "unDia") {
    return (
      <div className={`${base} justify-start gap-3`}>
        <div className={num}>{ini.d}</div>
        <div className={mmYY}>{ini.m}<br />{ini.y}</div>
      </div>
    );
  }

  if (tipo === "rangoMismoMes") {
    return (
      <div className={`${base} justify-between`}>
        <div className={num}>{ini.d} - {fin.d}</div>
        <div className={`${mmYY} text-right`}>{ini.m}<br />{ini.y}</div>
      </div>
    );
  }

  return (
    <div className={`${base} justify-between`}>
      <div className="flex items-center gap-3">
        <div className={num}>{ini.d}</div>
        <div className={mmYY}>{ini.m}<br />{ini.y}</div>
      </div>
      <div className="text-[40px] font-extrabold mx-3">–</div>
      <div className="flex items-center gap-3">
        <div className={num}>{fin.d}</div>
        <div className={`${mmYY} text-right`}>{fin.m}<br />{fin.y}</div>
      </div>
    </div>
  );
};

const AgendaRow = ({ item }) => (
  <div
    className="grid items-stretch border-b-2 border-white"
    style={{ gridTemplateColumns: `${COL_DATE}px 1fr`, minHeight: `${ROW_MIN_H}px` }}
  >
    <div className="h-full">
      <DateBlock tipo={item.tipo} ini={item.ini} fin={item.fin} />
    </div>

    <a
      href={item.href}
      className="h-full flex items-center px-8 text-[22px] font-semibold text-[#2f2f2f] bg-[#f3f3f3] border-l-2 border-white"
    >
      {item.titulo}
    </a>
  </div>
);


const AgendaMes = ({ mes, resumen, items }) => {
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current;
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

  return (
    <div className="border-t border-[#e6e6e6]">
      <div className="grid" style={{ gridTemplateColumns: `${COL_MONTH}px 1fr` }}>
        {/* Columna izquierda*/}
        <div className="pt-6 pr-8">
          <div className="text-[28px] font-extrabold tracking-wide">{mes}</div>
          <div className="text-[13px] text-[#999] font-semibold uppercase">{resumen}</div>
        </div>

        {/* Columna derecha */}
        <div ref={listRef} className="reveal-list">
          {items.map((it, i) => (
            <div key={i} className="reveal-item" style={{ ["--reveal-delay"]: `${i * 90}ms` }}>
              <AgendaRow item={it} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Agenda = () => {
  return (
    <section className="bg-white py-10">
      {/* CSS de la animación*/}
      <style>{`
        @keyframes slideInLeftRow {
          0%   { opacity: 0; transform: translateX(-60px) scale(0.98); filter: blur(2px); }
          100% { opacity: 1; transform: translateX(0) scale(1);    filter: blur(0); }
        }
        .reveal-item {
          opacity: 0;
          transform: translateX(-60px) scale(0.98);
          will-change: transform, opacity, filter;
        }
        .reveal-list.is-visible .reveal-item {
          animation: slideInLeftRow 620ms cubic-bezier(.22,.8,.36,1) forwards;
          animation-delay: var(--reveal-delay, 0ms);
        }
      `}</style>

      {/* Contenedor */}
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-[56px] font-semibold text-[#2b2b2b]">Agenda</h2>
          <a href="#" className="text-[16px] font-semibold text-[#2fb18b] hover:underline">Ver todos</a>
        </div>

        {AGENDA.map((m) => (
          <AgendaMes key={m.mes} {...m} />
        ))}
      </div>
    </section>
  );
};

export default Agenda;
