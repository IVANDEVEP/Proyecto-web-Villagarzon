
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import CardTramiteItem from "../components/CardTramiteItem";
import { FaSearch, FaHome } from "react-icons/fa";

const Tramites = () => {

  const filtrosIniciales = {
    dependencia: "Todos",
    estado: "Todos",
    costo: "Todos",
    activo: "Todos",
  };
  const [filtros, setFiltros] = useState(filtrosIniciales);


  const [tramites, setTramites] = useState([]);
  const [pagina, setPagina] = useState(1);
  const TRAMITES_POR_PAG = 4;


  const [qDependencia, setQDependencia] = useState("");
  const [q, setQ] = useState(""); // texto del hero buscador

  useEffect(() => {
    axios
      .get("http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/tramite?per_page=100")
      .then((r) => setTramites(r.data))
      .catch((e) => console.error("Error al cargar los trámites:", e));
  }, []);

  const opciones = {
    dependencia: [
      "Todos",
      "SECRETARÍA DE DESARROLLO RURAL Y MEDIO AMBIENTE",
      "SECRETARÍA DE SALUD",
      "SECRETARÍA DE HACIENDA",
      "SECRETARÍA DE GOBIERNO",
      "SECRETARÍA DE PLANEACIÓN E INFRAESTRUCTURA",
    ],
    estado: ["Todos", "En línea", "Parcialmente en línea", "Presencial", "Sin especificar"],
    costo: ["Todos", "Trámite con costo", "Trámite sin costo"],
    activo: ["Todos", "Activo", "Inactivo"],
  };

  const norm = (v) => (typeof v === "boolean" ? (v ? "Sí" : "No") : v || "Sin especificar");


  const filtrados = useMemo(() => {
    const qt = (q || "").trim().toLowerCase();
    const matchText = (t) => {
      const titulo = (t?.acf?.titulo || t?.title?.rendered || "")
        .replace(/<[^>]+>/g, "")
        .toLowerCase();
      const desc = (t?.acf?.descripcion || "").toLowerCase();
      const dep = (t?.acf?.dependencia || "").toLowerCase();
      if (!qt) return true;
      return titulo.includes(qt) || desc.includes(qt) || dep.includes(qt);
    };

    return tramites.filter((t) => {
      const d = norm(t?.acf?.dependencia);
      const e = norm(t?.acf?.estado);
      const c = norm(t?.acf?.costo);
      const a = norm(t?.acf?.activo); // estado del trámite

      return (
        matchText(t) &&
        (filtros.dependencia === "Todos" || d === filtros.dependencia) &&
        (filtros.estado === "Todos" || e === filtros.estado) &&
        (filtros.costo === "Todos" || c === filtros.costo) &&
        (filtros.activo === "Todos" || a === filtros.activo)
      );
    });
  }, [tramites, filtros, q]);

  useEffect(() => setPagina(1), [filtros, q]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TRAMITES_POR_PAG));
  const inicio = (pagina - 1) * TRAMITES_POR_PAG;
  const enPagina = filtrados.slice(inicio, inicio + TRAMITES_POR_PAG);

  // Helpers filtros
  const setCheck = (key, val) =>
    setFiltros((f) => ({ ...f, [key]: f[key] === val ? "Todos" : val }));
  const limpiar = () => setFiltros(filtrosIniciales);

  const depsFiltradas = opciones.dependencia.filter((d) =>
    d.toLowerCase().includes(qDependencia.toLowerCase())
  );


  const submitHeroSearch = () => setPagina(1);

  return (
    <div className="bg-gray-50">
      <section className="relative overflow-hidden">
        <div className="w-full bg-gradient-to-r from-[#2957a4] via-[#052a68] to-[#01163a] rounded-b-[48px]">
          <div className="max-w-[1200px] mx-auto px-4 py-12 md:py-16">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-white/85 text-sm mb-6">
              <FaHome className="opacity-90" />
              <span>Trámites</span>
            </div>

            {/* Títulos */}
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-semibold mt-2">
                Buscador de trámites
              </h1>
            </div>

            {/* Barra de búsqueda en píldora */}
            <div className="mt-8 max-w-5xl">
              <div className="flex items-center bg-white rounded-full shadow-lg ring-1 ring-black/5 overflow-hidden">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitHeroSearch()}
                  type="text"
                  placeholder="Ejemplo: certificado de pequeño productor, licencia de construcción, etc..."
                  className="flex-1 h-16 px-6 text-lg md:text-xl italic placeholder:text-gray-400 outline-none"
                />
                <button
                  onClick={submitHeroSearch}
                  aria-label="Buscar"
                  className="h-16 px-8 flex items-center justify-center bg-[#2957a4] hover:bg-[#0c3987] text-white"
                >
                  <FaSearch className="text-2xl" />
                </button>
              </div>
            </div>
          </div>
        </div>


        <svg
          className="absolute bottom-[-1px] left-0 w-full h-14 md:h-15"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
        >
          <path d="M0,0 Q720,230 1440,0 L1440,260 L0,260 Z" fill="#f9fafb" />
        </svg>
      </section>

      {/* ---------- CONTENIDO / RESULTADOS ---------- */}
      <main className="max-w-[1200px] mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-[26px] font-semibold text-gray-900 mb-6">
          Tu búsqueda arrojó {filtrados.length} resultados:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Columna izquierda: Filtros */}
          <aside className="md:col-span-3">
            {/* Barra superior (Limpiar / Buscar) */}
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={limpiar}
                className="text-sm font-semibold text-[#2957a4] hover:underline"
              >
                Limpiar filtros
              </button>
              <button
                onClick={() => setPagina(1)}
                className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110"
              >
                Buscar
              </button>
            </div>


            <div className="bg-white border rounded-lg p-4 mb-4">
              <h3 className="font-bold text-gray-800">Trámites</h3>
              <div className="mt-3 space-y-2 text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked readOnly className="w-4 h-4 rounded border-gray-400" />
                  <span className="text-gray-700">Trámites y servicios</span>
                </label>
              </div>
            </div>


            <div className="bg-white border rounded-lg p-4 mb-4">
              <h3 className="font-bold text-gray-800 mb-3">Dependencia</h3>
              <input
                type="text"
                value={qDependencia}
                onChange={(e) => setQDependencia(e.target.value)}
                placeholder="Buscar"
                className="w-full mb-3 px-3 py-2 text-sm border rounded-md outline-none focus:ring-2 focus:ring-gray-300"
              />
              <div className="max-h-56 overflow-y-auto pr-1 space-y-2">
                {opciones.dependencia.filter(d => d.toLowerCase().includes(qDependencia.toLowerCase())).map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.dependencia === opt}
                      onChange={() => setCheck("dependencia", opt)}
                      className="w-4 h-4 rounded border-gray-400"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white border rounded-lg p-4 mb-4">
              <h3 className="font-bold text-gray-800">Estado de automatización</h3>
              <div className="mt-3 space-y-2">
                {opciones.estado.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.estado === opt}
                      onChange={() => setCheck("estado", opt)}
                      className="w-4 h-4 rounded border-gray-400"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>


            <div className="bg-white border rounded-lg p-4 mb-4">
              <h3 className="font-bold text-gray-800">Costo</h3>
              <div className="mt-3 space-y-2">
                {opciones.costo.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.costo === opt}
                      onChange={() => setCheck("costo", opt)}
                      className="w-4 h-4 rounded border-gray-400"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>


            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-bold text-gray-800">Estado del trámite</h3>
              <div className="mt-3 space-y-2">
                {opciones.activo.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.activo === opt}
                      onChange={() => setCheck("activo", opt)}
                      className="w-4 h-4 rounded border-gray-400"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <button
                onClick={limpiar}
                className="text-sm font-semibold text-[#2957a4] hover:underline"
              >
                Limpiar filtros
              </button>
              <button
                onClick={() => setPagina(1)}
                className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110"
              >
                Buscar
              </button>
            </div>
          </aside>

          <section className="md:col-span-9 space-y-6">
            {enPagina.map((t) => (
              <CardTramiteItem
                key={t.id}
                id={t.id}
                titulo={t.acf?.titulo || t.title?.rendered}
                descripcion={t.acf?.descripcion || ""}
                costo={t.acf?.costo || "Sin especificar"}
                duracion={t.acf?.duracion || "Sin especificar"}
                estado={t.acf?.estado || "Sin especificar"}
                dependencia={t.acf?.dependencia || "Sin especificar"}
                activo={t.acf?.activo || "Sin especificar"}
              />
            ))}

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={pagina === 1}
                className={`px-3 py-2 rounded-md border text-sm ${pagina === 1
                  ? "text-gray-300 border-gray-200"
                  : "text-gray-800 border-gray-300 hover:bg-gray-50"
                  }`}
              >
                ← Anterior
              </button>

              <span className="text-sm font-semibold">
                Página {pagina} de {totalPaginas}
              </span>

              <button
                onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
                className={`px-3 py-2 rounded-md text-sm ${pagina === totalPaginas
                  ? "text-gray-300 border border-gray-200"
                  : "text-white bg-[#2957a4] hover:brightness-110"
                  }`}
              >
                Siguiente →
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Tramites;
