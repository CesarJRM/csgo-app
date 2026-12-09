import { Link } from 'react-router'

const ItemCard = ({ item, type }) => {
  // Solo para el estilo: el color de rareza que trae la API tiñe la tarjeta
  const rarityColor =
    typeof item.rarity === 'object' ? item.rarity?.color : undefined

  return (
    <article
      className="card card--item"
      style={rarityColor ? { '--rarity': rarityColor } : undefined}
    >
      <div className="card__media">
        <img src={item.image} alt={item.name} width="120" loading="lazy" />
      </div>
      <div className="card__body">
        <h3>{item.name}</h3>
        {item.type && <p>{item.type}</p>}
        <Link className="btn" to={`/category/${type}/${item.id}`}>Ver detalles</Link>
      </div>
    </article>
  )
}

export default ItemCard