const recetas = [
  {
    nombre: 'Panetón casero',
    detalle:
      'Mezcla harina, huevos, mantequilla, azúcar y levadura. Agrega frutas confitadas y pasas, deja leudar dos veces y hornea hasta que dore.',
  },
  {
    nombre: 'Ponche navideño',
    detalle:
      'Hierve agua con canela, clavo de olor, manzana, durazno y piña. Endulza al gusto y sirve caliente.',
  },
  {
    nombre: 'Galletas de jengibre',
    detalle:
      'Combina harina, jengibre, canela, mantequilla y miel. Estira la masa, corta figuras y hornea diez minutos.',
  },
]

function Recetas() {
  return (
    <section>
      <h2>Recetas navideñas</h2>
      <div className="accordion" id="acordeonRecetas">
        {recetas.map((r, i) => (
          <div className="accordion-item" key={r.nombre}>
            <h3 className="accordion-header">
              <button
                className={'accordion-button' + (i === 0 ? '' : ' collapsed')}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#receta${i}`}
                aria-expanded={i === 0}
              >
                {r.nombre}
              </button>
            </h3>
            <div
              id={`receta${i}`}
              className={'accordion-collapse collapse' + (i === 0 ? ' show' : '')}
              data-bs-parent="#acordeonRecetas"
            >
              <div className="accordion-body">{r.detalle}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Recetas
