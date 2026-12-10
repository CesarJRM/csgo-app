const FilterItem = ({ filter, setFilter, limit, setLimit, rarity, setRarity, rarities = [] }) => (
  <div className="FilterItem">
    <input
      type="text"
      placeholder="Buscar por nombre..."
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    />

    {rarities.length > 0 && (
      <select
        className="filter-rarity"
        value={rarity}
        onChange={(e) => setRarity(e.target.value)}
        aria-label="Filtrar por rareza"
      >
        <option value="">Todas las rarezas</option>
        {rarities.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
    )}

    <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
      <option value={5}>5</option>
      <option value={10}>10</option>
      <option value={50}>50</option>
      <option value={100}>100</option>
    </select>
  </div>
)

export default FilterItem