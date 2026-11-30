import { NavLink } from 'react-router-dom'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/carrusel', texto: 'Carrusel' },
  { to: '/galeria', texto: 'Galería' },
  { to: '/regalos', texto: 'Lista de regalos' },
  { to: '/recetas', texto: 'Recetas' },
]

function Menu() {
  return (
    <nav className="menu">
      <ul className="nav justify-content-center flex-wrap">
        {enlaces.map((e) => (
          <li className="nav-item" key={e.to}>
            <NavLink
              to={e.to}
              end
              className={({ isActive }) =>
                'nav-link' + (isActive ? ' activo' : '')
              }
            >
              {e.texto}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Menu
