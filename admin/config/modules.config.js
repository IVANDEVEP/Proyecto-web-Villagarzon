export const API_BASE =
  import.meta.env.VITE_WP_API_BASE ||
  "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2";

export const MODULES = {
  "info-interes": {
    key: "info-interes",
    title: "Información de Interés",
    cptSlug: "informacion-interes",

    categories: [
      "Noticias",
      "Información para niños, niñas y adolescentes",
      "Glosario",
      "Preguntas y respuestas frecuentes",
      "Convocatorias",
      "Estudios e investigaciones y otras publicaciones",
      "Publicación de datos abiertos",
      "null",
    ],
    ui: { color: "indigo" },
  },

  "contratacion": {
    key: "contratacion",
    title: "Contratación",
    cptSlug: "contratacion",
    categories: [
      "plan anual de adquisiciones",
      "procedimientos, lineamientos y políticas en materia de adquisición y compras",
      "ejecución de contratos",
      "información contractual",
      "null",
    ],
    ui: { color: "emerald" },
  },
  "control": {
    key: "control",
    title: "control",
    cptSlug: "control",
    categories: [
      "Defensa judicial",
      "Entes y autoridades que lo vigilan",
      "Entes de control y mecanismos de supervisión",
      "Planes de Mejoramiento",
      "Reportes de control interno",
      "Informes de gestión, evaluación y auditoría",
      "Información para población vulnerable",
      "null",
    ],
    ui: { color: "emerald" },

  },

  "planeacion": {
    key: "planeacion",
    title: "planeacion",
    cptSlug: "planeacion",
    categories: [
      "Informes de empalme",
      "Participación en la formulación de políticas",
      "Metas, objetivos, indicadores de gestión y/o desempeño",
      "Programas y proyectos en ejecución",
      "Plan de gasto público",
      "Políticas, lineamientos y manuales",
      "null",
    ],
    ui: { color: "emerald" },
  },

  
  "presupuesto": {
    key: "presupuesto",
    title: "presupuesto",
    cptSlug: "presupuesto",
    categories: [
      "Estados Financieros",
      "Ejecución Presupuestal Histórica Anual",
      "Presupuesto General",
      "null",

    ],
    ui: { color: "emerald" },
  },
  normas: {
    key: "normas",
    title: "Normatividad",
    cptSlug: "norma",
    categories: [
      "Acuerdos",
      "Decretos",
      "Circulares",
      "Resoluciónes",
      "Secretaria de gobierno municipal",
      "Secretaria de hacienda",
      "Secretaria de planeacion e infraestructura municipal",
      "Concejo municipal",
      "Secretaria de salud municipal",
      "Secretaria de desarrollo rural y medio ambiente",
      "Secretaria de educacion,cultura,recreacion y deporte",
      "Edicto",
      "Normograma",
    ],
    ui: { color: "blue" },
    // mapeo de campos ACF usados por el form/tabla
    fields: {
      categoryField: "tipo_norma",
      categoryMultiple: true,
      categoryLabel: "Tipo de norma",
      dateField: "fecha_publicacion",
      fileField: "enlace_archivo",
      showImage: false, 
    },
  },



};

export const DEFAULT_PAGE_SIZE = 10;
