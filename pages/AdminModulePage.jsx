import { useParams } from "react-router-dom";
import AdminModule from "../admin/components/AdminModule";
import { MODULES } from "../admin/config/modules.config";

export default function AdminModulePage() {
  const { moduleKey } = useParams();
  const mod = MODULES[moduleKey];
  if (!mod) {
    return (
      <div className="p-8 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Módulo no configurado</h1>
        <p>Revisa <code>modules.config.js</code> y agrega una entrada para <strong>{moduleKey}</strong>.</p>
      </div>
    );
  }
  return <AdminModule module={mod} />;
}
