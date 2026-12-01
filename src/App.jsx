import ProductCard from './components/ProductCard'

const products = [
  { id: 1, name: 'Camiseta Titular Selección', price: 85000, stock: 12 },
  { id: 2, name: 'Botines de Fútbol 11', price: 120000, stock: 0 },
  { id: 3, name: 'Pelota Profesional N° 5', price: 45000, stock: 8 },
  { id: 4, name: 'Guantes de Arquero', price: 32000, stock: 5 },
  { id: 5, name: 'Canilleras Profesionales', price: 18000, stock: 0 },
]

function App() {
  const availableProducts = products.filter((product) => product.stock > 0)
  const totalPrice = availableProducts.reduce(
    (total, product) => total + product.price,
    0,
  )

  return (
    <main style={{ padding: '24px', maxWidth: '640px', margin: '0 auto', width: '100%' }}>
      <h1>Tienda de Fútbol</h1>

      <section aria-label="Productos en stock">
        {availableProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            stock={product.stock}
          />
        ))}
      </section>

      <footer style={{ marginTop: '24px', fontSize: '20px', fontWeight: 700 }}>
        Precio total: ${totalPrice}
      </footer>
    </main>
  )
}

export default App
