import TarjetaNavidad from '../components/TarjetaNavidad'

function Inicio() {
  return (
    <section>
      <h2>¡Bienvenidos a la Navidad!</h2>
      <p className="lead">
        Este sitio reúne lo mejor de las fiestas: fotos, ideas para regalar y
        recetas para compartir en familia.
      </p>

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <TarjetaNavidad
            titulo="El árbol"
            etiqueta="Decoración"
            texto="Luces, esferas y una estrella en la punta: el centro de la casa en diciembre."
            imagen="../img/arbol.jpg"
          />
        </div>
        <div className="col-12 col-lg-4">
          <TarjetaNavidad
            titulo="Los regalos"
            etiqueta="Tradición"
            texto="Armá tu lista y marcá lo que ya compraste en la página Lista de regalos."
            imagen="../img/regalos.jpg"
          />
        </div>
        <div className="col-12 col-lg-4">
          <TarjetaNavidad
            titulo="La cena"
            etiqueta="En familia"
            texto="Mirá las recetas para la mesa de Nochebuena en la página Recetas."
            imagen="../img/cena.jpg"
          />
        </div>
      </div>
    </section>
  )
}

export default Inicio
