
import React from 'react'
import CardNoticia from './CardNoticia'

const NoticiasRecientes = () => {
  return (
    <section className="bg-[#f9fafb] py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10">

        <div className="md:w-1/4 space-y-5">
          <h2 className="text-4xl font-bold text-[#0c3764]">Noticias</h2>
          <p className="text-gray-700 text-sm">Las noticias sobre las actividades recientes.</p>
          <a
            href="#"
            className="border-2 border-[#0c3764] text-[#0c3764] font-semibold py-2 px-4 rounded-md inline-block hover:bg-[#0c3764] hover:text-white transition"
          >
            Más noticias
          </a>
        </div>


        <div className="md:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <CardNoticia
            fecha="enero 1, 2025"
            titulo="Ofrece Guanajuato Capital la opción de comprar el Boleto Electrónico..."
            imagen="/images/noticia1.jpg"
            link="#"
          />
          <CardNoticia
            fecha="noviembre 29, 2024"
            titulo="Participan en convocatoria del Secretariado Técnico..."
            imagen="/images/noticia2.jpg"
            link="#"
          />
          <CardNoticia
            fecha="noviembre 21, 2024"
            titulo="La CONAMER reconoce gobiernos por cumplimiento de aperturas empresariales"
            imagen="/images/noticia3.jpg"
            link="#"
          />
        </div>
      </div>
    </section>
  )
}

export default NoticiasRecientes
