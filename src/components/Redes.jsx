const redes = [
  { nombre: 'Facebook', url: 'https://www.facebook.com' },
  { nombre: 'Instagram', url: 'https://www.instagram.com' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com' },
  { nombre: 'YouTube', url: 'https://www.youtube.com' },
  { nombre: 'WhatsApp', url: 'https://www.whatsapp.com' },
]

function Redes() {
  return (
    <section>
      <h2 className="h5">Sígueme</h2>
      <div className="d-grid gap-2">
        {redes.map((r) => (
          <a
            key={r.nombre}
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-red"
          >
            {r.nombre}
          </a>
        ))}
      </div>
    </section>
  )
}

export default Redes
