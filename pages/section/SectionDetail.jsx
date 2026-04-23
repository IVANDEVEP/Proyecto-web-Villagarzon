import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { API_BASE, SECTIONS } from "../../config/sections.config";

const normDate = (v) => /^\d{8}$/.test(v) ? `${v.slice(0,4)}-${v.slice(4,6)}-${v.slice(6,8)}` : v || "";
const fmtDate = (v) => {
  const iso = normDate(v); if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("es-ES", { day:"2-digit", month:"2-digit", year:"numeric" });
};
const parseAcfImage = (ref) => {
  if (!ref) return { id:null, url:null };
  if (typeof ref === "string" && /^https?:\/\//i.test(ref)) return { id:null, url:ref };
  if (typeof ref === "object") return { id: (ref.ID||ref.id)||null, url: ref.url||ref.source_url||null };
  if (typeof ref === "number") return { id: ref, url:null };
  return { id:null, url:null };
};


function BreadcrumbBar({ sectionKey, categoryLabel, currentTitle }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#f7f7f7] border border-amber-200 shadow-sm mb-6">
      <div className="flex items-center gap-3 px-4 md:px-6 py-4">
        <div className="shrink-0 w-8 h-8 grid place-items-center rounded-full bg-amber-700 text-white">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5">
            <path d="M12 3 3 11h2v10h6V15h2v6h6V11h2L12 3z" fill="currentColor"/>
          </svg>
        </div>
        <nav className="text-[15px] md:text-base font-medium">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="text-amber-800 hover:underline">Inicio</Link></li>
            <li className="text-amber-700">/</li>
            <li><Link to={`/inicio/${sectionKey}`} className="text-amber-800 hover:underline">{SECTIONS[sectionKey]?.title}</Link></li>
            <li className="text-amber-700">/</li>
            <li><Link to=".." relative="path" className="text-amber-800 hover:underline">{categoryLabel}</Link></li>
            <li className="text-amber-700">/</li>
            <li className="text-gray-900 font-semibold">{currentTitle}</li>
          </ol>
        </nav>
      </div>
    </div>
  );
}

export default function SectionDetail() {
  const { sectionKey, categorySlug, id } = useParams();
  const navigate = useNavigate();
  const cfg = SECTIONS[sectionKey];
  const label = cfg?.categories.find(c => c.slug === categorySlug)?.label || "Contenido";
  const cpt = cfg?.cptSlug;

  const [data, setData] = useState(null);
  const [img, setImg] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const url = `${API_BASE}/${cpt}/${id}?_embed`;
        const r = await axios.get(url);
        if (!mounted) return;
        const n = r.data;
        const acfImg = parseAcfImage(n.acf?.imagen);
        const embedded = n._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;

        setImg(acfImg.url || embedded || null);
        setData({
          id: n.id,
          titulo: n.acf?.titulo || n.title?.rendered || "",
          descripcion: n.acf?.descripcion || "",
          categoria: n.acf?.categoria || "",
          fecha: n.acf?.fecha || "",
        });
      } catch (e) {
        console.error(e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [cpt, id]);

  if (loading) return <div className="p-6 text-gray-600">Cargando…</div>;
  if (!data) return <div className="p-6 text-gray-600">No se encontró el contenido.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">

      <BreadcrumbBar
        sectionKey={sectionKey}
        categoryLabel={label}
        currentTitle={data.titulo}
      />


      <div className="flex items-center gap-4 mb-3">
        <button
          onClick={() => navigate(-1)}
          className="rounded-full w-10 h-10 grid place-items-center border hover:bg-gray-50"
          aria-label="Volver"
        >
          ←
        </button>
        <h1 className="text-3xl md:text-5xl font-semibold text-gray-900">{data.titulo}</h1>
      </div>

      <div className="text-amber-700 font-semibold uppercase tracking-wide">
        #{(data.categoria || "").toUpperCase()}
        <span className="ml-3 text-gray-500 normal-case font-normal">{fmtDate(data.fecha)}</span>
      </div>

      <div className={`grid gap-8 mt-8 ${img ? "md:grid-cols-3" : ""}`}>
        {img && (
          <div className="md:col-span-2">
            <img src={img} alt={data.titulo} className="w-full h-auto rounded-lg shadow" loading="lazy" />
          </div>
        )}
        <aside className={img ? "prose max-w-none" : "prose max-w-none md:col-span-3"}>
          {data.descripcion.split(/\n{2,}/).map((p, i) => (
            <p key={i} className="text-gray-700 leading-relaxed">{p}</p>
          ))}
        </aside>
      </div>
    </div>
  );
}
