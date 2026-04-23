const BarraInstitucional = () => {
  return (
    <div className="w-full bg-[#4178d4] flex items-center justify-between px-4 md:px-12 py-2 text-white text-sm">
      {/* Izquierda*/}
      <div className="flex items-center gap-2">
        <img src="/images/logo-govco.png" alt="GOV.CO" className="h-6" />
        <span className="font-bold">GOV.CO</span>
      </div>
      {/* Centro*/}
      <div className="flex items-center gap-2">
        <span className="text-xl">🧑‍🦽</span>
        <span>Accesibilidad</span>
      </div>
      {/* Derecha*/}
      <form className="relative">
        <input
          type="text"
          placeholder="Buscar en sede electrónica"
          className="pl-4 pr-10 py-1 rounded-full text-gray-700 outline-none w-56 sm:w-64"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-900"
        >
          <svg width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx={10} cy={10} r={7} />
            <line x1={16} y1={16} x2={21} y2={21} />
          </svg>
        </button>
      </form>
    </div>
  )
}

export default BarraInstitucional;