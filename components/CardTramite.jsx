import { Link } from 'react-router-dom'

const CardTramite = ({ titulo, icono: Icono, ruta }) => {
  return (
    <Link
      to={ruta}
      className="flex flex-col items-center justify-center border border-blue-100 rounded-2xl p-10 bg-white hover:shadow-lg transition-transform duration-200 hover:-translate-y-1"
      
    >
      <Icono className="text-4xl text-[#1c355e] mb-3" />
      <h4 className="text-center font-semibold text-gray-800 text-lg">{titulo}</h4>
    </Link>
  )
}
export default CardTramite
