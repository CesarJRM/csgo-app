import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import Status from '../components/Status'

const BASE_URL = 'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en'

const ItemDetailsPage = () => {
  const { type, id } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(`${BASE_URL}/${type}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Fail to fetch data!')
        return res.json()
      })
      .then((data) => {
        setItems(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [type])

  const item = items.find((i) => i.id === id)

  const rarity =
    typeof item?.rarity === 'object' ? item.rarity?.name : item?.rarity

  const rarityColor =
    typeof item?.rarity === 'object' ? item.rarity?.color : undefined

  return (
    <main className="details">
      <Link className="btn btn--ghost" to={`/category/${type}`}>← Volver a {type}</Link>
      <Status loading={loading} error={error} />

      {!loading && !error && !item && <p className="notice">Item no encontrado.</p>}

      {item && (
        <article
          className="detail"
          style={rarityColor ? { '--rarity': rarityColor } : undefined}
        >
          <figure className="detail__media">
            <img src={item.image} alt={item.name} width="250" />
          </figure>
          <div className="detail__info">
            <h1>{item.name}</h1>
            {item.description && <p className="detail__desc">{item.description}</p>}
            <dl className="detail__facts">
              {rarity && (
                <div>
                  <dt>Rareza</dt>
                  <dd><span className="swatch" aria-hidden="true" />{rarity}</dd>
                </div>
              )}
              {item.type && (
                <div>
                  <dt>Tipo</dt>
                  <dd>{item.type}</dd>
                </div>
              )}
              {item.first_sale_date && (
                <div>
                  <dt>Primera venta</dt>
                  <dd>{item.first_sale_date}</dd>
                </div>
              )}
            </dl>
          </div>
        </article>
      )}
    </main>
  )
}

export default ItemDetailsPage