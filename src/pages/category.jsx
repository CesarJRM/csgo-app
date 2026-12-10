import { useState, useEffect } from 'react'
import { useParams } from 'react-router'

import FilterItem from '../components/FilterItem'
import ItemCard from '../components/ItemCard'
import Status from '../components/Status'

const BASE_URL =
  'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en'

// La rareza puede venir como objeto ({ name, color }) o como texto
const getRarity = (item) =>
  typeof item.rarity === 'object' ? item.rarity?.name : item.rarity

const CategoryPage = () => {
  const { type = 'skins' } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [rarity, setRarity] = useState('')

  // Se vuelve a ejecutar cada vez que cambia la categoría
  useEffect(() => {
    setLoading(true)
    setError(null)
    setFilter('')
    setRarity('')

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

  // Opciones del filtro: las rarezas que existen en esta categoría
  const rarities = [...new Set(items.map(getRarity).filter(Boolean))].sort()

  const visible = items
    .filter((item) => (item.name || '').toLowerCase().includes(filter.toLowerCase()))
    .filter((item) => !rarity || getRarity(item) === rarity)
    .slice(0, limit)

  return (
    <main className="category">
      <h1 style={{ textTransform: 'capitalize' }}>{type}</h1>

      <FilterItem
        filter={filter}
        setFilter={setFilter}
        limit={limit}
        setLimit={setLimit}
        rarity={rarity}
        setRarity={setRarity}
        rarities={rarities}
      />

      <Status loading={loading} error={error} />

      {!loading && !error && (
        <>
          {visible.length === 0 && <p className="notice">No se encontraron resultados.</p>}
          <div className="grid grid--items">
            {visible.map((item) => (
              <ItemCard key={item.id} item={item} type={type} />
            ))}
          </div>
        </>
      )}
    </main>
  )
}

export default CategoryPage