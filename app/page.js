'use client'

import { useState } from 'react'

const shoes = [
  {
    id: 1,
    name: 'Urban Runner Pro',
    price: 129.99,
    category: 'Running',
    image: '🏃',
    description: 'Lightweight running shoes with superior cushioning'
  },
  {
    id: 2,
    name: 'Classic Leather Oxford',
    price: 159.99,
    category: 'Formal',
    image: '👞',
    description: 'Handcrafted leather shoes for elegant occasions'
  },
  {
    id: 3,
    name: 'Street Style Sneaker',
    price: 99.99,
    category: 'Casual',
    image: '👟',
    description: 'Trendy sneakers perfect for everyday wear'
  },
  {
    id: 4,
    name: 'Adventure Hiking Boot',
    price: 189.99,
    category: 'Outdoor',
    image: '🥾',
    description: 'Durable boots built for tough terrain'
  },
  {
    id: 5,
    name: 'Sport Training Shoe',
    price: 119.99,
    category: 'Athletic',
    image: '👟',
    description: 'Versatile training shoes for all workouts'
  },
  {
    id: 6,
    name: 'Comfort Loafer',
    price: 89.99,
    category: 'Casual',
    image: '👞',
    description: 'Slip-on comfort for relaxed style'
  }
]

export default function Home() {
  const [cart, setCart] = useState([])
  const [filter, setFilter] = useState('All')

  const categories = ['All', ...new Set(shoes.map(shoe => shoe.category))]

  const addToCart = (shoe) => {
    setCart([...cart, shoe])
  }

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  const filteredShoes = filter === 'All'
    ? shoes
    : shoes.filter(shoe => shoe.category === filter)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <header style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '20px 40px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ margin: 0, fontSize: '32px' }}>👟 Sole Stride</h1>
          <div style={{
            backgroundColor: '#34495e',
            padding: '10px 20px',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            🛒 Cart ({cart.length}) - ${total.toFixed(2)}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ marginBottom: '15px', color: '#2c3e50' }}>Filter by Category</h2>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                style={{
                  padding: '10px 20px',
                  backgroundColor: filter === category ? '#3498db' : '#ecf0f1',
                  color: filter === category ? 'white' : '#2c3e50',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: filter === category ? 'bold' : 'normal',
                  transition: 'all 0.3s'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '30px',
          marginBottom: '40px'
        }}>
          {filteredShoes.map(shoe => (
            <div key={shoe.id} style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '80px', textAlign: 'center', margin: '20px 0' }}>
                {shoe.image}
              </div>
              <h3 style={{ margin: '10px 0', color: '#2c3e50' }}>{shoe.name}</h3>
              <p style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>
                {shoe.description}
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '15px'
              }}>
                <span style={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  color: '#27ae60'
                }}>
                  ${shoe.price}
                </span>
                <button
                  onClick={() => addToCart(shoe)}
                  style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold'
                  }}
                >
                  Add to Cart
                </button>
              </div>
              <div style={{
                marginTop: '10px',
                padding: '5px 10px',
                backgroundColor: '#ecf0f1',
                borderRadius: '5px',
                fontSize: '12px',
                color: '#7f8c8d',
                textAlign: 'center'
              }}>
                {shoe.category}
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '30px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ marginTop: 0, color: '#2c3e50' }}>Shopping Cart</h2>
            {cart.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                borderBottom: '1px solid #ecf0f1'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <span style={{ fontSize: '30px' }}>{item.image}</span>
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#2c3e50' }}>{item.name}</div>
                    <div style={{ color: '#7f8c8d', fontSize: '14px' }}>{item.category}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60' }}>
                    ${item.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeFromCart(index)}
                    style={{
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      padding: '8px 15px',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div style={{
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '2px solid #2c3e50',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>
                Total:
              </span>
              <span style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60' }}>
                ${total.toFixed(2)}
              </span>
            </div>
            <button style={{
              width: '100%',
              marginTop: '20px',
              backgroundColor: '#27ae60',
              color: 'white',
              border: 'none',
              padding: '15px',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Checkout
            </button>
          </div>
        )}
      </main>

      <footer style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        textAlign: 'center',
        padding: '30px',
        marginTop: '60px'
      }}>
        <p style={{ margin: 0 }}>© 2024 Sole Stride. Premium shoes for every occasion.</p>
      </footer>
    </div>
  )
}
