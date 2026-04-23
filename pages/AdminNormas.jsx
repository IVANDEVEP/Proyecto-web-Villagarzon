import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NormaForm from '../components/NormaForm';

const API_URL = 'http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/norma';

const AdminNormas = () => {
  const [normas, setNormas] = useState([]);
  const [normasFiltradas, setNormasFiltradas] = useState([]);
  const [tipoFiltro, setTipoFiltro] = useState('Todas');
  const [ordenFiltro, setOrdenFiltro] = useState('ninguno');
  const [token] = useState(localStorage.getItem('token'));
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [normaEditando, setNormaEditando] = useState(null);

  const fetchNormas = async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNormas(res.data);
    } catch (error) {
      console.error('Error al obtener normas', error);
    }
  };

  const deleteNorma = async (id) => {
    if (!window.confirm('¿Eliminar esta norma?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchNormas();
    } catch (error) {
      console.error('Error al eliminar norma', error);
    }
  };

  const aplicarFiltros = (tipo = tipoFiltro, orden = ordenFiltro) => {
    let filtradas = [...normas];

    if (tipo !== 'Todas') {
      filtradas = filtradas.filter(n => n.acf?.tipo_norma === tipo);
    }

    if (orden === 'id_desc') {
      filtradas.sort((a, b) => b.id - a.id);
    } else if (orden === 'id_asc') {
      filtradas.sort((a, b) => a.id - b.id);
    } else if (orden === 'fecha_desc') {
      filtradas.sort((a, b) => {
        const fechaA = a.acf?.fecha_publicacion?.split('/').reverse().join('-');
        const fechaB = b.acf?.fecha_publicacion?.split('/').reverse().join('-');
        return new Date(fechaB) - new Date(fechaA);
      });
    } else if (orden === 'fecha_asc') {
      filtradas.sort((a, b) => {
        const fechaA = a.acf?.fecha_publicacion?.split('/').reverse().join('-');
        const fechaB = b.acf?.fecha_publicacion?.split('/').reverse().join('-');
        return new Date(fechaA) - new Date(fechaB);
      });
    }

    setNormasFiltradas(filtradas);
  };

  useEffect(() => {
    const validarToken = async () => {
      try {
        await axios.get("http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (error) {
        localStorage.removeItem("token");
        window.location.href = "/admin";
      }
    };

    validarToken();
    fetchNormas();
  }, []);

  useEffect(() => {
    aplicarFiltros();
  }, [normas, tipoFiltro, ordenFiltro]);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">📚 Panel de Normatividad</h1>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/admin";
          }}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow"
        >
          Cerrar sesión
        </button>
      </div>

      <div className="flex flex-wrap gap-4 items-center mb-4">
        <button
          onClick={() => {
            setMostrarFormulario(!mostrarFormulario);
            setNormaEditando(null);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded shadow"
        >
          {mostrarFormulario ? 'Cancelar' : '+ Nueva Norma'}
        </button>

        <select
          value={tipoFiltro}
          onChange={(e) => setTipoFiltro(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="Todas">Todas</option>
          <option value="Acuerdos">Acuerdos</option>
          <option value="Decretos">Decretos</option>
          <option value="Circulares">Circulares</option>
          <option value="Resoluciónes">Resoluciónes</option>
        </select>

        <select
          value={ordenFiltro}
          onChange={(e) => setOrdenFiltro(e.target.value)}
          className="border p-2 rounded"
        >
          
          <option value="id_desc">ID (desc)</option>
          <option value="id_asc">ID (asc)</option>
          <option value="fecha_desc">Fecha (desc)</option>
          <option value="fecha_asc">Fecha (asc)</option>
        </select>
      </div>

      {mostrarFormulario && (
        <NormaForm
          normaExistente={normaEditando}
          onNormaGuardada={() => {
            setMostrarFormulario(false);
            setNormaEditando(null);
            fetchNormas();
          }}
          onCancel={() => {
            setMostrarFormulario(false);
            setNormaEditando(null);
          }}
        />
      )}

      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full">
          <thead className="bg-blue-100">
            <tr>
              <th className="text-left p-4 font-semibold text-gray-700">ID</th>
              <th className="text-left p-4 font-semibold text-gray-700">Título</th>
              <th className="text-left p-4 font-semibold text-gray-700">Tipo</th>
              <th className="text-left p-4 font-semibold text-gray-700">Fecha</th>
              <th className="text-left p-4 font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {normasFiltradas.map((norma) => (
              <tr key={norma.id} className="border-t hover:bg-gray-50 transition">
                <td className="p-4">{norma.id}</td>
                <td className="p-4">{norma.title.rendered}</td>
                <td className="p-4">{norma.acf?.tipo_norma}</td>
                <td className="p-4">{norma.acf?.fecha_publicacion}</td>
                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => {
                      setNormaEditando(norma);
                      setMostrarFormulario(true);
                    }}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => deleteNorma(norma.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {normasFiltradas.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No hay normas para los filtros seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminNormas;
