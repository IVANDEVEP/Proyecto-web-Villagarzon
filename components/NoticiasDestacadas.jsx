
import React from 'react';

const noticias = [
  { id: 1, fecha: 'enero 1, 2025',
    titulo: 'Ofrece Guanajuato Capital la opción de comprar “el Boleto Electrónico” para la entrada al Museo de las Momias mediante su página web',
    imagen: '/images/noticia1.jpg', href: '#', },
  { id: 2, fecha: 'noviembre 29, 2024',
    titulo: 'Participan en la Convocatoria para el Secretariado Técnico del Gobierno Abierto',
    imagen: '/images/noticia2.jpg', href: '#', },
  { id: 3, fecha: 'noviembre 21, 2024',
    titulo: 'La Comisión Nacional de Mejora Regulatoria, la CONAMER, reconoce a los gobiernos municipales el cumplimiento del funcionamiento del Sistema de Apertura Rápida de Empresas (SARE-PROSARE)',
    imagen: '/images/noticia3.jpg', href: '#', },
];


const CARD_W = 288;      // px (wrap-article ≈ 288.5)
const CARD_H = 472;      // px (wrap-article ≈ 471.9)
const IMG_H  = 208;      // px (para que cuadre el alto total)
const TITLE_MIN_H = 210; // px (post-title ≈ 210)

const NoticiasDestacadas = () => {
  return (
    <section
      className="
        bg-white
        py-16
        w-screen relative left-1/2 right-1/2 -mx-[50vw]
        pl-[20px] md:pl-[32px] xl:pl-[40px]
        pr-[24px] md:pr-[40px] xl:pr-[60px]
      "
    >

      <div
        className="
          grid gap-y-10 gap-x-10
          grid-cols-1
          lg:grid-cols-[320px_1fr]
        "
      >

        <div className="font-news-body">
          <h2 className="font-news-title text-[45px] leading-none font-extrabold text-[#0c3764] mb-3">
            Noticias
          </h2>
          <p className="text-[20px] text-[#5b6b7a] mb-6">
            Las noticias sobre las actividades recientes.
          </p>


          <a
            href="#"
            className="
              inline-flex items-center justify-center
              h-[46px] px-7
              border-2 border-[#0c4ea3]
              text-[#0c4ea3] font-semibold
              rounded-none bg-transparent
              transition-[border-color,color,transform] duration-150
              hover:border-[#0a50a0] hover:text-[#0a50a0]
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0c4ea3]
            "
          >
            Más noticias
          </a>
        </div>


        <div
          className="
            grid justify-center gap-y-12
            [grid-template-columns:repeat(1,288px)]
            sm:[grid-template-columns:repeat(2,288px)]
            xl:[grid-template-columns:repeat(3,288px)]
            gap-x-[56px]
          "
        >
          {noticias.map((n) => (
            <article
              key={n.id}
              className="bg-white rounded shadow-[0_10px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_36px_rgba(0,0,0,0.12)] transition overflow-hidden"
              style={{ width: `${CARD_W}px`, minHeight: `${CARD_H}px` }}
            >

              <div className="relative">
                <img
                  src={n.imagen}
                  alt={n.titulo}
                  className="w-full object-cover"
                  style={{ height: `${IMG_H}px` }}
                />

                <span className="absolute left-4 -bottom-3 bg-[#0c4ea3] text-white text-[11px] font-semibold px-3 py-1 rounded font-news-body">
                  {n.fecha}
                </span>
              </div>


              <div className="pt-4 px-5 pb-4 font-news-body">
                <h3
                  className="font-news-title text-[15px] font-semibold text-[#0c3764] leading-snug mb-4"
                  style={{ minHeight: `${TITLE_MIN_H}px`, maxWidth: '248px' }}
                >
                  {n.titulo}
                </h3>

                <a
                  href={n.href}
                  className="group inline-flex items-center text-[13px] text-[#607285] hover:text-[#0c4ea3] transition"
                >
                  Continuar leyendo
                  <span className="ml-1 translate-y-[1px] group-hover:translate-x-[2px] transition">
                    →
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NoticiasDestacadas;
