
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const CardTramiteItem = ({
  id,
  titulo,
  descripcion,
  costo,
  estado,
  duracion,
  activo,
  dependencia,
}) => {
  const estadoTexto =
    typeof estado === "boolean" ? (estado ? "En línea" : "Presencial") : (estado || "Sin especificar");
  const activoTexto =
    typeof activo === "boolean" ? (activo ? "Activo" : "Inactivo") : (activo || "Sin especificar");


  const badge = (() => {
    if ((estadoTexto || "").toLowerCase() === "en línea") {
      return { text: "Disponible en línea", cls: "bg-green-100 text-green-700 border-green-600" };
    }
    if ((estadoTexto || "").toLowerCase() === "parcialmente en línea") {
      return { text: "Parcialmente en línea", cls: "bg-yellow-100 text-yellow-700 border-yellow-600" };
    }
    return { text: "Solo presencial", cls: "bg-gray-100 text-gray-700 border-gray-400" };
  })();

  const resumen =
    (descripcion || "").length > 420
      ? (descripcion || "").slice(0, 420).trim() + "…"
      : (descripcion || "");

  return (
    <article className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      {/* Encabezado */}
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm text-gray-500 font-medium">
          {dependencia || "Dependencia no especificada"}
        </div>
        <div className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full border ${badge.cls}`}>
          <FaCheckCircle className="opacity-80" />
          <span>{badge.text}</span>
        </div>
      </div>

      {/* Título */}
      <h3 className="mt-2 text-xl md:text-2xl font-semibold text-gray-900">
        {titulo}
      </h3>

      {/* Descripción */}
      <p className="mt-2 text-gray-700 leading-relaxed">{resumen}</p>

      {/* Pie: entidad + botón */}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          <span className="font-medium">Estado:</span> {estadoTexto} &nbsp;·&nbsp;
          <span className="font-medium">Costo:</span> {costo || "Sin especificar"} &nbsp;·&nbsp;
          <span className="font-medium">Duración:</span> {duracion || "Sin especificar"} &nbsp;·&nbsp;
          <span className="font-medium">Trámite:</span>{" "}
          {activoTexto === "Activo" ? "Disponible" : "No disponible"}
        </div>

        <Link
          to={`/tramites/${id}`}
          className="px-4 py-2 rounded-md bg-[#2957a4] text-white text-sm font-semibold hover:brightness-110"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
};

export default CardTramiteItem;
