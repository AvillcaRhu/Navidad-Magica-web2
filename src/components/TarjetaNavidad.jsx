function TarjetaNavidad({ titulo, texto, imagen, etiqueta }) {
  return (
    <article className="tarjeta">
      <img src={imagen} alt={titulo} className="tarjeta-img" />
      <div className="tarjeta-cuerpo">
        <span className="tarjeta-etiqueta">{etiqueta}</span>
        <h3>{titulo}</h3>
        <p>{texto}</p>
      </div>
    </article>
  )
}

export default TarjetaNavidad
