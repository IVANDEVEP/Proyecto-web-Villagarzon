import HoraLegal from './HoraLegal'

const Footer = () => {
  return (
    <div className="relative w-full">
      {/* Fondo azul */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] bg-[#e9f1fc] -z-10" />
      <footer className="relative max-w-7xl mx-auto z-10 pt-6 pb-12">
        {/* Sombra y fondo blanco*/}
        <div className="bg-white rounded-2xl shadow-2xl border border-blue-100 p-12">
          <div className="grid md:grid-cols-2 gap-12 text-base">
            {/* Información de contacto */}
            <div className="space-y-3">
              <h4 className="text-2xl font-bold text-[#002c5f]">📍 Alcaldía de Villagarzón</h4>
              <p><strong>Dirección:</strong> CALLE 2 Nº 5-14 – Palacio Municipal – Villagarzón Putumayo</p>
              <p><strong>Horario de atención:</strong> Lunes a viernes de 8:00 a.m. a 12:30 y de 2:00 p.m. a 4:00 p.m.</p>
              <p><strong>Teléfono Conmutador:</strong> N/A</p>
              <p><strong>Teléfono móvil:</strong> 3105894068</p>
              <p>
                <strong>Correo institucional:</strong>{' '}
                <a href="mailto:despacho@villagarzon-putumayo.gov.co" className="text-red-600 hover:underline">despacho@villagarzon-putumayo.gov.co</a>
              </p>
              <p>
                <strong>Correo de notificaciones judiciales:</strong>{' '}
                <a href="mailto:despacho@villagarzon-putumayo.gov.co" className="text-red-600 hover:underline">despacho@villagarzon-putumayo.gov.co</a>
              </p>
            </div>
            {/* Logos y Hora */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex items-center gap-8 mb-6">
                <img
                  src="/images/logo-villagarzon.png"
                  alt="Logo Villagarzón"
                  className="h-20"
                />
                <img
                  src="/images/escudo-colombia.png"
                  alt="Escudo de Colombia"
                  className="h-20"
                />
              </div>
              <div className="bg-[#002c5f] text-white rounded-lg px-8 py-4 text-lg font-semibold shadow-md">
                <HoraLegal />
                <p className="text-xs mt-1 text-gray-300">HORA LEGAL - REPÚBLICA DE COLOMBIA</p>
              </div>
              <p className="text-xs text-gray-500 mt-4">Última modificación: Hace 13 horas</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
