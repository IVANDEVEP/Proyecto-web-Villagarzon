
import { FaFileDownload } from "react-icons/fa";
import { Link } from "react-router-dom";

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

const CardNormaItem = ({
  id,
  titulo,
  descripcion,
  tipo_norma,
  fecha_publicacion,
  archivo_url,
}) => {
  const resumen =
    (descripcion || "").length > 420
      ? (descripcion || "").slice(0, 420).trim() + "…"
      : (descripcion || "");

  const tipos = Array.isArray(tipo_norma)
    ? tipo_norma.filter(Boolean)
    : tipo_norma
    ? [tipo_norma]
    : [];

  const badgeCls =
    "inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full border bg-blue-50 text-blue-700 border-blue-400";

  return (
    <article className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm text-gray-500 font-medium">
          Publicado: {displayDate(fecha_publicacion)}
        </div>
        {tipos.length > 0 ? (
          <div className="flex flex-wrap gap-2 max-w-full">
            {tipos.map((t) => (
              <span key={t} className={badgeCls}>
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <h3 className="mt-2 text-xl md:text-2xl font-semibold text-gray-900">
        {titulo}
      </h3>

      {resumen ? (
        <p className="mt-2 text-gray-700 leading-relaxed">{resumen}</p>
      ) : null}

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          
          <span className="font-medium">Fecha:</span>{" "}
          {displayDate(fecha_publicacion)}
        </div>

        <div className="flex gap-2">
          {id ? (
            <Link
              to={`/normatividad/${id}`}
              className="px-4 py-2 rounded-md border text-sm text-gray-800 border-gray-300 hover:bg-gray-50"
            >
              Ver detalle
            </Link>
          ) : null}

          {archivo_url ? (
            <a
              href={archivo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110 inline-flex items-center gap-2"
            >
              <FaFileDownload />
              Descargar
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default CardNormaItem;
