import { useEffect, useState } from 'react'

const HoraLegal = () => {
  const [hora, setHora] = useState('--:--:--')

  useEffect(() => {
    const actualizarHora = () => {
      const ahora = new Date()
      const horaActual = ahora.toLocaleTimeString('es-CO', {
        hour12: false,
      })
      setHora(horaActual)
    }

    const intervalo = setInterval(actualizarHora, 1000)
    actualizarHora() 
    return () => clearInterval(intervalo)
  }, [])

  return (
    <div className="bg-[#0a3d91] text-white p-3 rounded text-center w-full">
      <p className="text-xs font-semibold">HORA LEGAL REPÚBLICA DE COLOMBIA</p>
      <p className="text-lg font-mono">{hora}</p>
    </div>
  )
}

export default HoraLegal