import { useState } from 'react'
import { Link, NavLink } from 'react-router'

const Crosshair = () => (
  <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" className="brand__mark">
    <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <circle cx="16" cy="16" r="7.5" />
      <path d="M16 3v6M16 23v6M3 16h6M23 16h6" />
    </g>
    <circle cx="16" cy="16" r="1.8" fill="var(--stamp)" />
  </svg>
)

const Header = () => {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" onClick={close}>
          <Crosshair />
          <span>CS2 Items</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle${open ? ' is-open' : ''}`}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={open ? 'is-open' : ''} onClick={close}>
          <NavLink to="/">Inicio</NavLink>{' '}
          <NavLink to="/category/skins">Skins</NavLink>{' '}
          <NavLink to="/category/crates">Cajas</NavLink>{' '}
          <NavLink to="/category/stickers">Stickers</NavLink>{' '}
          <NavLink to="/category/agents">Agentes</NavLink>{' '}
          <NavLink to="/category/keys">Llaves</NavLink>{' '}
          <NavLink to="/category/collectibles">Coleccionables</NavLink>{' '}
          <NavLink to="/about">¿Quiénes somos?</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header