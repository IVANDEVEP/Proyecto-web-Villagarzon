import { FiSearch } from 'react-icons/fi'

const HeaderSuperior = () => (
  <div className="w-full">
    {/* Barra azul superior */}
    <div className="bg-[#396ddb] w-full py-2 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <img src="/images/govco-logo.svg" alt="GOV.CO" className="h-8" />
        <span className="font-bold text-white text-lg hidden sm:inline">GOV.CO</span>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <span className="flex items-center gap-2 text-white font-medium">
          <svg width="28" height="28" fill="white" className="inline" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.011 2 17.52 6.477 22 12 22s10-4.48 10-9.989C22 6.484 17.523 2 12 2zm0 18.464c-4.642 0-8.464-3.819-8.464-8.453 0-4.64 3.822-8.453 8.464-8.453s8.464 3.813 8.464 8.453c0 4.634-3.822 8.453-8.464 8.453zm0-13.69a1.333 1.333 0 110 2.667 1.333 1.333 0 010-2.667zm-3.333 3.333a1 1 0 000 2h6.667a1 1 0 000-2H8.667zm-2 4a1 1 0 000 2h10.667a1 1 0 000-2H6.667z"></path></svg>
          Accesibilidad
        </span>
      </div>
      <button className="bg-white text-[#396ddb] px-3 py-1 rounded font-semibold">EN</button>
    </div>

    {/* Barra blanca*/}
    <div className="bg-white w-full flex items-center px-8 py-5 justify-between">
      <div className="flex items-center gap-5">
        <img src="/images/escudo-colombia.png" alt="Escudo Colombia" className="h-16" />
        <img src="/images/logo-villagarzon.png" alt="Logo Villagarzón" className="h-16" />
        <h2 className="text-3xl font-bold text-gray-800 ml-4">
          Alcaldía de Villagarzón - Putumayo
        </h2>
      </div>
      {/* Buscador para todas las resoluciones */}
      
      <form
        className="flex items-center border-2 border-[#396ddb] rounded-full bg-white px-4 py-2 w-full max-w-md ml-4"
        onSubmit={e => e.preventDefault()}
        role="search"
      >
        <input
          type="text"
          placeholder="Buscar en sede electrónica"
          className="bg-transparent outline-none text-gray-800 placeholder-gray-400 flex-1 text-base"
          aria-label="Buscar en sede electrónica"
        />
        <button
          className="bg-[#396ddb] hover:bg-[#2552a3] transition-colors rounded-full p-2 ml-2 focus:outline-none"
          aria-label="Buscar"
          type="submit"
        >
          <FiSearch className="text-white text-2xl" />
        </button>
      </form>
    </div>
  </div>
)

export default HeaderSuperior
