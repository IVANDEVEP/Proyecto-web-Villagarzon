

export const SECTIONS = {
  "informacion-de-interes": {
    title: "Información de interés",
    cptSlug: "informacion-interes",
    categories: [
      { slug: "noticias", label: "Noticias" },
      { slug: "informacion-para-ninos-ninas-y-adolescentes", label: "Información para niños, niñas y adolescentes" },
      { slug: "glosario", label: "Glosario" },
      { slug: "preguntas-frecuentes", label: "Preguntas y respuestas frecuentes" },
      { slug: "convocatorias", label: "Convocatorias" },
      { slug: "estudios-e-investigaciones-y-otras-publicaciones", label: "Estudios e investigaciones y otras publicaciones" },
      { slug: "publicacion-de-datos-abiertos", label: "Publicación de datos abiertos" },
    ],
  },

  "contratacion": {
    title: "Contratación",
    cptSlug: "contratacion",
    categories: [
      { slug: "plan-anual-de-adquisiciones", label: "plan anual de adquisiciones" },
      { slug: "procedimientos-lineamientos-y-politicas-en-materia-de-adquisicion-y-compras", label: "procedimientos, lineamientos y políticas en materia de adquisición y compras" },
      { slug: "ejecucion-de-contratos", label: "ejecución de contratos" },
      { slug: "informacion-contractual", label: "información contractual" },
    ],
  },

  "control": {
    title: "Control",
    cptSlug: "control",
    categories: [
      { slug: "defensa-judicial", label: "Defensa judicial" },
      { slug: "entes-y-autoridades-que-lo-vigilan", label: "Entes y autoridades que lo vigilan" },
      { slug: "entes-de-control-y-mecanismos-de-supervision", label: "Entes de control y mecanismos de supervisión" },
      { slug: "planes-de-mejoramiento", label: "Planes de Mejoramiento" },
      { slug: "reportes-de-control-interno", label: "Reportes de control interno" },
      { slug: "informes-de-gestion-evaluacion-y-auditoria", label: "Informes de gestión, evaluación y auditoría" },
      { slug: "informacion-para-poblacion-vulnerable", label: "Información para población vulnerable" },
    ],
  },
};


export const PAGE_SIZE = 5;


export const API_BASE = "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2";
