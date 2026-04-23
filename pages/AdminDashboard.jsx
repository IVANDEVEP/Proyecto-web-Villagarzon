
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaTasks } from "react-icons/fa"; 
import { MdLogout } from "react-icons/md"; 
import {
  HiOutlineDocumentText,   // Normas
  HiOutlineNewspaper,      // Información de Interés
  HiOutlineClipboardList,  // Contratación
  HiOutlineCollection,     // Administrar información 
  HiOutlineChevronDown,
  HiOutlineChevronUp
} from "react-icons/hi";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/admin/login");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Panel Administrativo</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            <MdLogout className="text-lg" /> Cerrar sesión
          </button>
        </div>

        <p className="text-gray-600 mb-8">
          Bienvenido al panel de administración. Gestiona los módulos desde aquí.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div
            onClick={() => navigate("/admin/tramites")}
            className="cursor-pointer bg-orange-500 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-orange-600 transition"
          >
            <FaTasks className="text-4xl mb-4" />
            <h2 className="text-xl font-bold">Administrar Trámites</h2>
            <p className="text-sm text-orange-100 mt-2 text-center">
              Crea, edita o elimina trámites desde este panel.
            </p>
          </div>


          <div
            onClick={() => navigate("/admin/module/normas")}
            className="cursor-pointer bg-blue-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-blue-700 transition"
          >
            <HiOutlineDocumentText className="text-4xl mb-4" />
            <h2 className="text-xl font-bold">Administrar Normas</h2>
            <p className="text-sm text-blue-100 mt-2 text-center">
              Crea, edita o elimina normas jurídicas desde este panel.
            </p>
          </div>


          <div
            onClick={() => navigate("/admin/pqrs")}
            className="cursor-pointer bg-green-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-green-700 transition"
          >
            <span className="text-4xl mb-4">📬</span>
            <h2 className="text-xl font-bold">Administrar PQRS</h2>
            <p className="text-sm text-green-100 mt-2 text-center">
              Ver, filtrar y gestionar solicitudes PQRS.
            </p>
          </div>


          <div className="sm:col-span-2">
            <button
              onClick={() => setInfoOpen((v) => !v)}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white rounded-lg shadow-lg p-4 flex items-center justify-between"
            >
              <span className="flex items-center gap-3 text-lg font-semibold">
                <HiOutlineCollection className="text-2xl" />
                Administrar información
              </span>
              {infoOpen ? <HiOutlineChevronUp className="text-2xl" /> : <HiOutlineChevronDown className="text-2xl" />}
            </button>

            {infoOpen && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">

                <div
                  onClick={() => navigate("/admin/module/info-interes")}
                  className="cursor-pointer bg-indigo-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-indigo-700 transition"
                >
                  <HiOutlineNewspaper className="text-4xl mb-4" />
                  <h3 className="text-lg font-bold">Administrar Información de Interés</h3>
                  <p className="text-sm text-indigo-100 mt-2 text-center">
                    Crea, edita o elimina contenidos (noticias, etc.).
                  </p>
                </div>

                <div
                  onClick={() => navigate("/admin/module/contratacion")}
                  className="cursor-pointer bg-emerald-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-emerald-700 transition"
                >
                  <HiOutlineClipboardList className="text-4xl mb-4" />
                  <h3 className="text-lg font-bold">Administrar Contratación</h3>
                  <p className="text-sm text-emerald-100 mt-2 text-center">
                    Crea, edita o elimina publicaciones de contratación.
                  </p>
                </div>


                <div
                  onClick={() => navigate("/admin/module/control")}
                  className="cursor-pointer bg-emerald-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-emerald-700 transition"
                >
                  <HiOutlineClipboardList className="text-4xl mb-4" />
                  <h3 className="text-lg font-bold">Administrar Control</h3>
                  <p className="text-sm text-emerald-100 mt-2 text-center">
                    Crea, edita o elimina publicaciones de control.
                  </p>
                </div>
  
                <div
                  onClick={() => navigate("/admin/module/planeacion")}
                  className="cursor-pointer bg-emerald-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-emerald-700 transition"
                >
                  <HiOutlineClipboardList className="text-4xl mb-4" />
                  <h3 className="text-lg font-bold">Administrar Planeación</h3>
                  <p className="text-sm text-emerald-100 mt-2 text-center">
                    Crea, edita o elimina publicaciones de Planeación.
                  </p>
                </div>


                <div
                  onClick={() => navigate("/admin/module/presupuesto")}
                  className="cursor-pointer bg-emerald-600 text-white rounded-lg shadow-lg p-6 flex flex-col items-center justify-center hover:bg-emerald-700 transition"
                >
                  <HiOutlineClipboardList className="text-4xl mb-4" />
                  <h3 className="text-lg font-bold">Administrar Presupuesto</h3>
                  <p className="text-sm text-emerald-100 mt-2 text-center">
                    Crea, edita o elimina publicaciones de Presupuesto.
                  </p>
                </div>


              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
