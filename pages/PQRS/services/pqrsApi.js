const BASE = import.meta.env.VITE_WP_BASE_URL; // ej: https://tu-wp.site

export async function sendPQRS(payload, files=[]) {
  const fd = new FormData();
  fd.append('payload', JSON.stringify(payload));
  files.forEach(f => fd.append('files[]', f));
  const res = await fetch(`${BASE}/wp-json/pqrs/v1/submissions`, {
    method: 'POST',
    body: fd
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
