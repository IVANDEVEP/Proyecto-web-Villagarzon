
import React, { useEffect, useMemo, useRef } from "react";


const items = [
  { id: 1, categoria: "NOTICIA #FORMACIÓN Y EDUCACIÓN", fecha: "14/08/2025", titulo: "El Ayuntamiento se adelanta al inicio del curso escolar con el plan de mantenimiento en los centros educativos", imagen: "/images/act1.jpg", href: "#" },
  { id: 2, categoria: "NOTICIA #MEDIO AMBIENTE #OBRAS", fecha: "14/08/2025", titulo: "El Ayuntamiento inicia el Plan de Mejora de los Caminos Locales", imagen: "/images/act2.jpg", href: "#" },
  { id: 3, categoria: "NOTICIA #OBRAS", fecha: "14/08/2025", titulo: "Mejoras en los accesos al camino de San Benito con el bacheo de los primeros tres kilómetros", imagen: "/images/act3.jpg", href: "#" },
  { id: 4, categoria: "NOTICIA #OBRAS", fecha: "14/08/2025", titulo: "Nueva imagen para el Pilar Viejo y el Pilar Nuevo tras las labores de pintura", imagen: "/images/act4.jpg", href: "#" },
  { id: 5, categoria: "NOTICIA #CULTURA Y FESTEJOS", fecha: "14/08/2025", titulo: "Castilblanco se engalana para vivir su Romería en honor a San Benito Abad", imagen: "/images/act5.jpg", href: "#" },
  { id: 6, categoria: "NOTICIA #CIUDADANÍA #CULTURA Y FESTEJOS", fecha: "14/08/2025", titulo: "El Grupo Joven de San Benito organiza la II Romería Infantil", imagen: "/images/act6.jpg", href: "#" },
  { id: 7, categoria: "NOTICIA #JUVENTUD", fecha: "14/08/2025", titulo: "Juventud lanza el proyecto “Encuentro de Voluntariado Juvenil” para jóvenes de 14 a 25 años", imagen: "/images/act7.jpg", href: "#" },
  { id: 8, categoria: "NOTICIA #ADMINISTRACIÓN", fecha: "14/08/2025", titulo: "El Juzgado de Paz informa sobre la finalización de la emisión y duplicados del Libro de Familia", imagen: "/images/act8.jpg", href: "#" },
];

const ActualidadCard = ({ item }) => (
  <a
    href={item.href}
    className="group relative block rounded-none overflow-hidden shadow-[0_8px_20px_rgba(0,0,0,0.18)]"
    style={{ height: 260 }}
  >
    <img
      src={item.imagen}
      alt={item.titulo}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/35" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
    <div className="absolute inset-0 p-5 flex flex-col justify-between">
      <div>
        <span className="inline-block text-[11px] tracking-wide font-semibold text-white/90 uppercase">
          {item.categoria}
        </span>
      </div>
      <div className="text-white">
        <div className="text-[13px] font-semibold mb-1">{item.fecha}</div>
        <h3 className="font-semibold text-[15px] leading-[1.25]">
          {item.titulo}
        </h3>
      </div>
    </div>
  </a>
);

const Actualidad = () => {
  const gridRef = useRef(null);


  const delays = useMemo(
    () => items.map((_, i) => `${i * 90}ms`), // 90ms entre tarjeta y tarjeta
    []
  );

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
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
    <section className="bg-white py-12">
      {/* CSS para la animación “acordeón desde la izquierda” */}
      <style>{`
        @keyframes slideInLeftStagger {
          0% {
            opacity: 0;
            transform: translateX(-60px) scale(0.98);
            filter: blur(2px);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
            filter: blur(0);
          }
        }
        /* Estado inicial de cada tarjeta */
        .reveal-card {
          opacity: 0;
          transform: translateX(-60px) scale(0.98);
          will-change: transform, opacity, filter;
        }
        /* Cuando el grid entra en viewport, animamos con retraso por tarjeta */
        .reveal-grid.is-visible .reveal-card {
          animation: slideInLeftStagger 620ms cubic-bezier(.22,.8,.36,1) forwards;
          animation-delay: var(--reveal-delay, 0ms);
        }
      `}</style>

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <h2 className="font-news-title text-[52px] md:text-[60px] leading-none font-semibold text-[#2b2b2b] tracking-tight mb-8">
          Actualidad
        </h2>

        <div
          ref={gridRef}
          className="reveal-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10"
        >
          {items.map((it, idx) => (
            <div
              key={it.id}
              className="reveal-card"
              style={{ ["--reveal-delay"]: delays[idx] }}
            >
              <ActualidadCard item={it} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Actualidad;
