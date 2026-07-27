// Puente same-origin para el formulario de demo de /piezor/:
// el worker del tasador no expone CORS, así que Pages reenvía el POST.
const UPSTREAM = 'https://tasador-desguace.ggelcano.workers.dev/api/demo';

export async function onRequestPost({ request }) {
  const body = await request.text();
  if (body.length > 10_000) {
    return new Response(JSON.stringify({ error: 'payload_too_large' }), {
      status: 413,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const upstream = await fetch(UPSTREAM, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: { 'Content-Type': 'application/json' },
  });
}
