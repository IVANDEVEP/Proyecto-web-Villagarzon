import React from "react";

const IconoPersonaMas = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M15 8a5 5 0 1 1-10 0a5 5 0 0 1 10 0Zm-9 9a6 6 0 0 1 12 0v2H6v-2Zm12-8h3v2h-3v3h-2v-3h-3V9h3V6h2v3Z"/></svg>);
const IconoUsuarios = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M16 11a4 4 0 1 0-4-4a4 4 0 0 0 4 4Zm-8 2a4 4 0 1 0-4-4a4 4 0 0 0 4 4Zm0 2c-2.67 0-8 1.34-8 4v3h8v-3c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v3h8v-3c0-2.66-5.33-4-8-4H8Zm8-2c-1.05 0-2.13.11-3 .31c1.74.9 3 2.07 3 3.69V21h8v-3c0-2.08-3.58-3.55-8-3.55Z"/></svg>);
const IconoBalon = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20Zm5.66 6.34A7.97 7.97 0 0 1 18.9 12h-3.02l-1.64-2.74l3.42-.92Zm-9.32 0l3.42.92L9.12 12H6.1a7.97 7.97 0 0 1 .24-3.66ZM12 4a7.97 7.97 0 0 1 3.66.9l-1.04 3.4h-5.24L8.34 4.9A7.97 7.97 0 0 1 12 4Zm-6.66 10H9l1.64 2.74l-3.42.92A7.97 7.97 0 0 1 5.34 14Zm9.02 3.66L13 14h5.66a7.97 7.97 0 0 1-1.32 3.66l-3.98-.34Zm-6.72.34A7.97 7.97 0 0 1 4 12h3.02l1.64 2.74l-1.06 3.26Z"/></svg>);
const IconoHoja = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M19 3c-7 0-13 6-13 13v5h5c7 0 13-6 13-13V3h-5Zm-1.5 6A5.5 5.5 0 0 1 12 14.5V13a4 4 0 0 0 4-4h1.5Z"/></svg>);
const IconoIn = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M6 9h3v9H6V9Zm1.5-6A1.75 1.75 0 1 1 6 4.75A1.75 1.75 0 0 1 7.5 3ZM11 9h3v1.26C14.64 9.48 15.78 9 17 9c2.33 0 4 1.64 4 4.5V18h-3v-4.1c0-1.18-.44-1.9-1.46-1.9c-.8 0-1.27.54-1.48 1.06c-.07.16-.06.39-.06.62V18h-3V9Z"/></svg>);
const IconoCarretera = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M10 2h4l1 7h-2l-1-5l-1 5H9l1-7ZM5 22l4-11h6l4 11h-4l-1-5h-4l-1 5H5Zm7-9l1 3h-2l1-3Z"/></svg>);
const IconoHeartPulse = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M12.1 21.55L11 20.5c-4.55-4.2-7.54-6.96-7.54-10.25A4.75 4.75 0 0 1 8.25 5.5c1.5 0 2.93.7 3.75 1.8a4.75 4.75 0 0 1 3.75-1.8A4.75 4.75 0 0 1 20.5 10.25c0 3.3-2.99 6.06-7.54 10.25l-.86.8ZM7 11h2.5l1.5-3l2.5 6l1.5-3H17"/></svg>);
const IconoShield = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M12 2l8 4v6c0 5-3.5 9.74-8 10c-4.5-.26-8-5-8-10V6l8-4Z"/></svg>);
const IconoBed = (p) => (<svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M4 7h4a3 3 0 0 1 3 3v2h9a2 2 0 0 1 2 2v3h-2v-2H4v2H2v-8a2 2 0 0 1 2-2Zm2 2a2 2 0 1 0 0 4h5v-2a2 2 0 0 0-2-2H6Z"/></svg>);

const ROW1 = [
  { icon: IconoPersonaMas, label: "Nuestro Alcalde" },
  { icon: IconoUsuarios, label: "Ciudadanía" },
  { icon: IconoBalon, label: "Deportes" },
  { icon: IconoHoja, label: "Medio Ambiente" },
  { icon: IconoIn, label: "OFERTAS DE EMPLEO" },
  { icon: IconoCarretera, label: "Obras y Urbanismo" },
];

const ROW2 = [
  { icon: IconoIn, label: "PUNTO VUELA" },
  { icon: IconoHeartPulse, label: "Salud" },
  { icon: IconoShield, label: "Seguridad" },
  { icon: IconoBed, label: "Turismo" },
];

const ZonaTematica = () => {
  return (
    <section
      className="
        w-screen relative left-1/2 right-1/2 -mx-[50vw]
        bg-[#407bde]
        pt-[80px]   /* ← reserva el hueco para que el cajón blanco se superponga */
        pb-14
      "
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <h3 className="text-white text-[40px] md:text-[44px] font-semibold mb-8">
          Zona Temática
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-10">
          {ROW1.map(({ icon: Icon, label }, i) => (
            <a key={i} href="#" className="flex flex-col items-center text-center">
              <Icon className="w-16 h-16 text-white" />
              <div className="mt-4 text-white font-medium leading-tight">{label}</div>
            </a>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 mt-12">
          {ROW2.map(({ icon: Icon, label }, i) => (
            <a key={i} href="#" className="flex flex-col items-center text-center">
              <Icon className="w-16 h-16 text-white" />
              <div className="mt-4 text-white font-medium leading-tight">{label}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ZonaTematica;
