// src/pages/NormaDetalle.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaHome, FaArrowLeft, FaFileDownload } from "react-icons/fa";


const BASE = "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/norma";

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
const displayDate = (val) => {
  const iso = toISO(val);
  if (!iso) return "Sin fecha";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

const NormaDetalle = () => {
  const { id } = useParams();
  const [norma, setNorma] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get(`${BASE}/${id}`)
      .then(r => setNorma(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const getArchivoUrl = (n) => n?.acf?.enlace_archivo?.url || n?.acf?.enlace_archivo || null;

  if (loading) return <div className="max-w-[1200px] mx-auto px-4 py-12">Cargando…</div>;
  if (!norma)  return <div className="max-w-[1200px] mx-auto px-4 py-12">No se encontró la norma.</div>;

  const titulo  = norma?.acf?.titulo || norma?.title?.rendered || "Sin título";
  const tipos   = Array.isArray(norma?.acf?.tipo_norma) ? norma.acf.tipo_norma : (norma?.acf?.tipo_norma ? [norma.acf.tipo_norma] : []);
  const fecha   = norma?.acf?.fecha_publicacion || "";
  const archivo = getArchivoUrl(norma);
  const desc    = norma?.acf?.descripcion || "";

  return (
    <div className="bg-gray-50">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="w-full bg-gradient-to-r from-[#2957a4] via-[#052a68] to-[#01163a] rounded-b-[48px]">
          <div className="max-w-[1200px] mx-auto px-4 py-12 md:py-16 text-white">
            <div className="flex items-center gap-2 text-white/85 text-sm mb-6">
              <FaHome className="opacity-90" />
              <Link to="/" className="hover:underline">Inicio</Link>
              <span>/</span>
              <Link to="/normatividad" className="hover:underline">Normatividad</Link>
              <span>/</span>
              <span>Detalle</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold">{titulo}</h1>
            <div className="mt-3 flex items-center gap-3 flex-wrap">
              {tipos.map(t => (
                <span key={t} className="text-xs font-semibold px-3 py-1 rounded-full border bg-blue-50 text-blue-100 border-blue-300 text-white/95 bg-white/10">
                  {t}
                </span>
              ))}
              <span className="text-white/90 text-sm">Publicado: {displayDate(fecha)}</span>
            </div>
          </div>
        </div>
        <svg className="absolute bottom-[-1px] left-0 w-full h-14 md:h-15" viewBox="0 0 1440 260" preserveAspectRatio="none">
          <path d="M0,0 Q720,230 1440,0 L1440,260 L0,260 Z" fill="#f9fafb" />
        </svg>
      </section>


      <main className="max-w-[1200px] mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <Link to="/normatividad" className="inline-flex items-center gap-2 text-[#2957a4] font-semibold hover:underline">
            <FaArrowLeft /> Volver
          </Link>
          {archivo ? (
            <a href={archivo} target="_blank" rel="noopener noreferrer"
               className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110 inline-flex items-center gap-2">
              <FaFileDownload /> Descargar
            </a>
          ) : null}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <section className="md:col-span-8 space-y-4">
            {desc ? (
              <p className="text-gray-800 leading-relaxed whitespace-pre-line">{desc}</p>
            ) : (
              <p className="text-gray-500">Sin descripción.</p>
            )}
          </section>

          <aside className="md:col-span-4 space-y-4">
            <div className="bg-white border rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-2">Información</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li><span className="font-medium">Tipo:</span> {tipos.length ? tipos.join(", ") : "—"}</li>
                <li><span className="font-medium">Fecha:</span> {displayDate(fecha)}</li>
                {archivo ? (
                  <li className="mt-2">
                    <a href={archivo} target="_blank" rel="noopener noreferrer"
                       className="text-[#2957a4] hover:underline">Abrir archivo adjunto</a>
                  </li>
                ) : null}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default NormaDetalle;
