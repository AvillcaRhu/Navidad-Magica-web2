import { useState } from 'react'

function ListaRegalos() {
  const [texto, setTexto] = useState('')
  const [regalos, setRegalos] = useState([
    { id: 1, nombre: 'Bufanda', comprado: false },
    { id: 2, nombre: 'Libro', comprado: true },
  ])

  const agregar = () => {
    const nombre = texto.trim()
    if (nombre === '') return
    setRegalos([...regalos, { id: Date.now(), nombre, comprado: false }])
    setTexto('')
  }

  const alternar = (id) => {
    setRegalos(
      regalos.map((r) => (r.id === id ? { ...r, comprado: !r.comprado } : r))
    )
  }

  const quitar = (id) => {
    setRegalos(regalos.filter((r) => r.id !== id))
  }

  const comprados = regalos.filter((r) => r.comprado).length

  return (
    <div className="lista-regalos">
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Escribe un regalo"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && agregar()}
        />
        <button className="btn btn-red" onClick={agregar}>
          Agregar
        </button>
      </div>

      <p className="fw-bold">
        Comprados: {comprados} de {regalos.length}
      </p>

      {regalos.length === 0 && <p>Tu lista está vacía. Agrega un regalo.</p>}

      <ul className="list-group">
        {regalos.map((r) => (
          <li
            key={r.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span className={r.comprado ? 'tachado' : ''}>{r.nombre}</span>
            <span>
              <button
                className="btn btn-sm btn-outline-success me-2"
                onClick={() => alternar(r.id)}
              >
                {r.comprado ? 'Desmarcar' : 'Comprado'}
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => quitar(r.id)}
              >
                Quitar
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaRegalos
