import { Link } from 'react-router'

const icons = {
  skins: <path d="M16 4c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z" />,
  crates: <path d="M4 10l12-6 12 6v14l-12 6-12-6zM4 10l12 6 12-6M16 16v14" />,
  stickers: <path d="M5 5h22v14l-8 8H5zM27 19h-8v8" />,
  agents: <path d="M16 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM6 28c0-6 4-10 10-10s10 4 10 10z" />,
  keys: <path d="M10 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM14 14l14 14M22 22l3-3M26 26l3-3" />,
  collectibles: <path d="M16 5a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM11 21l-3 8 8-4 8 4-3-8" />,
}

const categories = [
  { id: 'skins', label: 'Skins', note: 'Acabados para cada arma', tone: '#8847ff' },
  { id: 'crates', label: 'Cajas', note: 'Cajas listas para abrir', tone: '#4b69ff' },
  { id: 'stickers', label: 'Stickers', note: 'Para decorar tus armas', tone: '#d32ce6' },
  { id: 'agents', label: 'Agentes', note: 'Los operativos de cada bando', tone: '#eb4b4b' },
  { id: 'keys', label: 'Llaves', note: 'Abren las cajas', tone: '#e4ae39' },
  { id: 'collectibles', label: 'Coleccionables', note: 'Pins, monedas y trofeos', tone: '#5e98d9' },
]

const HomePage = () => (
  <main className="home">
    <section className="hero">
      <h1>CS2 Items</h1>
      <p>Explora los objetos de Counter-Strike 2 por categoría.</p>
    </section>

    <div className="grid grid--crates">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          to={`/category/${cat.id}`}
          className="card card--crate"
          style={{ '--rarity': cat.tone }}
        >
          <svg viewBox="0 0 32 32" width="40" height="40" className="card__icon" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
              {icons[cat.id]}
            </g>
          </svg>
          <h3>{cat.label}</h3>
          <p>{cat.note}</p>
        </Link>
      ))}
    </div>
  </main>
)

export default HomePage
