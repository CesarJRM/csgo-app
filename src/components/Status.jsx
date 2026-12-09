const Status = ({ loading, error }) => {
  if (loading)
    return (
      <p className="status" role="status">
        <span className="status__bar" aria-hidden="true" />
        Cargando...
      </p>
    )
  if (error) return <p className="status status--error">Error: {error}</p>
  return null
}

export default Status
