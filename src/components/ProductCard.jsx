export default function ProductCard({ name, price, stock }) {
  const hasStock = Boolean(stock) && stock > 0

  const cardStyle = {
    backgroundColor: hasStock ? '#d4edda' : '#f8d7da',
    color: hasStock ? '#155724' : '#721c24',
    border: `1px solid ${hasStock ? '#c3e6cb' : '#f5c6cb'}`,
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '12px',
    textAlign: 'left',
  }

  return (
    <article style={cardStyle}>
      <h2 style={{ margin: '0 0 8px', color: 'inherit' }}>{name}</h2>
      <p style={{ margin: '4px 0' }}>Precio: ${price}</p>
      <p style={{ margin: '4px 0', fontWeight: 600 }}>
        {hasStock ? `Stock disponible: ${stock}` : 'Sin stock'}
      </p>
    </article>
  )
}
