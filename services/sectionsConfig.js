
import { slugify } from "./wp";

export const SECTIONS = {
  "informacion-interes": {
    title: "Información de interés",
    cpt: "informacion-interes",

    seedCategories: [
      "Noticias",
      "Información para niños, niñas y adolescentes",
      "Glosario",
      "Preguntas y respuestas frecuentes",
      "Convocatorias",
      "Estudios e investigaciones y otras publicaciones",
      "Publicación de datos abiertos",
    ],
  },
  contratacion: {
    title: "Contratación",
    cpt: "contratacion",
    seedCategories: [
      "plan anual de adquisiciones",
      "procedimientos, lineamientos y políticas en materia de adquisición y compras",
      "ejecución de contratos",
      "información contractual",
    ],
  },
  control: {
    title: "Control",
    cpt: "control",
    seedCategories: [
      "Defensa judicial",
      "Entes y autoridades que lo vigilan",
      "Entes de control y mecanismos de supervisión",
      "Planes de Mejoramiento",
      "Reportes de control interno",
      "Informes de gestión, evaluación y auditoría",
      "Información para población vulnerable",
    ],
  },
};


export function deriveCategoriesFromPosts(posts) {
  const set = new Map();
  for (const p of posts) {
    const label = (p.acf?.categoria ?? "").toString().trim();
    if (!label) continue;
    const slug = slugify(label);
    if (!set.has(slug)) set.set(slug, label);
  }
  return Array.from(set, ([slug, label]) => ({ slug, label }));
}


export function matchCategory(categorySlugOrLabel, post) {
  const cat = (post.acf?.categoria ?? "").toString().trim();
  return slugify(cat) === slugify(categorySlugOrLabel);
}
