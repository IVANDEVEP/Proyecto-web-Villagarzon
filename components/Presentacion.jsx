
import React from "react";

const Presentacion = ({
  titulo = "Villagarzon presenta su portal",
  descripcion = "Bienvenido al portal oficial de Villagarzon, donde encontrarás toda la información sobre nuestra comunidad, noticias, eventos y servicios. Explora nuestras secciones para conocer más sobre nuestra historia, cultura y actividades.",
  color = "#407bde",
}) => {
  return (
    <section
      className="
        relative z-20
        -mt-0 md:-mt-0 lg:-mt-6   /* solape con el carrusel (ajústalo si hace falta) */
        w-screen left-1/2 right-1/2 -mx-[50vw]  /* full-bleed solo para poder solapar */
        pointer-events-none
        mb-8
      "
      aria-label="Presentación"
    >

      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div
          className="
            pointer-events-auto
            max-w-[850px]              /* ancho del cuadro amarillo */
            rounded-none
            shadow-[0_14px_36px_rgba(0,0,0,0.28)]
            px-6 py-6 md:px-10 md:py-8 lg:px-14 lg:py-10
            text-white
          "
          style={{ backgroundColor: color }}
        >
          <h2 className="font-bold leading-tight text-[28px] md:text-[36px] lg:text-[44px] mb-4">
            {titulo}
          </h2>
          <p className="text-[15px] md:text-[16px] leading-relaxed">
            {descripcion}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Presentacion;
