
const diapositivas = [
  {
    titulo: 'Noche de luces',
    texto: 'La ciudad se llena de color en diciembre.',
    imagen: 'https://static.vecteezy.com/system/resources/thumbnails/043/175/680/small/ai-generated-a-close-up-view-of-colorful-christmas-light-bulbs-radiating-a-festive-glow-that-brings-the-holiday-spirit-to-life-photo.jpg', 
  },
  {
    titulo: 'Nieve y hogar',
    texto: 'Chocolate caliente y manta para las noches frías.',
    imagen: 'https://static.vecteezy.com/system/resources/thumbnails/050/785/232/small/cozy-living-room-decorated-for-christmas-with-lit-fireplace-and-snowy-scene-outside-windows-photo.jpg',
  },
  {
    titulo: 'Papá Noel',
    texto: 'La visita más esperada por los niños.',
    imagen: 'https://t3.ftcdn.net/jpg/10/26/81/12/360_F_1026811204_zXd4DdgfxiRUYzt8rGt3dL1H7dsrga6d.jpg',
  },
]

// Carrusel hecho con Bootstrap (clases y atributos data-bs-*)
function Carrusel() {
  return (
    <section>
      <h2>Momentos navideños</h2>

      <div id="carruselNavidad" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {diapositivas.map((d, i) => (
            <button
              key={d.titulo}
              type="button"
              data-bs-target="#carruselNavidad"
              data-bs-slide-to={i}
              className={i === 0 ? 'active' : ''}
              aria-current={i === 0 ? 'true' : undefined}
              aria-label={d.titulo}
            ></button>
          ))}
        </div>

        <div className="carousel-inner">
          {diapositivas.map((d, i) => (
            <div
              key={d.titulo}
              className={'carousel-item' + (i === 0 ? ' active' : '')}
            >
              <img className="d-block w-100" src={d.imagen} alt={d.titulo} />
              <div className="carousel-caption caption-navidad">
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </section>
  )
}

export default Carrusel
