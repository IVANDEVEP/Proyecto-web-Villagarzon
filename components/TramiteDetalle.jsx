
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { FaHome, FaCheckCircle, FaDownload, FaExternalLinkAlt } from "react-icons/fa";

const norm = (v) => (typeof v === "boolean" ? (v ? "Sí" : "No") : (v || ""));


const parseArchivo = (raw) => {
  if (!raw) return { id: null, url: "", name: "" };
  if (typeof raw === "number") return { id: raw, url: "", name: "" };
  if (typeof raw === "string") {
    try {
      const u = new URL(raw);
      const name = u.pathname.split("/").pop();
      return { id: null, url: raw, name };
    } catch {
      return { id: null, url: raw, name: "" };
    }
  }

  const id = raw.ID || raw.id || null;
  const url = raw.url || raw.source_url || "";
  const name = raw.filename || raw.title || raw.name || (url ? url.split("/").pop() : "");
  return { id, url, name };
};

const BadgeEstado = ({ estado = "" }) => {
  const est = (estado || "").toLowerCase();
  const cfg =
    est === "en línea"
      ? { text: "Disponible en línea", cls: "bg-green-100 text-green-700 border-green-600" }
      : est === "parcialmente en línea"
        ? { text: "Parcialmente en línea", cls: "bg-yellow-100 text-yellow-700 border-yellow-600" }
        : { text: "Solo presencial", cls: "bg-gray-100 text-gray-700 border-gray-400" };
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full border ${cfg.cls}`}>
      <FaCheckCircle className="opacity-80" />
      {cfg.text}
    </span>
  );
};

const Acordeon = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-lg font-bold text-gray-800">{title}</span>
        <span className={`transform transition ${open ? "rotate-180" : ""}`}>▾</span>
      </button>
      {open ? <div className="px-5 pb-5 prose max-w-none" dangerouslySetInnerHTML={{ __html: children }} /> : null}
    </div>
  );
};

export default function TramiteDetalle() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/tramite/${id}`)
      .then((r) => setData(r.data))
      .catch((e) => setError(e?.message || "Error cargando trámite"))
      .finally(() => setLoading(false));
  }, [id]);

  const acf = data?.acf || {};
  const archivo = useMemo(() => parseArchivo(acf.archivos), [acf.archivos]);
  const estado = norm(acf.estado);
  const costo = norm(acf.costo) || "Sin especificar";
  const duracion = norm(acf.duracion) || "Sin especificar";
  const dependencia = norm(acf.dependencia) || "Dependencia no especificada";
  const linkTramite = data?.link || "#";

  const [stickyTop, setStickyTop] = useState(96); // fallback 96px

  useEffect(() => {
    const calc = () => {
      let h = 0;

      const nodes = Array.from(document.querySelectorAll('header, nav, [data-fixed-header]'));
      nodes.forEach((el) => {
        const cs = window.getComputedStyle(el);
        if (cs.position === "fixed" && parseInt(cs.top || "0", 10) === 0) {
          h = Math.max(h, el.offsetHeight || 0);
        }
      });
      setStickyTop(h + 90); 
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);



  if (loading) return <div className="max-w-[1200px] mx-auto px-4 py-10">Cargando…</div>;
  if (error) return <div className="max-w-[1200px] mx-auto px-4 py-10 text-red-600">{error}</div>;
  if (!data) return null;

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-4 pt-6 md:pt-8 pb-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
          <Link to="/tramites" className="inline-flex items-center gap-2 hover:text-gray-800">
            <FaHome />
            Trámite
          </Link>
        </div>

        {/* Encabezado + acciones */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              {data?.acf?.titulo || data?.title?.rendered || "Trámite"}
            </h1>

            {/* Descripción principal */}
            {(acf.descripcion || data?.content?.rendered) ? (
              <p className="mt-6 text-xl leading-9 text-gray-800">
                {(acf.descripcion || "").replace(/<[^>]+>/g, "")}
              </p>
            ) : null}

            {/* Datos menores */}
            <div className="mt-6 text-gray-700 space-y-1">
              <div><span className="font-semibold">Dependencia:</span> {dependencia}</div>
            </div>
          </div>

          {/* Acciones derechas */}
          <div className="flex items-center gap-3">
            <BadgeEstado estado={estado} />
            {archivo.url ? (
              <a
                href={archivo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border bg-white hover:bg-gray-50 text-gray-800"
              >
                <FaDownload /> Descargar
              </a>
            ) : null}
          </div>
        </div>

        <hr className="mt-8 border-gray-200" />
      </section>

      {/* CTA Realizar Trámite */}
      <section className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center my-6">
          Realizar trámite en:
        </h2>
        <div className="flex justify-center">
          <a
            href={linkTramite}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-14 py-5 rounded-md bg-[#2957a4] hover:bg-[#0c3987] text-white text-xl font-semibold shadow"
          >
            En línea <FaExternalLinkAlt className="opacity-90" />
          </a>
        </div>
      </section>

      {/* CONTENIDO */}
      <main className="max-w-[1200px] mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Columna izquierda */}
        <div className="lg:col-span-8 space-y-10">
          {/* Requisitos */}
          <section>
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4">Requisitos</h3>
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: acf.requisitos || "<p>No especificado.</p>" }}
            />
          </section>

          {/* ¿Cómo realizo? */}
          <section>
            <h3 className="text-3xl font-extrabold text-gray-900 mb-4">¿Cómo realizo el trámite en línea?</h3>
            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: acf.realizacion || "<p>No especificado.</p>" }}
            />
          </section>

          {/* Acordeones */}
          <section className="space-y-4">
            <Acordeon title="Pago" defaultOpen={false}>
              {/* Contenido del acordeón Pago */}
              {(costo || "").toLowerCase().includes("sin costo")
                ? "<p>No aplica. Este trámite no tiene costo.</p>"
                : "<p>Este trámite tiene costo. Consulte la dependencia para el monto y formas de pago.</p>"
              }
            </Acordeon>
            <Acordeon title="Más información del trámite" defaultOpen={false}>
              {acf.mas_informacion || "<p>No hay información adicional.</p>"}
            </Acordeon>
          </section>
        </div>

        {/* Columna derecha*/}
        <aside className="lg:col-span-4">
          <div
            className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 sticky z-[5]"
            style={{ top: stickyTop }}
          >
            <div className="text-gray-500 text-sm">Tiempo de respuesta:</div>
            <div className="text-2xl font-extrabold text-gray-900 mb-4">{duracion}</div>

            <div className="text-gray-500 text-sm">Costo del trámite:</div>
            <div className="text-2xl font-extrabold text-gray-900 mb-6">
              {(costo || "Sin especificar").replace(/Monto.*|MXN.*/gi, "").trim()}
            </div>

            <a
              href={linkTramite}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-4 rounded-md bg-[#2957a4] hover:bg-[#0c3987] text-white text-lg font-bold shadow"
            >
              Iniciar trámite <FaExternalLinkAlt />
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}
