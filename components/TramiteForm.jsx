
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import MiniEditor from "./MiniEditor";
import { HiOutlineTag, HiOutlineClock, HiOutlinePaperClip } from "react-icons/hi";

// API base
const WP_BASE = "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2";
const API_BASE = `${WP_BASE}/tramite`;


const DEPENDENCIAS_FIJAS = [
  "NULO",
  "SECRETARÍA DE DESARROLLO RURAL Y MEDIO AMBIENTE",
  "SECRETARÍA DE SALUD",
  "SECRETARÍA DE HACIENDA",
  "SECRETARÍA DE GOBIERN0",
  "SECRETARÍA DE PLANEACIÓN E INFRAESTRUCTURA",
];

export default function TramiteForm({
  tramiteExistente = null,
  onTramiteCreado,
  onCancel,
}) {
  const [token] = useState(localStorage.getItem("token"));

  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    dependencia: "NULO",
    estado: "En línea",
    costo: "Trámite sin costo",
    duracion: "",
    activo: "Activos",
    requisitos: "",       // HTML
    realizacion: "",      // HTML
    mas_informacion: "",  // HTML

    archivoId: null,        // ID adjunto WP
    archivoNombre: "",      // nombre para UI
    archivoUrl: "",         // enlace
  });

  const [archivoFile, setArchivoFile] = useState(null); 

  const [programarAbierto, setProgramarAbierto] = useState(false);
  const [programarEn, setProgramarEn] = useState("");

  // Helpers
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toWpLocalDate = (dtLocal) => {
    if (!dtLocal) return null;
    const d = new Date(dtLocal);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(
      d.getHours()
    )}:${p(d.getMinutes())}:00`;
  };

  const getFilenameFromUrl = (url) => {
    try {
      const u = new URL(url);
      const parts = u.pathname.split("/");
      return parts[parts.length - 1] || "";
    } catch {
      return "";
    }
  };

  const uploadMedia = async (file) => {
    const fd = new FormData();
    fd.append("file", file, file.name);
    fd.append("title", file.name);
    const res = await axios.post(`${WP_BASE}/media`, fd, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { id: res.data.id, url: res.data.source_url, filename: res.data.title?.rendered || file.name };
  };


  useEffect(() => {
    if (!tramiteExistente) return;

    const rawArchivo = tramiteExistente.acf?.archivos;
    const archivoId =
      (rawArchivo && (rawArchivo.ID || rawArchivo.id)) ||
      (typeof rawArchivo === "number" ? rawArchivo : null);
    const archivoUrl =
      (rawArchivo && (rawArchivo.url || rawArchivo.source_url)) ||
      (typeof rawArchivo === "string" ? rawArchivo : "");
    const archivoNombre =
      (rawArchivo && (rawArchivo.filename || rawArchivo.title || rawArchivo.name)) ||
      (archivoUrl ? getFilenameFromUrl(archivoUrl) : "");

    setForm((s) => ({
      ...s,
      titulo: tramiteExistente.title?.rendered || "",
      descripcion: tramiteExistente.acf?.descripcion || "",
      dependencia: tramiteExistente.acf?.dependencia || "NULO",
      estado: tramiteExistente.acf?.estado || "En línea",
      costo: tramiteExistente.acf?.costo || "Trámite sin costo",
      duracion: tramiteExistente.acf?.duracion || "",
      activo: tramiteExistente.acf?.activo || "Activos",
      requisitos: tramiteExistente.acf?.requisitos || "",
      realizacion: tramiteExistente.acf?.realizacion || "",
      mas_informacion: tramiteExistente.acf?.mas_informacion || "",

      archivoId,
      archivoUrl,
      archivoNombre,
    }));
  }, [tramiteExistente]);


  const dependenciasOpc = useMemo(() => {
    const set = new Set(DEPENDENCIAS_FIJAS);
    if (form.dependencia && !set.has(form.dependencia)) set.add(form.dependencia);
    return Array.from(set);
  }, [form.dependencia]);


  const onArchivo = (e) => {
    const f = e.target.files?.[0] || null;
    setArchivoFile(f);
    setForm((s) => ({
      ...s,
      archivoNombre: f?.name || s.archivoNombre || "",
      archivoUrl: s.archivoUrl,
    }));
  };


  const limpiarArchivo = () => {
    setArchivoFile(null);
    setForm((s) => ({ ...s, archivoId: null, archivoNombre: "", archivoUrl: "" }));
  };

  const guardar = async ({ scheduled = false } = {}) => {
    try {

      let archivoId = form.archivoId;
      if (archivoFile) {
        const up = await uploadMedia(archivoFile);
        archivoId = up.id;
      }

      const payload = {
        title: form.titulo,
        status: scheduled ? "future" : "publish",
        ...(scheduled && programarEn ? { date: toWpLocalDate(programarEn) } : {}),
        fields: {
          descripcion: form.descripcion,
          estado: form.estado,
          costo: form.costo,
          duracion: form.duracion,
          activo: form.activo,
          dependencia: form.dependencia,
          requisitos: form.requisitos,
          realizacion: form.realizacion,
          mas_informacion: form.mas_informacion,
          archivos: archivoId || undefined,
        },
      };

      const res = tramiteExistente
        ? await axios.post(`${API_BASE}/${tramiteExistente.id}`, payload, {
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          })
        : await axios.post(API_BASE, payload, {
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          });

      if (res.status === 200 || res.status === 201) {
        alert(tramiteExistente ? "Trámite actualizado" : "Trámite creado");
        onTramiteCreado && onTramiteCreado();
      }
    } catch (err) {
      console.error("Error guardando trámite", err?.response?.data || err);
      alert("No se pudo guardar el trámite");
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
      {/* Header degradado */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 px-6 py-5 text-white">
        <h2 className="text-xl md:text-2xl font-bold">
          {tramiteExistente ? "Editar trámite" : "Nuevo trámite"}
        </h2>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          guardar({ scheduled: false });
        }}
        className="bg-white p-6"
      >
        <div className="grid grid-cols-12 gap-6">
          {/* Columna principal */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            {/* Título */}
            <div className="rounded-xl border border-gray-200 p-5">
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Título
              </label>
              <input
                name="titulo"
                value={form.titulo}
                onChange={handle}
                required
                className="w-full p-3 border rounded-lg"
              />
            </div>

            {/* Descripción */}
            <div className="rounded-xl border border-gray-200 p-5">
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Descripción (resumen)
              </label>
              <textarea
                name="descripcion"
                value={form.descripcion}
                onChange={handle}
                rows={5}
                className="w-full p-3 border rounded-lg"
              />
            </div>

            {/* WYSIWYG: Requisitos */}
            <MiniEditor
              label="Requisitos"
              value={form.requisitos}
              onChange={(html) => setForm((s) => ({ ...s, requisitos: html }))}
            />

            {/* WYSIWYG: Realización */}
            <MiniEditor
              label="¿Cómo se realiza?"
              value={form.realizacion}
              onChange={(html) => setForm((s) => ({ ...s, realizacion: html }))}
            />

            {/* WYSIWYG: Más información */}
            <MiniEditor
              label="Más información"
              value={form.mas_informacion}
              onChange={(html) => setForm((s) => ({ ...s, mas_informacion: html }))}
            />

            {/* Nuevo bloque: archivo adjunto */}
            <div className="rounded-xl border-2 border-dashed border-gray-300 p-5">
              <div className="flex items-center gap-3 mb-3">
                <HiOutlinePaperClip className="text-2xl text-emerald-600" />
                <div className="font-semibold">Archivo adjunto (opcional)</div>
              </div>

              <input id="archivoInput" type="file" onChange={onArchivo} className="hidden" />
              <label
                htmlFor="archivoInput"
                className="inline-flex px-4 py-2 rounded-lg border text-sm hover:bg-gray-50 cursor-pointer"
              >
                Seleccionar archivo
              </label>

              {/* Estado actual */}
              {(form.archivoNombre || form.archivoUrl) && (
                <div className="mt-3 text-sm flex items-center gap-3 flex-wrap">
                  <span>
                    Archivo: <strong>{form.archivoNombre || getFilenameFromUrl(form.archivoUrl)}</strong>
                  </span>
                  {form.archivoUrl ? (
                    <a
                      href={form.archivoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:underline"
                    >
                      Ver actual
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={limpiarArchivo}
                    className="px-3 py-1 rounded border text-xs hover:bg-gray-50"
                  >
                    Quitar archivo
                  </button>
                </div>
              )}
              {!form.archivoNombre && !form.archivoUrl && (
                <p className="text-sm text-gray-500 mt-2">Ningún archivo seleccionado.</p>
              )}
            </div>
          </div>

          {/* Columna lateral (Metadatos) */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineTag className="text-xl text-emerald-600" />
                <div className="font-semibold">Metadatos</div>
              </div>

              {/* Dependencia */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Dependencia
              </label>
              <select
                name="dependencia"
                value={form.dependencia}
                onChange={handle}
                className="w-full p-3 border rounded-lg mb-4"
              >
                {dependenciasOpc.map((dep) => (
                  <option key={dep} value={dep}>{dep}</option>
                ))}
              </select>

              {/* Estado */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Estado
              </label>
              <select
                name="estado"
                value={form.estado}
                onChange={handle}
                className="w-full p-3 border rounded-lg mb-4"
              >
                <option>En línea</option>
                <option>Parcialmente en línea</option>
                <option>Presencial</option>
                <option>Sin especificar</option>
              </select>

              {/* Costo */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Costo
              </label>
              <select
                name="costo"
                value={form.costo}
                onChange={handle}
                className="w-full p-3 border rounded-lg mb-4"
              >
                <option>Trámite sin costo</option>
                <option>Trámite con costo</option>
              </select>

              {/* Duración */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Duración
              </label>
              <input
                name="duracion"
                value={form.duracion}
                onChange={handle}
                className="w-full p-3 border rounded-lg mb-4"
                placeholder="p. ej. 15 días hábiles"
              />

              {/* Activo */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Activo
              </label>
              <select
                name="activo"
                value={form.activo}
                onChange={handle}
                className="w-full p-3 border rounded-lg"
              >
                <option>Activos</option>
                <option>Inactivos</option>
              </select>
            </div>

            {/* Programar publicación (opcional) */}
            <div className="rounded-xl border border-gray-200 p-5">
              <button
                type="button"
                onClick={() => setProgramarAbierto((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-2 rounded-lg border hover:bg-gray-50"
              >
                <span className="flex items-center gap-2">
                  <HiOutlineClock /> Programar publicación
                </span>
                <span className="text-sm text-gray-500">
                  {programarAbierto ? "Ocultar" : "Opcional"}
                </span>
              </button>

              {programarAbierto && (
                <div className="mt-4">
                  <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                    Fecha y hora
                  </label>
                  <input
                    type="datetime-local"
                    value={programarEn}
                    onChange={(e) => setProgramarEn(e.target.value)}
                    className="w-full p-3 border rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <button
            type="submit"
            className="md:w-auto w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-5 rounded-lg shadow font-semibold"
          >
            Publicar ahora
          </button>
          <button
            type="button"
            onClick={() => guardar({ scheduled: true })}
            disabled={!programarEn}
            className="md:w-auto w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-3 px-5 rounded-lg shadow font-semibold"
          >
            Programar
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="md:ml-auto md:w-auto w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-5 rounded-lg font-semibold"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
