
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


const WP_BASE = "http://localhost:8012/villagarzon-wordpress";
const API_URL = `${WP_BASE}/wp-json/pqrs/v1/submissions`;

const ESTADOS = ["recibido", "en_tramite", "respondido", "cerrado", "requiere_informacion"];
const SECRETARIAS = [
  "SECRETARÍA DE DESARROLLO RURAL Y MEDIO AMBIENTE",
  "SECRETARÍA DE SALUD",
  "SECRETARÍA DE HACIENDA",
  "SECRETARÍA DE GOBIERNO",
  "SECRETARÍA DE PLANEACIÓN E INFRAESTRUCTURA",
];

export default function AdminPQRS() {
  const [token] = useState(localStorage.getItem("token"));
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  // filtros UI
  const [q, setQ] = useState("");
  const [fEstado, setFEstado] = useState("TODOS");
  const [fSecretaria, setFSecretaria] = useState("TODAS");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin";
  };

  const fetchPQRS = async () => {
    setLoading(true);
    try {
      // Validación del token (mismo patrón que AdminTramites)
      await axios.get(`${WP_BASE}/wp-json/wp/v2/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          status: fEstado === "TODOS" ? "" : fEstado,
          secretaria: fSecretaria === "TODAS" ? "" : fSecretaria,
        },
      });

      setRows(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      console.error("Error cargando PQRS", e);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPQRS();

  }, [fEstado, fSecretaria]);

  const filtrados = useMemo(() => {
    const text = q.trim().toLowerCase();
    return rows.filter((r) => {
      const nombre = `${r.primer_nombre || ""} ${r.primer_apellido || ""}`.toLowerCase();
      const rad = (r.radicado || "").toLowerCase();
      const doc = (r.documento || "").toLowerCase();
      return !text || nombre.includes(text) || rad.includes(text) || doc.includes(text);
    });
  }, [rows, q]);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">📬 Administración de PQRS</h1>
        <button onClick={logout} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
          Cerrar sesión
        </button>
      </div>


      <div className="bg-white rounded-lg shadow p-4 mb-4 grid md:grid-cols-4 gap-3">
        <div>
          <label className="block text-xs font-semibold mb-1">Buscar</label>
          <input value={q} onChange={(e)=>setQ(e.target.value)}
                 placeholder="Radicado, Doc, Nombre…"
                 className="w-full p-2 border rounded"/>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Estado</label>
          <select value={fEstado} onChange={(e)=>setFEstado(e.target.value)} className="w-full p-2 border rounded">
            <option value="TODOS">Todos</option>
            {ESTADOS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Secretaría</label>
          <select value={fSecretaria} onChange={(e)=>setFSecretaria(e.target.value)} className="w-full p-2 border rounded">
            <option value="TODAS">Todas</option>
            {SECRETARIAS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>


      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="w-full">
          <thead className="bg-green-100">
            <tr>
              <th className="text-left p-3">Radicado</th>
              <th className="text-left p-3">Fecha</th>
              <th className="text-left p-3">Secretaría</th>
              <th className="text-left p-3">Solicitante</th>
              <th className="text-left p-3">Estado</th>
              <th className="text-left p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="p-4" colSpan={6}>Cargando…</td></tr>
            ) : filtrados.length === 0 ? (
              <tr><td className="p-6 text-center text-gray-500" colSpan={6}>Sin resultados</td></tr>
            ) : (
              filtrados.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="p-3 font-mono">{r.radicado}</td>
                  <td className="p-3">{new Date(r.created_at).toLocaleString()}</td>
                  <td className="p-3">{r.secretaria || "—"}</td>
                  <td className="p-3">{r.primer_nombre} {r.primer_apellido}</td>
                  <td className="p-3"><span className="text-xs px-2 py-1 rounded bg-slate-700 text-white">{r.status}</span></td>
                  <td className="p-3">
                    <Link className="text-green-700 hover:underline" to={`/admin/pqrs/${r.id}`}>Ver</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
