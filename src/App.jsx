import { Routes, Route } from 'react-router-dom'
import Titulo from './components/Titulo'
import Menu from './components/Menu'
import Redes from './components/Redes'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
import Carrusel from './pages/Carrusel'
import Galeria from './pages/Galeria'
import Regalos from './pages/Regalos'
import Recetas from './pages/Recetas'

function App() {
  return (
    <div className="sitio">
      {/* 1. Sección de títulos */}
      <Titulo />

      {/* 2. Sección del menú */}
      <Menu />

      {/* 3. Contenido (izquierda) + redes sociales (derecha) */}
      <div className="container-fluid cuerpo">
        <div className="row">
          <main className="col-12 col-md-9 contenido">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/carrusel" element={<Carrusel />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/regalos" element={<Regalos />} />
              <Route path="/recetas" element={<Recetas />} />
            </Routes>
          </main>
          <aside className="col-12 col-md-3 redes">
            <Redes />
          </aside>
        </div>
      </div>

      {/* 4. Footer con nombre completo */}
      <Footer />
    </div>
  )
}

export default App
