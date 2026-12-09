import { Link } from 'react-router'

const NotFoundPage = () => (
  <main className="lost">
    <h1>404 - Página no encontrada</h1>
    <Link className="btn" to="/">Volver al inicio</Link>
  </main>
)
export default NotFoundPage
