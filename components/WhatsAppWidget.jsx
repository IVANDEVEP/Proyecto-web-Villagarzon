import { useEffect, useMemo, useState } from "react";

const WA_GREEN = "#25D366";

export default function WhatsAppWidget({
  phone = "573001234567",
  message = "Hola, ¿me ayudas por favor?",
  autoOpenDelay = 0,
  position = "right",
}) {
  const [open, setOpen] = useState(false);

  const waLink = useMemo(() => {
    const txt = encodeURIComponent(message);
    return `https://wa.me/${phone}?text=${txt}`;
  }, [phone, message]);

  useEffect(() => {
    if (autoOpenDelay > 0) {
      const t = setTimeout(() => setOpen(true), autoOpenDelay);
      return () => clearTimeout(t);
    }
  }, [autoOpenDelay]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const side = position === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6";

  return (
    <div className={`fixed bottom-4 ${side} z-50`}>
      {/* VENTANA */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chat de WhatsApp"
          className="mb-3 w-[340px] sm:w-[380px] select-none rounded-[22px] shadow-2xl ring-1 ring-black/5 bg-white"
        >
          {/* HEADER VERDE con esquinas redondas arriba */}
          <div
            className="flex items-center justify-between px-4 py-3 text-white rounded-t-[22px]"
            style={{ backgroundColor: WA_GREEN }}
          >
            <div className="flex items-center gap-2">
              {/* Logo Whatsapp correcto */}
              <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M19.11 17.02c-.3-.15-1.77-.88-2.04-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.48-1.74-1.65-2.04-.17-.3-.02-.47.13-.62.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.5-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.47 0 1.44 1.08 2.83 1.23 3.02.15.2 2.12 3.23 5.13 4.52.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.43.25-.7.25-1.3.17-1.43-.07-.13-.25-.2-.55-.35zM27.5 4.5C24.6 1.6 20.9 0 16.9 0 7.7 0 0.3 7.4 0.3 16.6c0 2.9 0.8 5.8 2.3 8.3L0 32l7.3-2.3c2.4 1.3 5.1 2 7.9 2 9.2 0 16.6-7.4 16.6-16.6 0-4-1.6-7.7-4.5-10.6z"/>
              </svg>
              <span className="font-semibold">WhatsApp</span>
            </div>

            {/* Botón cerrar redondo blanco */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Cerrar"
              className="grid h-8 w-8 place-items-center rounded-full bg-white text-emerald-700 hover:bg-white/90 transition shadow-sm"
              title="Cerrar"
            >
              <span className="text-base leading-none font-bold">×</span>
            </button>
          </div>

          {/* CUERPO con fondo sólido (no transparente) */}
          <div className="px-4 py-4 bg-white rounded-b-[22px]">
            {/* BURBUJA con cola visible (no hay overflow hidden) */}
            <div className="relative mx-1 mb-6 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/5">
              {/* cola interna; NO usamos valores negativos para evitar clip */}
              <span
                className="absolute left-[-8px] top-6 block h-5 w-5 rotate-45 bg-white ring-1 ring-black/5"
                aria-hidden="true"
              />
              <p className="text-[15px] text-gray-800">
                ¿Tienes alguna pregunta? ¡Finaliza tu pedido a través de WhatsApp!
              </p>
            </div>

            {/* CTA en pill alineado a la derecha */}
            <div className="flex justify-end">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-cta relative inline-flex items-center gap-3 rounded-full px-7 py-4 text-white font-semibold shadow-md hover:shadow-lg transition"
                style={{ backgroundColor: WA_GREEN }}
              >
                <span>Whatsapp</span>
                {/* Badge blanco con ícono de chat animado (stroke) */}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white">
                  <svg
                    className="wa-draw"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke={WA_GREEN}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {/* globo */}
                    <path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H10l-4 4v-4H7a3 3 0 0 1-3-3z"/>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      )}


      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir chat de WhatsApp"
        className="relative grid h-14 w-14 place-items-center rounded-full shadow-lg transition hover:scale-105 focus:outline-none"
        style={{ backgroundColor: WA_GREEN }}
      >
        {/* Globito simple en blanco */}
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H10l-4 4v-4H7a3 3 0 0 1-3-3z"/>
        </svg>
        <span className="absolute -top-1 -right-1 inline-flex h-3 w-3 animate-ping rounded-full bg-white/70"></span>
        <span className="absolute -top-1 -right-1 inline-flex h-3 w-3 rounded-full bg-white"></span>
      </button>
    </div>
  );
}
