import React, { useEffect, useState } from "react";
import axios from "axios";

const NormaForm = ({ normaExistente = null, onNormaGuardada, onCancel }) => {
  const [formulario, setFormulario] = useState({
    titulo: "",
    descripcion: "",
    tipo: "Acuerdos",
    fecha_publicacion: "",
    archivo: null,
  });

  const [archivoExistente, setArchivoExistente] = useState(null);

  useEffect(() => {
    if (normaExistente) {
      setFormulario({
        titulo: normaExistente.title?.rendered || "",
        descripcion: normaExistente.acf?.descripcion || "",
        tipo: normaExistente.acf?.tipo_norma || "Acuerdos",
        fecha_publicacion: normaExistente.acf?.fecha_publicacion || "",
        archivo: null,
      });

      // Buscar archivo ya cargado
      if (normaExistente._links["wp:attachment"]) {
        const url = normaExistente._links["wp:attachment"][0].href;
        axios.get(url).then((res) => {
          if (res.data.length > 0) {
            setArchivoExistente(res.data[0]);
          }
        });
      }
    }
  }, [normaExistente]);

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormulario({ ...formulario, archivo: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const postData = {
        title: formulario.titulo,
        status: "publish",
        fields: {
          descripcion: formulario.descripcion,
          tipo_norma: formulario.tipo,
          fecha_publicacion:
            formulario.fecha_publicacion ||
            normaExistente?.acf?.fecha_publicacion ||
            "",
        },
      };

      let response;
      if (normaExistente) {

        response = await axios.post(
          `http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/norma/${normaExistente.id}`,
          postData,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );


        if (formulario.archivo) {
          const formData = new FormData();
          formData.append("file", formulario.archivo);
          formData.append("post", normaExistente.id);

          await axios.post(
            `http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/media`,
            formData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Disposition": `attachment; filename="${formulario.archivo.name}"`,
              },
            }
          );
        }
      } else {

        response = await axios.post(
          `http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/norma`,
          postData,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );


        if (formulario.archivo) {
          const formData = new FormData();
          formData.append("file", formulario.archivo);
          formData.append("post", response.data.id);

          await axios.post(
            `http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/media`,
            formData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Disposition": `attachment; filename="${formulario.archivo.name}"`,
              },
            }
          );
        }
      }

      alert(normaExistente ? "Norma actualizada" : "Norma creada");
      if (onNormaGuardada) onNormaGuardada();
    } catch (error) {
      console.error("Error al guardar norma", error);
      alert("Ocurrió un error al guardar la norma");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow-md w-full max-w-3xl mx-auto mt-6"
    >
      <h2 className="text-xl font-bold mb-4">
        {normaExistente ? "Editar norma" : "Crear nueva norma"}
      </h2>

      <input
        name="titulo"
        value={formulario.titulo}
        onChange={handleChange}
        placeholder="Título"
        className="w-full mb-3 p-2 border"
        required
      />

      <textarea
        name="descripcion"
        value={formulario.descripcion}
        onChange={handleChange}
        placeholder="Descripción"
        className="w-full mb-3 p-2 border"
        required
      />

      <select
        name="tipo"
        value={formulario.tipo}
        onChange={handleChange}
        className="w-full mb-3 p-2 border"
      >
        <option>Acuerdos</option>
        <option>Decretos</option>
        <option>Circulares</option>
        <option>Resoluciónes</option>
      </select>

      <input
        name="fecha_publicacion"
        type="date"
        value={
          formulario.fecha_publicacion
            ? formulario.fecha_publicacion.split("/").reverse().join("-")
            : ""
        }
        onChange={(e) =>
          setFormulario({
            ...formulario,
            fecha_publicacion: e.target.value
              .split("-")
              .reverse()
              .join("/"),
          })
        }
        className="w-full mb-3 p-2 border"
        required
      />

      <input
        type="file"
        onChange={handleFileChange}
        className="w-full mb-3 p-2 border"
      />

      {archivoExistente && !formulario.archivo && (
        <p className="text-sm text-gray-500 mb-3">
          Archivo actual:{" "}
          <a
            href={archivoExistente.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            {archivoExistente.title.rendered}
          </a>
        </p>
      )}

      <div className="flex justify-between">
        <button
          type="submit"
          className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
        >
          {normaExistente ? "Actualizar" : "Guardar"}
        </button>
        {onCancel && (
          <button
            type="button"
            className="bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700"
            onClick={onCancel}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default NormaForm;
