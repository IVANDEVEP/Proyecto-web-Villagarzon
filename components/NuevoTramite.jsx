import React, { useState } from 'react';
import axios from 'axios';

const NuevoTramite = ({ token, onTramiteCreado }) => {
  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
    estado: '',
    costo: '',
    duracion: '',
    activo: '',
    dependencia: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2/tramite',
        {
          title: form.titulo,
          status: 'publish',
          fields: {
            titulo: form.titulo,
            descripcion: form.descripcion,
            estado: form.estado,
            costo: form.costo,
            duracion: form.duracion,
            activo: form.activo,
            dependencia: form.dependencia
          }
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      alert('Trámite creado exitosamente');
      onTramiteCreado(); 
    } catch (error) {
      console.error('Error creando trámite:', error);
      alert('Error al crear el trámite.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input type="text" name="titulo" placeholder="Título" value={form.titulo} onChange={handleChange} className="input" />
      <textarea name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} className="input" />
      
      <select name="estado" value={form.estado} onChange={handleChange} className="input">
        <option value="">Seleccione estado</option>
        <option value="En línea">En línea</option>
        <option value="Parcialmente en línea">Parcialmente en línea</option>
        <option value="Presencial">Presencial</option>
        <option value="Sin especificar">Sin especificar</option>
      </select>

      <select name="costo" value={form.costo} onChange={handleChange} className="input">
        <option value="">Seleccione costo</option>
        <option value="Con costo">Con costo</option>
        <option value="Sin costo">Sin costo</option>
        <option value="No aplica">No aplica</option>
      </select>

      <input type="text" name="duracion" placeholder="Duración" value={form.duracion} onChange={handleChange} className="input" />

      <select name="activo" value={form.activo} onChange={handleChange} className="input">
        <option value="">¿Activo?</option>
        <option value="Sí">Sí</option>
        <option value="No">No</option>
      </select>

      <input type="text" name="dependencia" placeholder="Dependencia" value={form.dependencia} onChange={handleChange} className="input" />

      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Crear Trámite</button>
    </form>
  );
};

export default NuevoTramite;
