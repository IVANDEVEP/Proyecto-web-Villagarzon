// src/pages/Normatividad.jsx
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import CardNormaItem from "../components/CardNormaItem";
import { FaSearch, FaHome } from "react-icons/fa";


const BASE = "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/norma";
const ENDPOINT = `${BASE}?per_page=100`;

const opcionesTipoNorma = [
  "Acuerdos",
  "Decretos",
  "Circulares",
  "Resoluciónes",
  "Secretaria de gobierno municipal",
  "Secretaria de hacienda",
  "Secretaria de planeacion e infraestructura municipal",
  "Concejo municipal",
  "Secretaria de salud municipal",
  "Secretaria de desarrollo rural y medio ambiente",
  "Secretaria de educacion,cultura,recreacion y deporte",
  "Edicto",
  "Normograma",
];


const toISO = (val) => {
  if (!val) return "";
  const s = String(val).trim();
  if (/^\d{8}$/.test(s)) return `${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (m) {
    const [, d, mo, y] = m;
    return `${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }
  return "";
};

const Normatividad = () => {

  const filtrosIniciales = { tipos: [], anios: [] };
  const [filtros, setFiltros] = useState(filtrosIniciales);

  const [normas, setNormas] = useState([]);
  const [pagina, setPagina] = useState(1);
  const NORMAS_POR_PAG = 6;
  const [q, setQ] = useState("");

  useEffect(() => {
    axios.get(ENDPOINT).then(r => setNormas(r.data || [])).catch(console.error);
  }, []);

  const aniosDisponibles = useMemo(() => {
    const set = new Set();
    normas.forEach(n => {
      const iso = toISO(n?.acf?.fecha_publicacion);
      if (iso) set.add(iso.slice(0, 4));
    });
    const arr = Array.from(set);
    arr.sort((a,b) => Number(b) - Number(a));
    return arr;
  }, [normas]);

  const plain = s => (s || "").toString().replace(/<[^>]+>/g, "").toLowerCase();

  const toggleFromArray = (arr, val) =>
    arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val];

  const toggleTipo = (val) => setFiltros(f => ({ ...f, tipos: toggleFromArray(f.tipos, val) }));
  const toggleAnio = (val) => setFiltros(f => ({ ...f, anios: toggleFromArray(f.anios, val) }));
  const limpiar = () => setFiltros(filtrosIniciales);
  const submitHeroSearch = () => setPagina(1);


  const filtradas = useMemo(() => {
    const qt = plain(q.trim());
    return (normas || []).filter(n => {
      const titulo = plain(n?.acf?.titulo || n?.title?.rendered);
      const desc   = plain(n?.acf?.descripcion);

      const tipos = Array.isArray(n?.acf?.tipo_norma)
        ? n.acf.tipo_norma
        : n?.acf?.tipo_norma
        ? [n.acf.tipo_norma]
        : [];

      const iso = toISO(n?.acf?.fecha_publicacion);
      const anio = iso ? iso.slice(0,4) : "";

      const matchText = !qt || titulo.includes(qt) || desc.includes(qt);
      const matchTipo =
        filtros.tipos.length === 0 ||
        filtros.tipos.some((t) => tipos.includes(t));
      const matchAnio =
        filtros.anios.length === 0 || filtros.anios.includes(anio);

      return matchText && matchTipo && matchAnio;
    });
  }, [normas, filtros, q]);

  useEffect(() => setPagina(1), [filtros, q]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / NORMAS_POR_PAG));
  const inicio = (pagina - 1) * NORMAS_POR_PAG;
  const enPagina = filtradas.slice(inicio, inicio + NORMAS_POR_PAG);

  const getArchivoUrl = (n) => n?.acf?.enlace_archivo?.url || n?.acf?.enlace_archivo || null;

  return (
    <div className="bg-gray-50">
     
      <section className="relative overflow-hidden">
        <div className="w-full bg-gradient-to-r from-[#2957a4] via-[#052a68] to-[#01163a] rounded-b-[48px]">
          <div className="max-w-[1200px] mx-auto px-4 py-12 md:py-16">
            <div className="flex items-center gap-2 text-white/85 text-sm mb-6">
              <FaHome className="opacity-90" />
              <span>Normatividad</span>
            </div>
            <div className="text-white">
              <h1 className="text-2xl md:text-3xl font-semibold mt-2">Buscador de normas y actos administrativos</h1>
            </div>
            <div className="mt-8 max-w-5xl">
              <div className="flex items-center bg-white rounded-full shadow-lg ring-1 ring-black/5 overflow-hidden">
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitHeroSearch()}
                  type="text"
                  placeholder="Ejemplo: decreto, circular, acuerdo, etc..."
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
        <svg className="absolute bottom-[-1px] left-0 w-full h-14 md:h-15" viewBox="0 0 1440 260" preserveAspectRatio="none">
          <path d="M0,0 Q720,230 1440,0 L1440,260 L0,260 Z" fill="#f9fafb" />
        </svg>
      </section>

      <main className="max-w-[1200px] mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-[26px] font-semibold text-gray-900 mb-6">
          Tu búsqueda arrojó {filtradas.length} resultados:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Filtros */}
          <aside className="md:col-span-3">
            <div className="flex items-center justify-between mb-3">
              <button onClick={limpiar} className="text-sm font-semibold text-[#2957a4] hover:underline">
                Limpiar filtros
              </button>
              <button onClick={() => setPagina(1)} className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110">
                Buscar
              </button>
            </div>

            <div className="bg-white border rounded-lg p-4 mb-4">
              <h3 className="font-bold text-gray-800">Tipo de norma</h3>
              <div className="mt-3 space-y-2 max-h-56 overflow-y-auto pr-1">
                {opcionesTipoNorma.map(opt => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.tipos.includes(opt)}
                      onChange={() => toggleTipo(opt)}
                      className="w-4 h-4 rounded border-gray-400"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>


            <div className="bg-white border rounded-lg p-4 mb-4">
              <h3 className="font-bold text-gray-800">Año</h3>
              <div className="mt-3 space-y-2 max-h-56 overflow-y-auto pr-1">
                {aniosDisponibles.map(opt => (
                  <label key={opt} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={filtros.anios.includes(opt)}
                      onChange={() => toggleAnio(opt)}
                      className="w-4 h-4 rounded border-gray-400"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <button onClick={limpiar} className="text-sm font-semibold text-[#2957a4] hover:underline">Limpiar filtros</button>
              <button onClick={() => setPagina(1)} className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110">Buscar</button>
            </div>
          </aside>

          <section className="md:col-span-9 space-y-6">
            {enPagina.map(n => (
              <CardNormaItem
                key={n.id}
                id={n.id}
                titulo={n.acf?.titulo || n.title?.rendered}
                descripcion={n.acf?.descripcion || ""}
                tipo_norma={n.acf?.tipo_norma || ""}
                fecha_publicacion={n.acf?.fecha_publicacion || ""}
                archivo_url={getArchivoUrl(n)}
              />
            ))}


            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setPagina(p => Math.max(1, p - 1))}
                disabled={pagina === 1}
                className={`px-3 py-2 rounded-md border text-sm ${pagina === 1 ? "text-gray-300 border-gray-200" : "text-gray-800 border-gray-300 hover:bg-gray-50"}`}
              >
                ← Anterior
              </button>
              <span className="text-sm font-semibold">Página {pagina} de {totalPaginas}</span>
              <button
                onClick={() => setPagina(p => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
                className={`px-3 py-2 rounded-md text-sm ${pagina === totalPaginas ? "text-gray-300 border border-gray-200" : "text-white bg-[#2957a4] hover:brightness-110"}`}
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

export default Normatividad;
