
import React, { useState, useRef } from "react";

const data = [
  {
    title: "1. Trámites y servicios",
    children: [
      { label: "1.1. Trámites y servicios" }
    ]
  },
  {
    title: "2. Contratación",
    children: [
      { label: "2.1. Publicación del plan anual de adquisiciones" },
      { label: "2.2. Publicación de procedimientos, lineamientos y políticas en materia de adquisición y compras" },
      { label: "2.3. Publicación de la ejecución de contratos" },
      { label: "2.4. Publicación de la información contractual" }
    ]
  },
  {
    title: "3. Control",
    children: [
      { label: "3.1. Defensa judicial" },
      { label: "3.2. Entes y autoridades que lo vigilan" },
      { label: "3.3. Entes de control y mecanismos de supervisión" },
      { label: "3.4. Planes de Mejoramiento" },
      { label: "3.5. Reportes de control interno" },
      { label: "3.6. Informes de gestión, evaluación y auditoría" },
      { label: "3.7. Información para población vulnerable" }
    ]
  },
  // ... Continúa agregando las secciones según tu lista ...
  // Ejemplo final:
  {
    title: "4. Planeación",
    children: [
      { label: "4.1. Informes de empalme" },
      { label: "4.2. Participación en la formulación de políticas" },
      { label: "4.3. Metas, objetivos, indicadores de gestión y/o desempeño" },
      { label: "4.4. Programas y proyectos en ejecución" },
      { label: "4.5. Plan de gasto público" },
      { label: "4.6. Políticas, lineamientos y manuales" },
    ]
  },
  {
    title: "5. Presupuesto",
    children: [
      { label: "5.1. Estados Financieros" },
      { label: "5.2. Ejecución Presupuestal Histórica Anual" },
      { label: "5.3. Presupuesto General" },
      
    ]
  },
  {
    title: "6. Normatividad",
    children: [
      { label: "6.1. Normatividad" },
      
    ]
  },
  {
    title: "7. Estructura orgánica y talento humano",
    children: [
      { label: "7.1. Ofertas de empleo" },
        { label: "7.2. Directorio de asociaciones, agremiaciones y otros grupos de interés" },
        { label: "7.3. Directorio de entidades" },
        { label: "7.4. Directorio de información de servidores públicos, empleados y contratistas" },
        { label: "7.5. Organigrama" },
        { label: "7.6. Procesos y procedimientos" },
        { label: "7.7. Funciones y deberes" },
        { label: "7.8. Misión y Visión" }

      
    ]
  },
  {
    title: "8. Información de interés",
    children: [
      { label: "8.1. Información adicional" },
        { label: "8.2. Información para niños, niñas y adolescentes" },
        { label: "8.3. Calendario de actividades" },
        { label: "8.4. Noticias" },
        { label: "8.5. Glosario" },
        { label: "8.6. Preguntas y respuestas frecuentes" },
        { label: "8.7. Convocatorias" },
        { label: "8.8. Estudios e investigaciones y otras publicaciones" },
        { label: "8.9. Publicación de datos abiertos" }
      
    ]
  },
  {
    title: "9. Mecanismos de contacto   ",
    children: [
      { label: "9.1. Correo electrónico para notificaciones judiciales" },
        { label: "9.2. Políticas de seguridad de la información del sitio web y protección de datos personales" },
        { label: "9.3. Localización física, sucursales o regionales, horarios y días de atención al público" },
        { label: "9.4. Mecanismos para la atención del ciudadano" }
      
    ]
  },

  {
    title: "10. Instrumentos de gestión de la información pública",
    children: [
      { label: "10.1. Informe de peticiones, quejas, reclamos y denuncias" },
      { label: "10.2. Mecanismos para presentar quejas y reclamos en relación con omisiones o acciones" },
      { label: "10.3. Costos de reproducción" },
      { label: "10.4. Registro de publicaciones" },
      { label: "10.5. Tablas de Retención Documental" },
      { label: "10.6. Programa de Gestión Documental" },
      { label: "10.7. Esquema de Publicación de Información" },
      { label: "10.8. Índice de Información Clasificada y Reservada" },
      { label: "10.9. Registro de activos de información" },
      { label: "10.10. Instrumentos de gestión de información pública" }
    ]
  },
];
const AccordionItem = ({ item, isOpen, onClick }) => {
  const contentRef = useRef();

  return (
    <div className="mb-3 border rounded-2xl bg-white shadow-sm">
      <button
        className="w-full text-left px-6 py-4 font-semibold text-lg text-[#2560ba] focus:outline-none flex justify-between items-center"
        onClick={onClick}
      >
        {item.title}
        <span className="ml-2 transition-transform duration-300">
          {isOpen ? "▲" : "▼"}
        </span>
      </button>
      <div
        ref={contentRef}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-[600px] opacity-100 py-2" : "max-h-0 opacity-0 py-0"
        }`}
        style={{}}
      >
        <ul className="list-disc ml-8 text-[#234168]">
          {item.children.map((sub, i) => (
            <li key={i} className="mb-1">{sub.label}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default function Transparencia() {
  const [open, setOpen] = useState(null);

  return (
    <div className="min-h-screen bg-[#f8fafd] pt-0 pb-20">

      <div
        className="relative h-72 w-full flex items-center justify-center mb-0"
        style={{
            backgroundImage: "url('/images/transparencia.jpg')", // Pon la ruta correcta de tu imagen aquí
            backgroundSize: "cover",
            backgroundPosition: "center"
        }}
        >

        
       <h1 className="text-5xl md:text-6xl font-extrabold text-white text-center text-outline">
        Transparencia y acceso a la información pública
        </h1>
        </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        <div className="text-sm text-gray-600 mb-2">Inicio &gt; Transparencia y acceso información pública</div>
        <h2 className="text-2xl font-bold text-[#2560ba] mb-2">
          Buscador de la sección Transparencia y Acceso Información Pública
        </h2>
        <input
          type="text"
          className="border border-blue-300 rounded-full py-2 px-6 mb-6 w-full max-w-xl outline-none"
          placeholder="Buscar en componentes..."
        />
        <p className="text-gray-700 text-base mb-8">
          De acuerdo a la Ley 1712 de 2014 y el Decreto 1081 del 2015, la Alcaldía de Villagarzón pone a disposición de los ciudadanos e interesados, la nueva sección de Transparencia y Acceso a la Información Pública Nacional, donde podrán conocer de primera mano la información de la Administración Municipal.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        {data.map((item, idx) => (
          <AccordionItem
            key={idx}
            item={item}
            isOpen={open === idx}
            onClick={() => setOpen(open === idx ? null : idx)}
          />
        ))}
      </div>
      {/* Encuesta/Valoración */}
        <section className="text-center py-16 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-[#2560ba] mb-2">
            Evalúe el menú de Transparencia y Acceso Información Pública
        </h3>
        <p className="text-gray-700 text-base mb-4">
            Para la Alcaldía de Villagarzón es muy importante la retroalimentación por parte de los usuarios respecto a la satisfacción del menú de <i>Transparencia y acceso información pública</i> de nuestro sitio web. La siguiente encuesta tiene como objetivo conocer la percepción y satisfacción de los ciudadanos sobre la claridad, utilidad, confiabilidad y oportunidad de la información publicada por la entidad.
        </p>
        <button className="mt-2 px-8 py-3 bg-[#2560ba] text-white font-bold rounded-full text-lg shadow hover:bg-blue-700 transition">
            Diligenciar encuesta
        </button>
        </section>
    </div>
  );
}