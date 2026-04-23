
import { useState, useEffect, useRef, useCallback } from "react";

const slides = [
  { id: 1, image: "/images/carrusel1.jpg", alt: "Panorámica de Villagarzón" },
  { id: 2, image: "/images/carrusel2.jpg", alt: "Actividad institucional" },
  { id: 3, image: "/images/carrusel3.jpg", alt: "Ciudadanía participando" },
];

export default function Carrusel({
  autoPlay = true,
  interval = 6000,
  
  height = { base: 450, md: 580, xl: 780, x2: 780 },
}) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const pausedRef = useRef(false);
  const regionRef = useRef(null);
  const total = slides.length;

  const clear = () => { if (timerRef.current) clearInterval(timerRef.current); };


  const startInterval = useCallback(() => {
    clear();
    if (!autoPlay || pausedRef.current || total <= 1) return;
    timerRef.current = setInterval(() => {

      setCurrent((c) => (c + 1) % total);
      clear();

      if (!pausedRef.current) {
        timerRef.current = setInterval(() => {
          setCurrent((c) => (c + 1) % total);
          clear();
          if (!pausedRef.current) startInterval();
        }, interval);
      }
    }, interval);
  }, [autoPlay, interval, total]);


  const resetInterval = useCallback(() => {
    clear();
    startInterval();
  }, [startInterval]);

  useEffect(() => {
    startInterval();
    return clear;
  }, [startInterval]);

  const pause = () => { pausedRef.current = true; clear(); };
  const resume = () => { pausedRef.current = false; resetInterval(); };


  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
    resetInterval();
  }, [total, resetInterval]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
    resetInterval();
  }, [total, resetInterval]);

  const goTo = useCallback((i) => {
    const idx = ((i % total) + total) % total;
    setCurrent(idx);
    resetInterval();
  }, [total, resetInterval]);


  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <div className="max-w-[1600px] mx-auto px-4 md:px-8">
      <section
        ref={regionRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Destacados institucionales"
        className="group relative w-full overflow-hidden bg-gray-200 outline-none"
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        style={{ height: `${height.base}px` }}
      >
        <style>{`
          @media (min-width: 768px){
            section[aria-roledescription="carrusel"]{ height:${height.md || 580}px; }
          }
          @media (min-width: 1280px){
            section[aria-roledescription="carrusel"]{ height:${height.xl || 720}px; }
          }
          @media (min-width: 1536px){
            section[aria-roledescription="carrusel"]{ height:${height.x2 || 780}px; }
          }
          @keyframes fadeSlide {
            0% { opacity: 0; transform: scale(1.01); }
            100% { opacity: 1; transform: scale(1); }
          }
          .slideActive { animation: fadeSlide .7s ease-out; }
        `}</style>

        {/* Slides */}
        {slides.map((s, i) => (
          <figure
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              i === current ? "opacity-100 z-10 slideActive" : "opacity-0 z-0"
            }`}
            aria-hidden={i !== current}
          >
            <img
              src={s.image}
              alt={s.alt || "Imagen del carrusel"}
              className="w-full h-full object-cover"
              loading={i === current ? "eager" : "lazy"}
              draggable={false}
            />
            {/* Gradiente*/}
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/5 to-transparent pointer-events-none" />
          </figure>
        ))}

        {/* Flechas */}
        <button
          aria-label="Anterior"
          onClick={prev}
          className="absolute top-1/2 left-4 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 grid place-items-center
                     rounded-full bg-white/90 text-[#1b2940] ring-1 ring-black/10 shadow-lg
                     hover:bg-white transition z-20
                     opacity-100 md:opacity-0 md:group-hover:opacity-100
                     md:pointer-events-none md:group-hover:pointer-events-auto"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M15 18L9 12l6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button
          aria-label="Siguiente"
          onClick={next}
          className="absolute top-1/2 right-4 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 grid place-items-center
                     rounded-full bg-white/90 text-[#1b2940] ring-1 ring-black/10 shadow-lg
                     hover:bg-white transition z-20
                     opacity-100 md:opacity-0 md:group-hover:opacity-100
                     md:pointer-events-none md:group-hover:pointer-events-auto"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Indicadores */}
        <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((s, i) => {
            const active = i === current;
            return (
              <button
                key={s.id}
                onClick={() => goTo(i)}
                aria-label={`Ir al slide ${i + 1}`}
                aria-current={active ? "true" : "false"}
                className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                  active
                    ? "bg-white border-white shadow"
                    : "bg-white/50 border-white/80 hover:bg-white/80"
                }`}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
