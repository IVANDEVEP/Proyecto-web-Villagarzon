import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import TramiteForm from "../components/TramiteForm";

const API_URL =
  "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/tramite";


const DEPENDENCIAS_FIJAS = [
  "NULO",
  "SECRETARÍA DE DESARROLLO RURAL Y MEDIO AMBIENTE",
  "SECRETARÍA DE SALUD",
  "SECRETARÍA DE HACIENDA",
  "SECRETARÍA DE GOBIERN0",
  "SECRETARÍA DE PLANEACIÓN E INFRAESTRUCTURA",
];

const ESTADOS = ["En línea", "Parcialmente en línea", "Presencial", "Sin especificar"];
const COSTOS = ["Trámite sin costo", "Trámite con costo"];
const ACTIVOS = ["Activos", "Inactivos"];

const AdminTramites = () => {
  const [tramites, setTramites] = useState([]);
  const [token] = useState(localStorage.getItem("token"));

  // UI
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tramiteEditando, setTramiteEditando] = useState(null);

  // Filtros / búsqueda / orden
  const [q, setQ] = useState("");
  const [fDependencia, setFDependencia] = useState("TODAS");
  const [fEstado, setFEstado] = useState("TODOS");
  const [fCosto, setFCosto] = useState("TODOS");
  const [fActivo, setFActivo] = useState("TODOS");
  const [sortBy, setSortBy] = useState("id"); // id | titulo | dependencia
  const [sortDir, setSortDir] = useState("desc"); // asc | desc

  // Paginación
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin";
  };


  const fetchTramites = async () => {
    try {
      const first = await axios.get(`${API_URL}?per_page=100&page=1`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const totalPages = parseInt(first.headers["x-wp-totalpages"] || "1", 10);
      let all = first.data;

      if (totalPages > 1) {
        const requests = [];
        for (let p = 2; p <= totalPages; p++) {
          requests.push(
            axios.get(`${API_URL}?per_page=100&page=${p}`, {
              headers: { Authorization: `Bearer ${token}` },
            })
          );
        }
        const rest = await Promise.all(requests);
        rest.forEach((r) => (all = all.concat(r.data)));
      }

      setTramites(all);
    } catch (error) {
      console.error("Error al obtener trámites", error);
    }
  };


  useEffect(() => {
    const validarToken = async () => {
      try {
        await axios.get(
          "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/users/me",
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (error) {
        logout();
      }
    };
    validarToken();
    fetchTramites();

  }, []);

  const deleteTramite = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar este trámite?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTramites();
    } catch (error) {
      console.error("Error al eliminar trámite", error);
    }
  };


  const filtrados = useMemo(() => {
    const text = q.trim().toLowerCase();

    let list = tramites.filter((t) => {
      const titulo = (t.title?.rendered || "").toLowerCase();
      const desc = (t.acf?.descripcion || "").toLowerCase();
      const dep = t.acf?.dependencia || "NULO";
      const est = t.acf?.estado || "";
      const cos = t.acf?.costo || "";
      const act = t.acf?.activo || "";

      const matchTexto =
        !text ||
        titulo.includes(text) ||
        desc.includes(text) ||
        String(t.id).includes(text);

      const matchDep = fDependencia === "TODAS" || dep === fDependencia;
      const matchEst = fEstado === "TODOS" || est === fEstado;
      const matchCos = fCosto === "TODOS" || cos === fCosto;
      const matchAct = fActivo === "TODOS" || act === fActivo;

      return matchTexto && matchDep && matchEst && matchCos && matchAct;
    });


    list.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortBy === "id") {
        return (a.id - b.id) * dir;
      }
      if (sortBy === "titulo") {
        const A = (a.title?.rendered || "").toLowerCase();
        const B = (b.title?.rendered || "").toLowerCase();
        return (A > B ? 1 : A < B ? -1 : 0) * dir;
      }
      if (sortBy === "dependencia") {
        const A = (a.acf?.dependencia || "").toLowerCase();
        const B = (b.acf?.dependencia || "").toLowerCase();
        return (A > B ? 1 : A < B ? -1 : 0) * dir;
      }
      return 0;
    });

    return list;
  }, [
    tramites,
    q,
    fDependencia,
    fEstado,
    fCosto,
    fActivo,
    sortBy,
    sortDir,
  ]);

  const total = filtrados.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const pagina = filtrados.slice(start, end);

  const resetFiltros = () => {
    setQ("");
    setFDependencia("TODAS");
    setFEstado("TODOS");
    setFCosto("TODOS");
    setFActivo("TODOS");
    setPage(1);
  };

  const toggleSort = (key) => {
    if (sortBy === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(key);
      setSortDir("asc");
    }
  };

  const badgeEstado = (est) => {
    const map = {
      "En línea": "bg-blue-600",
      "Parcialmente en línea": "bg-yellow-600",
      Presencial: "bg-gray-600",
      "Sin especificar": "bg-slate-500",
    };
    return (
      <span className={`text-white text-xs px-2 py-1 rounded ${map[est] || "bg-slate-500"}`}>
        {est || "—"}
      </span>
    );
  };

  const badgeActivo = (act) => {
    const map = { Activos: "bg-green-600", Inactivos: "bg-red-600" };
    return (
      <span className={`text-white text-xs px-2 py-1 rounded ${map[act] || "bg-slate-500"}`}>
        {act || "—"}
      </span>
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          📝 Panel de Administración de Trámites
        </h1>
        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow"
        >
          Cerrar sesión
        </button>
      </div>


      <button
        onClick={() => {
          setMostrarFormulario(!mostrarFormulario);
          setTramiteEditando(null);
        }}
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded mb-6 shadow"
      >
        {mostrarFormulario ? "Cancelar" : "+ Nuevo Trámite"}
      </button>

      {/* Formulario */}
      {mostrarFormulario && (
        <TramiteForm
          tramiteExistente={tramiteEditando}
          onTramiteCreado={() => {
            setMostrarFormulario(false);
            setTramiteEditando(null);
            fetchTramites();
          }}
          onCancel={() => {
            setMostrarFormulario(false);
            setTramiteEditando(null);
          }}
        />
      )}

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div>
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
              Dependencia
            </label>
            <select
              value={fDependencia}
              onChange={(e) => {
                setFDependencia(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            >
              <option value="TODAS">Todas</option>
              {DEPENDENCIAS_FIJAS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Estado
            </label>
            <select
              value={fEstado}
              onChange={(e) => {
                setFEstado(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            >
              <option value="TODOS">Todos</option>
              {ESTADOS.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Costo
            </label>
            <select
              value={fCosto}
              onChange={(e) => {
                setFCosto(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            >
              <option value="TODOS">Todos</option>
              {COSTOS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Activo
            </label>
            <select
              value={fActivo}
              onChange={(e) => {
                setFActivo(e.target.value);
                setPage(1);
              }}
              className="w-full p-2 border rounded"
            >
              <option value="TODOS">Todos</option>
              {ACTIVOS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={resetFiltros}
            className="text-sm px-3 py-2 rounded border hover:bg-gray-50"
          >
            Limpiar filtros
          </button>

          <div className="ml-auto flex items-center gap-2">
            <label className="text-xs text-gray-600">Por página</label>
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

      {/* Tabla */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full">
          <thead className="bg-green-100 sticky top-0 z-10">
            <tr>
              <th
                className="text-left p-4 font-semibold text-gray-700 cursor-pointer select-none"
                onClick={() => toggleSort("id")}
                title="Ordenar por ID"
              >
                ID {sortBy === "id" ? (sortDir === "asc" ? "▲" : "▼") : ""}
              </th>
              <th
                className="text-left p-4 font-semibold text-gray-700 cursor-pointer select-none"
                onClick={() => toggleSort("titulo")}
                title="Ordenar por Título"
              >
                Título {sortBy === "titulo" ? (sortDir === "asc" ? "▲" : "▼") : ""}
              </th>
              <th
                className="text-left p-4 font-semibold text-gray-700 cursor-pointer select-none"
                onClick={() => toggleSort("dependencia")}
                title="Ordenar por Dependencia"
              >
                Dependencia{" "}
                {sortBy === "dependencia" ? (sortDir === "asc" ? "▲" : "▼") : ""}
              </th>
              <th className="text-left p-4 font-semibold text-gray-700">Estado</th>
              <th className="text-left p-4 font-semibold text-gray-700">Activo</th>
              <th className="text-left p-4 font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pagina.map((tramite) => (
              <tr key={tramite.id} className="border-t hover:bg-gray-50 transition">
                <td className="p-4">{tramite.id}</td>
                <td className="p-4">{tramite.title?.rendered}</td>
                <td className="p-4">{tramite.acf?.dependencia || "—"}</td>
                <td className="p-4">{badgeEstado(tramite.acf?.estado)}</td>
                <td className="p-4">{badgeActivo(tramite.acf?.activo)}</td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => {
                      setTramiteEditando(tramite);
                      setMostrarFormulario(true);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => deleteTramite(tramite.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}

            {pagina.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No hay resultados con los filtros aplicados.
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
          <strong>
            {total === 0 ? 0 : start + 1}–{Math.min(end, total)}
          </strong>{" "}
          de <strong>{total}</strong> trámites
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded border disabled:opacity-40"
          >
            ◀ Anterior
          </button>
          <span className="text-sm">
            Página <strong>{currentPage}</strong> de <strong>{totalPages}</strong>
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded border disabled:opacity-40"
          >
            Siguiente ▶
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminTramites;
