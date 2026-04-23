import { Link } from 'react-router-dom'

const CardImpuesto = ({ titulo, icono: Icono, ruta }) => {
  return (
    <Link
      to={ruta}
      className="flex flex-col items-center justify-center border border-blue-100 rounded-2xl p-10 bg-white hover:shadow-lg transition-transform duration-200 hover:-translate-y-1"
    >
      <Icono className="text-5xl text-[#2957a4] mb-4" />
      <h4 className="text-center font-semibold text-gray-800 text-lg">{titulo}</h4>
    </Link>

  )
}

export default CardImpuesto
