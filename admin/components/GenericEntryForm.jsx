
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  HiOutlinePhotograph,
  HiOutlinePaperClip,
  HiOutlineTag,
  HiOutlineCalendar,
  HiClock,
} from "react-icons/hi";

/**
 * Formulario genérico para crear/editar entradas de cualquier módulo.
 * Se controla por configuración (fieldsCfg):
 *  - categoryField      => nombre del campo ACF (p.ej. "tipo_norma")
 *  - categoryMultiple   => si true, muestra checkboxes; state = array
 *  - categoryLabel      => etiqueta visible
 *  - dateField          => nombre del campo ACF de fecha
 *  - fileField          => nombre del campo ACF de archivo
 *  - showImage          => si false, oculta el bloque de imagen
 */
export default function GenericEntryForm({
  itemExistente = null,
  onGuardado,
  onCancel,
  apiBase,
  apiUrl,
  categorias = [],
  headerTitle = "Publicación",
  fieldsCfg = {},
}) {
  const [token] = useState(localStorage.getItem("token"));

  const {
    categoryField = "categoria",
    categoryMultiple = false,
    categoryLabel = "Categoría",
    dateField = "fecha",
    fileField = "archivo",
    showImage = true,
  } = fieldsCfg;

  // Helpers fecha
  const toInputDate = (val) => {
    if (!val) return "";
    const s = String(val);
    if (/^\d{8}$/.test(s)) return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    return "";
  };
  const toAcfDate = (val) =>
    val && /^\d{4}-\d{2}-\d{2}$/.test(val) ? val.replace(/-/g, "") : val;

  const toArray = (v) => (Array.isArray(v) ? v : v ? [v] : []);

  // Estado del formulario
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    categoria: categoryMultiple ? [] : "null",
    fecha: "",
    imagenId: null,
    imagenUrl: "",
    archivoId: null,
    archivoNombre: "",
  });
  const [imagenFile, setImagenFile] = useState(null);
  const [archivoFile, setArchivoFile] = useState(null);
  const [programarAbierto, setProgramarAbierto] = useState(false);
  const [programarEn, setProgramarEn] = useState("");

  // Carga en edición
  useEffect(() => {
    if (!itemExistente) return;

    const rawCat = itemExistente.acf?.[categoryField];
    const rawFile = itemExistente.acf?.[fileField];

    setForm({
      titulo: itemExistente.acf?.titulo || itemExistente.title?.rendered || "",
      descripcion: itemExistente.acf?.descripcion || "",
      categoria: categoryMultiple ? toArray(rawCat) : (rawCat ?? "null"),
      fecha: toInputDate(itemExistente.acf?.[dateField] || ""),
      imagenId: itemExistente.acf?.imagen?.ID || itemExistente.acf?.imagen || null,
      imagenUrl:
        itemExistente._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
        itemExistente.acf?.imagen?.url ||
        "",
      archivoId: rawFile?.ID || rawFile || null,
      archivoNombre: rawFile?.filename || "",
    });
  }, [itemExistente, categoryField, dateField, fileField, categoryMultiple]);

  // Opciones de categorías (evita duplicados)
  const categoriasOpc = useMemo(() => {
    const set = new Set((categorias || []).map(String));
    (Array.isArray(form.categoria) ? form.categoria : [form.categoria]).forEach((c) =>
      c && set.add(String(c))
    );
    return Array.from(set);
  }, [categorias, form.categoria]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Toggle para checkboxes de categorías múltiples
  const toggleCategoria = (val) => {
    setForm((s) => {
      const set = new Set(s.categoria);
      set.has(val) ? set.delete(val) : set.add(val);
      return { ...s, categoria: Array.from(set) };
    });
  };

  // Carga de archivos
  const onImagen = (e) => {
    const f = e.target.files?.[0];
    setImagenFile(f || null);
    if (!f) return setForm((s) => ({ ...s, imagenUrl: "" }));
    const reader = new FileReader();
    reader.onload = (ev) => setForm((s) => ({ ...s, imagenUrl: ev.target.result }));
    reader.readAsDataURL(f);
  };
  const onArchivo = (e) => {
    const f = e.target.files?.[0];
    setArchivoFile(f || null);
    setForm((s) => ({ ...s, archivoNombre: f?.name || "" }));
  };

  const uploadMedia = async (file) => {
    const fd = new FormData();
    fd.append("file", file, file.name);
    fd.append("title", file.name);
    const res = await axios.post(`${apiBase}/media`, fd, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return { id: res.data.id, url: res.data.source_url };
  };

  const toWpLocalDate = (dtLocal) => {
    if (!dtLocal) return null;
    const d = new Date(dtLocal);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(
      d.getHours()
    )}:${p(d.getMinutes())}:00`;
  };

  const guardar = async ({ scheduled = false } = {}) => {
    try {
      let imagenId = form.imagenId;
      let archivoId = form.archivoId;
      if (imagenFile) imagenId = (await uploadMedia(imagenFile)).id;
      if (archivoFile) archivoId = (await uploadMedia(archivoFile)).id;

      // Construcción dinámica del objeto "fields" para ACF
      const fieldsPayload = {
        titulo: form.titulo,
        descripcion: form.descripcion,
        [categoryField]: categoryMultiple ? form.categoria : form.categoria,
        [dateField]: toAcfDate(form.fecha),
        ...(showImage ? { imagen: imagenId } : {}),
        [fileField]: archivoId,
      };

      const payload = {
        title: form.titulo,
        status: scheduled ? "future" : "publish",
        ...(scheduled && programarEn ? { date: toWpLocalDate(programarEn) } : {}),
        fields: fieldsPayload,
      };

      const res = itemExistente
        ? await axios.post(`${apiUrl}/${itemExistente.id}`, payload, {
            headers: { Authorization: `Bearer ${token}` },
          })
        : await axios.post(apiUrl, payload, {
            headers: { Authorization: `Bearer ${token}` },
          });

      if (res.status === 200 || res.status === 201) {
        alert(
          scheduled
            ? "Publicación programada"
            : itemExistente
            ? "Contenido actualizado"
            : "Contenido creado"
        );
        onGuardado && onGuardado();
      }
    } catch (err) {
      console.error("Error guardando:", err?.response?.status, err?.response?.data || err);
      alert(`No se pudo guardar.\n${err?.response?.data?.message || "Revisa la consola."}`);
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-5 text-white">
        <h2 className="text-xl md:text-2xl font-bold">
          {itemExistente ? `Editar ${headerTitle.toLowerCase()}` : `Nueva ${headerTitle.toLowerCase()}`}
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

            <div className="rounded-xl border border-gray-200 p-5">
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                name="descripcion"
                value={form.descripcion}
                onChange={handle}
                rows={8}
                required
                className="w-full p-3 border rounded-lg"
              />
            </div>

            {/* Imagen (opcional según módulo) */}
            {showImage && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl border-2 border-dashed border-gray-300 p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <HiOutlinePhotograph className="text-2xl text-indigo-600" />
                    <div className="font-semibold">Imagen</div>
                  </div>
                  <input id="imagenInput" type="file" accept="image/*" onChange={onImagen} className="hidden" />
                  <label
                    htmlFor="imagenInput"
                    className="inline-flex px-4 py-2 rounded-lg border text-sm hover:bg-gray-50 cursor-pointer"
                  >
                    Seleccionar imagen
                  </label>
                  {form.imagenUrl && (
                    <img src={form.imagenUrl} alt="preview" className="mt-4 w-full rounded-lg border" />
                  )}
                </div>

                {/* Archivo */}
                <div className="rounded-xl border-2 border-dashed border-gray-300 p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <HiOutlinePaperClip className="text-2xl text-indigo-600" />
                    <div className="font-semibold">Archivo (opcional)</div>
                  </div>
                  <input id="archivoInput" type="file" onChange={onArchivo} className="hidden" />
                  <label
                    htmlFor="archivoInput"
                    className="inline-flex px-4 py-2 rounded-lg border text-sm hover:bg-gray-50 cursor-pointer"
                  >
                    Seleccionar archivo
                  </label>
                  {form.archivoNombre && (
                    <div className="mt-3 text-sm">
                      Archivo: <strong>{form.archivoNombre}</strong>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Si no hay imagen en el módulo, mostramos solo el bloque de archivo */}
            {!showImage && (
              <div className="rounded-xl border-2 border-dashed border-gray-300 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <HiOutlinePaperClip className="text-2xl text-indigo-600" />
                  <div className="font-semibold">Archivo (opcional)</div>
                </div>
                <input id="archivoInput" type="file" onChange={onArchivo} className="hidden" />
                <label
                  htmlFor="archivoInput"
                  className="inline-flex px-4 py-2 rounded-lg border text-sm hover:bg-gray-50 cursor-pointer"
                >
                  Seleccionar archivo
                </label>
                {form.archivoNombre && (
                  <div className="mt-3 text-sm">
                    Archivo: <strong>{form.archivoNombre}</strong>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Columna lateral */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-gray-200 p-5">
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineTag className="text-xl text-indigo-600" />
                <div className="font-semibold">Metadatos</div>
              </div>

              {/* Categorías */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                {categoryLabel}
              </label>

              {categoryMultiple ? (
                <div className="grid grid-cols-1 gap-2 max-h-56 overflow-auto pr-1 mb-4">
                  {categoriasOpc.map((c) => (
                    <label key={c} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={form.categoria.includes(c)}
                        onChange={() => toggleCategoria(c)}
                        className="w-4 h-4 rounded border-gray-400"
                      />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <select
                  name="categoria"
                  value={form.categoria}
                  onChange={handle}
                  className="w-full p-3 border rounded-lg mb-4"
                >
                  {categoriasOpc.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              )}

              {/* Fecha */}
              <label className="block text-xs uppercase font-bold italic text-gray-700 mb-2">
                Fecha
              </label>
              <div className="flex items-center gap-2">
                <HiOutlineCalendar className="text-gray-500" />
                <input
                  type="date"
                  name="fecha"
                  value={form.fecha}
                  onChange={handle}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            </div>

            {/* Programación */}
            <div className="rounded-xl border border-gray-200 p-5">
              <button
                type="button"
                onClick={() => setProgramarAbierto((v) => !v)}
                className="w-full flex items-center justify-between px-4 py-2 rounded-lg border hover:bg-gray-50"
              >
                <span className="flex items-center gap-2">
                  <HiClock /> Programar publicación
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
            className="md:w-auto w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-5 rounded-lg shadow font-semibold"
          >
            Publicar ahora
          </button>
          <button
            type="button"
            onClick={() => guardar({ scheduled: true })}
            disabled={!programarEn}
            className="md:w-auto w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 px-5 rounded-lg shadow font-semibold"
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
