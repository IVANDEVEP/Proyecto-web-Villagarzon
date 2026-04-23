import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE, PAGE_SIZE, SECTIONS } from "../../config/sections.config";

const WP_PAGE_SIZE = 20;     
const COUNT_PAGE_SIZE = 100; 
const countsCache = new Map();


const normDate = (v) => {
  if (!v) return "";
  if (/^\d{8}$/.test(v)) return `${v.slice(0,4)}-${v.slice(4,6)}-${v.slice(6,8)}`;
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  return "";
};
const fmtDate = (v) => {
  const iso = normDate(v);
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("es-ES", { day:"2-digit", month:"2-digit", year:"numeric" });
};

function parseAcfImage(ref) {
  if (!ref) return { id:null, url:null };
  if (typeof ref === "number") return { id:ref, url:null };
  if (typeof ref === "string") {
    if (/^\d+$/.test(ref)) return { id:Number(ref), url:null };
    if (/^https?:\/\//i.test(ref)) return { id:null, url:ref };
    return { id:null, url:null };
  }
  if (typeof ref === "object") {
    const idRaw = ref.ID ?? ref.id ?? null;
    const id = typeof idRaw === "number" ? idRaw : (/^\d+$/.test(idRaw||"") ? Number(idRaw) : null);
    const url = ref.url || ref.source_url || (ref.sizes && (ref.sizes.medium_large || ref.sizes.medium || ref.sizes.large)) || null;
    return { id, url };
  }
  return { id:null, url:null };
}

async function enrichWithImages(items) {
  const refs = items.map((n) => {
    const acf = parseAcfImage(n.acf?.imagen);
    const featuredId = n.featured_media || null;
    const embeddedFeatured = n._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
    return { postId:n.id, acf, featuredId, embeddedFeatured };
  });

  const idsToFetch = [...new Set(refs.flatMap(r => {
    const out = [];
    if (r.acf.id && !r.acf.url) out.push(r.acf.id);
    if (r.featuredId && !r.embeddedFeatured) out.push(r.featuredId);
    return out;
  }))];

  const mediaMap = {};
  if (idsToFetch.length) {
    for (let i=0; i<idsToFetch.length; i+=100) {
      const chunk = idsToFetch.slice(i, i+100);
      const r = await axios.get(`${API_BASE}/media?include=${chunk.join(",")}`);
      r.data.forEach((m) => (mediaMap[m.id] = m.source_url));
    }
  }

  return items.map((n) => {
    const acf = parseAcfImage(n.acf?.imagen);
    const url = acf.url
      || (acf.id ? mediaMap[acf.id] : null)
      || (n._embedded?.["wp:featuredmedia"]?.[0]?.source_url || (n.featured_media ? mediaMap[n.featured_media] : null))
      || null;
    return { ...n, _image:url };
  });
}


function buildWindow(current, total, radius=2) {
  if (!total) return [];
  const pages = [];
  const from = Math.max(1, current - radius);
  const to = Math.min(total, current + radius);
  if (from > 1) { pages.push(1); if (from > 2) pages.push("…"); }
  for (let p=from; p<=to; p++) pages.push(p);
  if (to < total) { if (to < total-1) pages.push("…"); pages.push(total); }
  return pages;
}
function DockPagination({ page, totalPages, onChange }) {
  const windowPages = useMemo(() => buildWindow(page, totalPages, 2), [page, totalPages]);
  if (!totalPages || totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-6 select-none">
      <div className="flex items-end gap-1">
        {windowPages.map((p,i) => p==="…" ? (
          <span key={`e-${i}`} className="px-2 text-gray-400">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={page===p ? "page" : undefined}
            className={[
              "group relative grid place-items-center",
              "h-9 w-9 rounded-full border",
              "bg-white text-gray-700",
              "transition-transform duration-150 ease-out",
              "hover:scale-[1.35] hover:shadow-md hover:border-indigo-300",
              page===p ? "bg-indigo-600 text-white border-indigo-600 shadow-md scale-110" : "border-gray-200",
            ].join(" ")}
            title={`Página ${p}`}
          >
            <span className="text-[12px] font-medium">{p}</span>
            <span className="pointer-events-none absolute inset-0 rounded-full ring-0 group-hover:ring-2 group-hover:ring-indigo-200"></span>
          </button>
        ))}
      </div>
    </div>
  );
}


export default function SectionCategory() {
  const { sectionKey, categorySlug } = useParams();
  const cfg = SECTIONS[sectionKey];
  const cpt = cfg?.cptSlug;
  const catLabel = cfg?.categories.find(c => c.slug === categorySlug)?.label || "";

  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [totalItems, setTotalItems] = useState(0);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalItems / PAGE_SIZE)), [totalItems]);

  useEffect(() => { setPage(1); }, [sectionKey, categorySlug]);


  useEffect(() => {
    let mounted = true;
    if (!cpt || !catLabel) return;
    const cacheKey = `${cpt}::${catLabel}`;
    (async () => {
      if (countsCache.has(cacheKey)) { setTotalItems(countsCache.get(cacheKey)); return; }
      try {
        let count = 0, wpPage = 1, totalWPPages = Infinity;
        while (wpPage <= totalWPPages) {
          const url = `${API_BASE}/${cpt}?per_page=${COUNT_PAGE_SIZE}&page=${wpPage}&orderby=date&order=desc`;
          const res = await axios.get(url);
          totalWPPages = parseInt(res.headers["x-wp-totalpages"] || "1", 10);
          count += res.data.filter(it => String(it.acf?.categoria || "").trim()
            .localeCompare(catLabel, undefined, { sensitivity: "base" }) === 0
          ).length;
          wpPage++;
        }
        countsCache.set(cacheKey, count);
        if (mounted) setTotalItems(count);
      } catch {
        if (mounted) setTotalItems(0);
      }
    })();
    return () => { mounted = false; };
  }, [cpt, catLabel]);


  useEffect(() => {
    let mounted = true;
    if (!cpt || !catLabel) return;
    (async () => {
      setLoading(true); setErr(null);
      try {
        const skip = (page - 1) * PAGE_SIZE;
        let collected = [], seen = 0, wpPage = 1, totalWPPages = Infinity;
        while (collected.length < PAGE_SIZE && wpPage <= totalWPPages) {
          const url = `${API_BASE}/${cpt}?per_page=${WP_PAGE_SIZE}&page=${wpPage}&_embed&orderby=date&order=desc`;
          const res = await axios.get(url);
          totalWPPages = parseInt(res.headers["x-wp-totalpages"] || "1", 10);
          const pagePosts = res.data
            .filter(it => String(it.acf?.categoria || "").trim()
              .localeCompare(catLabel, undefined, { sensitivity: "base" }) === 0)
            .sort((a,b) => {
              const fa = Number(String(a.acf?.fecha || "").replace(/\D/g,"")) || 0;
              const fb = Number(String(b.acf?.fecha || "").replace(/\D/g,"")) || 0;
              return fb - fa;
            });

          for (const it of pagePosts) {
            if (seen < skip) { seen++; continue; }
            if (collected.length < PAGE_SIZE) collected.push(it);
            else break;
          }
          if (collected.length < PAGE_SIZE) wpPage++; else break;
        }
        const enriched = await enrichWithImages(collected);
        if (mounted) setItems(enriched);
      } catch (e) {
        console.error(e);
        if (mounted) setErr("No se pudieron cargar los contenidos.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [cpt, catLabel, page]);

  if (!cfg) return null;

  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
        Listado de {catLabel || "contenidos"}
      </h1>

      {loading && <div className="text-gray-600">Cargando…</div>}
      {err && <div className="text-red-600">{err}</div>}
      {!loading && !err && items.length === 0 && (
        <div className="text-gray-600">No hay elementos para mostrar.</div>
      )}

      {!loading && !err && items.length > 0 && (
        <div className="space-y-6">
          {items.map((n) => {
            const hasImage = Boolean(n._image);
            const href = `${n.id}`;
            return (
              <article key={n.id} className={hasImage ? "grid grid-cols-[240px_1fr] gap-6 items-start" : "block"}>
                {hasImage && (
                  <Link to={href} className="w-[240px] block" aria-label="Ver detalle">
                    <div className="bg-white rounded-lg shadow border border-gray-200 p-2">
                      <img src={n._image} alt={n.acf?.titulo || n.title?.rendered || "Contenido"}
                           className="w-full h-[180px] object-cover rounded" loading="lazy" />
                    </div>
                  </Link>
                )}

                <div className="min-w-0">
                  <Link to={href}>
                    <h2 className="text-[28px] leading-tight text-gray-900 hover:underline">
                      {n.acf?.titulo || n.title?.rendered}
                    </h2>
                  </Link>

                  <div className="mt-2 text-[14px] text-gray-600">{fmtDate(n.acf?.fecha)}</div>
                  <div className="mt-1 text-amber-700">#{catLabel}</div>

                  {n.acf?.descripcion && (
                    <p className="mt-2 text-gray-700 line-clamp-3">{n.acf.descripcion}</p>
                  )}

                  <div className="mt-3">
                    <Link to={href} className="inline-block px-3 py-2 rounded border hover:bg-gray-50 text-sm">
                      Leer más
                    </Link>
                  </div>
                </div>

                {hasImage ? <div className="col-span-2"><hr className="mt-2 border-gray-200" /></div> : <hr className="mt-4 border-gray-200" />}
              </article>
            );
          })}
        </div>
      )}

      <DockPagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}
