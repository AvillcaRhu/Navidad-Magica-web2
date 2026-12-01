const fotos = [
  { id: 1, nombre: 'Árbol', archivo: 'arbol.jpg' },
  { id: 2, nombre: 'Estrella', archivo: 'estrella.jpg' },
  { id: 3, nombre: 'Regalos', archivo: 'regalos.jpg' },
  { id: 4, nombre: 'Guirnalda', archivo: 'guirnalda.jpg' },
  { id: 5, nombre: 'Muñeco de nieve', archivo: 'nieve.jpg' },
  { id: 6, nombre: 'Campanas', archivo: 'campanas.jpg' },
]

function Galeria() {
  return (
    <section>
      <h2>Galería</h2>
      <div className="row g-3">
        {fotos.map((f) => (
          <div className="col-6 col-lg-4" key={f.id}>
            <img
              className="img-fluid foto"
              src={`/img/${f.archivo}`}
              alt={f.nombre}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Galeria