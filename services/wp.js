
const API = "http://localhost:8012/villagarzon-wordpress/wp-json/wp/v2";

export const norm = (s) =>
  (s ?? "").toString().normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();


export function slugify(label) {
  return norm(label)
    .replace(/[áàä]/g, "a")
    .replace(/[éèë]/g, "e")
    .replace(/[íìï]/g, "i")
    .replace(/[óòö]/g, "o")
    .replace(/[úùü]/g, "u")
    .replace(/ñ/g, "n")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatFecha(acfFecha) {
  if (!acfFecha) return "";
  const v = String(acfFecha);
  const iso = /^\d{8}$/.test(v) ? `${v.slice(0, 4)}-${v.slice(4, 6)}-${v.slice(6, 8)}` : v;
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function parseAcfImage(ref) {
  if (!ref) return { id: null, url: null };
  if (typeof ref === "number") return { id: ref, url: null };
  if (typeof ref === "string") {
    if (/^\d+$/.test(ref)) return { id: Number(ref), url: null };
    if (/^https?:\/\//i.test(ref)) return { id: null, url: ref };
  }
  if (typeof ref === "object") {
    const idRaw = ref.ID ?? ref.id ?? null;
    const id =
      typeof idRaw === "number"
        ? idRaw
        : typeof idRaw === "string" && /^\d+$/.test(idRaw)
        ? Number(idRaw)
        : null;
    const url =
      ref.url ||
      ref.source_url ||
      (ref.sizes && (ref.sizes.large || ref.sizes.medium_large || ref.sizes.medium)) ||
      null;
    return { id, url };
  }
  return { id: null, url: null };
}

export async function wpList(cpt, { perPage = 100, page = 1 } = {}) {
  const url = `${API}/${cpt}?per_page=${perPage}&page=${page}&_embed&orderby=meta_value_num&meta_key=fecha&order=desc`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(await r.text());
  const total = Number(r.headers.get("x-wp-total") || "0");
  const totalPages = Number(r.headers.get("x-wp-totalpages") || "1");
  const items = await r.json();
  return { items, total, totalPages };
}

export async function wpOne(cpt, id) {
  const r = await fetch(`${API}/${cpt}/${id}?_embed`);
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
