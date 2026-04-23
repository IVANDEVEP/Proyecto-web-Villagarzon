
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import GenericEntryForm from "./GenericEntryForm";
import { API_BASE, DEFAULT_PAGE_SIZE } from "../config/modules.config";


const normDate = (val) => {
  if (!val) return "";
  const s = String(val).trim();
  if (/^\d{8}$/.test(s)) return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  return "";
};

const isNullish = (v) =>
  v == null || String(v).trim() === "" || String(v).toLowerCase() === "null";

const toArray = (v) => (Array.isArray(v) ? v : isNullish(v) ? [] : [v]);

export default function AdminModule({ module }) {
  const [token] = useState(localStorage.getItem("token"));
  const API_URL = `${API_BASE}/${module.cptSlug}`;

  // Config dinámica de campos
  const cf = module.fields?.categoryField || "categoria";
  const df = module.fields?.dateField || "fecha";
  const catLabel = module.fields?.categoryLabel || "Categoría";

  // Estado
  const [items, setItems] = useState([]);
  const [mostrandoForm, setMostrandoForm] = useState(false);
  const [editando, setEditando] = useState(null);

  // Filtros
  const [q, setQ] = useState("");
  const [fCategoria, setFCategoria] = useState("TODAS");
  const [fAnio, setFAnio] = useState("TODOS");
  const [fDesde, setFDesde] = useState("");
  const [fHasta, setFHasta] = useState("");

  // Paginación
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin";
  };

  // Auth + carga
  useEffect(() => {
    (async () => {
      try {
        await axios.get(`${API_BASE}/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        logout();
        return;
      }
      fetchAll();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module.key]);

  const fetchAll = async () => {
    try {
      const first = await axios.get(`${API_URL}?per_page=100&page=1&_embed`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const totalPages = parseInt(first.headers["x-wp-totalpages"] || "1", 10);
      let all = first.data;
      if (totalPages > 1) {
        const reqs = [];
        for (let p = 2; p <= totalPages; p++) {
          reqs.push(
            axios.get(`${API_URL}?per_page=100&page=${p}&_embed`, {
              headers: { Authorization: `Bearer ${token}` },
            })
          );
        }
        const rest = await Promise.all(reqs);
        rest.forEach((r) => (all = all.concat(r.data)));
      }
      setItems(all);
    } catch (e) {
      console.error(`Error obteniendo ${module.title}`, e);
    }
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar este contenido?")) return;
    try {
      await axios.delete(`${API_URL}/${id}?force=true`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchAll();
    } catch (e) {
      console.error("Error al eliminar", e);
    }
  };

  // Derivados (filtros)
  const filtrados = useMemo(() => {
    const text = q.trim().toLowerCase();
    return items.filter((it) => {
      const t = (it.title?.rendered || it.acf?.titulo || "").toLowerCase();
      const d = (it.acf?.descripcion || "").toLowerCase();
      const catArr = toArray(it.acf?.[cf]);
      const iso = normDate(it.acf?.[df]);

      const matchTexto =
        !text || t.includes(text) || d.includes(text) || String(it.id).includes(text);

      const matchCat =
        fCategoria === "TODAS" || catArr.includes(fCategoria);

      const anio = iso ? iso.slice(0, 4) : "";
      const matchAnio = fAnio === "TODOS" || anio === fAnio;

      const matchDesde = !fDesde || (iso && iso >= fDesde);
      const matchHasta = !fHasta || (iso && iso <= fHasta);

      return matchTexto && matchCat && matchAnio && matchDesde && matchHasta;
    });
  }, [items, q, fCategoria, fAnio, fDesde, fHasta, cf, df]);

  // Paginación
  const total = filtrados.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * pageSize;
  const end = start + pageSize;
  const pagina = filtrados.slice(start, end);

  // Años para el filtro
  const anios = useMemo(() => {
    const set = new Set();
    items.forEach((it) => {
      const iso = normDate(it.acf?.[df]);
      if (iso) set.add(iso.slice(0, 4));
    });
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [items, df]);

  const accent = module.ui?.color || "indigo";

  const fmtCat = (raw) => {
    const arr = toArray(raw);
    return arr.length ? arr.join(", ") : "—";
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{module.title}</h1>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow"
        >
          Cerrar sesión
        </button>
      </div>

      {/* Botón nuevo */}
      <button
        onClick={() => {
          setMostrandoForm(!mostrandoForm);
          setEditando(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`bg-${accent}-600 hover:bg-${accent}-700 text-white px-5 py-2 rounded mb-6 shadow`}
      >
        {mostrandoForm ? "Cancelar" : "+ Nueva publicación"}
      </button>

      {/* Formulario genérico */}
      {mostrandoForm && (
        <GenericEntryForm
          itemExistente={editando}
          onGuardado={() => {
            setMostrandoForm(false);
            setEditando(null);
            fetchAll();
          }}
          onCancel={() => {
            setMostrandoForm(false);
            setEditando(null);
          }}
          apiBase={API_BASE}
          apiUrl={API_URL}
          categorias={module.categories}
          headerTitle={module.title}
          fieldsCfg={module.fields} 
        />
      )}

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-4">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Buscar
            </label>
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              placeholder="ID, título, descripción…"
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              {catLabel}
            </label>
            <select
              value={fCategoria}
              onChange={(e) => {
                setFCategoria(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            >
              <option value="TODAS">Todas</option>
              {module.categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Año
            </label>
            <select
              value={fAnio}
              onChange={(e) => {
                setFAnio(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            >
              <option value="TODOS">Todos</option>
              {anios.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Desde
            </label>
            <input
              type="date"
              value={fDesde}
              onChange={(e) => {
                setFDesde(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Hasta
            </label>
            <input
              type="date"
              value={fHasta}
              onChange={(e) => {
                setFHasta(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            />
          </div>

          <div className="flex items-end">
            <div className="ml-auto">
              <label className="text-xs text-gray-600 mr-2">Por página</label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="p-1 border rounded"
              >
                {[10, 25, 50].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full">
          <thead className="bg-indigo-100 sticky top-0 z-10">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-700">ID</th>
              <th className="text-left p-4 font-semibold text-gray-700">Título</th>
              <th className="text-left p-4 font-semibold text-gray-700">{catLabel}</th>
              <th className="text-left p-4 font-semibold text-gray-700">Fecha</th>
              <th className="text-left p-4 font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pagina.map((it) => (
              <tr key={it.id} className="border-t hover:bg-gray-50 transition">
                <td className="p-4">{it.id}</td>
                <td className="p-4">
                  {it.acf?.titulo || it.title?.rendered || "—"}
                </td>
                <td className="p-4">{fmtCat(it.acf?.[cf])}</td>
                <td className="p-4">{normDate(it.acf?.[df]) || "—"}</td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => {
                      setEditando(it);
                      setMostrandoForm(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => eliminar(it.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {pagina.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No hay resultados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">
          Mostrando{" "}
          <strong>{total === 0 ? 0 : start + 1}–{Math.min(end, total)}</strong>{" "}
          de <strong>{total}</strong> registros
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={current === 1}
            className="px-3 py-2 rounded border disabled:opacity-40"
          >
            ◀
          </button>
          <span className="text-sm">
            Página <strong>{current}</strong> de <strong>{totalPages}</strong>
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={current === totalPages}
            className="px-3 py-2 rounded border disabled:opacity-40"
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
}
