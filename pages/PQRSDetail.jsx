
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const WP_BASE = "http://localhost:8012/villagarzon-wordpress";
const API_ITEM = (id) => `${WP_BASE}/wp-json/pqrs/v1/submissions/${id}`;
const API_ME = `${WP_BASE}/wp-json/wp/v2/users/me`;

const ESTADOS = ["recibido", "en_tramite", "respondido", "cerrado", "requiere_informacion"];

export default function PQRSDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [token] = useState(localStorage.getItem("token"));

  const [row, setRow] = useState(null);
  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/admin";
  };

  const load = async () => {
    try {
      await axios.get(API_ME, { headers: { Authorization: `Bearer ${token}` } });
      const r = await axios.get(API_ITEM(id), { headers: { Authorization: `Bearer ${token}` } });
      setRow(r.data);
      setStatus(r.data?.status || "recibido");
    } catch (e) {
      console.error(e);
      logout();
    }
  };

  useEffect(() => { load();  }, [id]);

  const save = async () => {
    setSaving(true);
    try {
      await axios.patch(
        API_ITEM(id),
        { status, note },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await load();
      setNote("");
    } finally {
      setSaving(false);
    }
  };

  if (!row) return <div className="p-8">Cargando…</div>;

  let files = [];
  try { files = JSON.parse(row.attachments_json || "[]"); } catch {}

  return (
    <div className="p-8 bg-gray-50 min-h-screen space-y-4">
      <button onClick={() => nav(-1)} className="text-sm underline">← Volver</button>

      <div className="bg-white rounded-lg shadow p-4">
        <h1 className="text-xl font-bold">Radicado {row.radicado}</h1>
        <p className="text-gray-600 text-sm">Creado: {new Date(row.created_at).toLocaleString()}</p>
      </div>

      <div className="bg-white rounded-lg shadow p-4 grid md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold mb-2">Datos del solicitante</h3>
          <div className="text-sm space-y-1">
            <div><strong>Documento:</strong> {row.tipo_documento} {row.documento}</div>
            <div><strong>Nombre:</strong> {row.primer_nombre} {row.segundo_nombre} {row.primer_apellido} {row.segundo_apellido}</div>
            <div><strong>Correo:</strong> {row.email || "—"}</div>
            <div><strong>Teléfono:</strong> {row.telefono || "—"}</div>
            <div><strong>Razón social:</strong> {row.razon_social || "—"}</div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Solicitud</h3>
          <div className="text-sm space-y-1">
            <div><strong>Secretaría:</strong> {row.secretaria || "—"}</div>
            <div><strong>Clasificación:</strong> {row.clasificacion || "—"}</div>
            <div><strong>Método de respuesta:</strong> {row.metodo_respuesta || "—"}</div>
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-semibold mb-2">Descripción</h3>
          <div className="text-sm whitespace-pre-wrap border rounded p-3 bg-gray-50">{row.descripcion || "—"}</div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Adjuntos</h3>
          <ul className="list-disc ml-5 text-sm">
            {files.length === 0 && <li>—</li>}
            {files.map(f => (
              <li key={f.id}><a className="text-green-700 underline" href={f.url} target="_blank" rel="noreferrer">{f.name}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Gestión</h3>
          <div className="space-y-2">
            <label className="block text-xs">Estado</label>
            <select value={status} onChange={(e)=>setStatus(e.target.value)} className="w-full p-2 border rounded">
              {ESTADOS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <label className="block text-xs mt-2">Nota</label>
            <textarea value={note} onChange={(e)=>setNote(e.target.value)} rows={3} className="w-full p-2 border rounded" placeholder="Detalle de la gestión…"/>
            <button onClick={save} disabled={saving} className="px-4 py-2 rounded bg-green-600 text-white">
              {saving ? "Guardando…" : "Guardar cambios"}
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-semibold mb-2">Auditoría</h3>
          <ul className="text-sm space-y-1">
            {(row.audit || []).map((a,idx) => (
              <li key={idx}>
                <span className="font-mono">{new Date(a.created_at).toLocaleString()}</span> — <strong>{a.action}</strong> {a.note ? `(${a.note})` : ""}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
