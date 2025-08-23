import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css'
import Homepage from './pages/homepage/Homepage'
import More from '../home/pages/more/More'
import CartPage from './pages/cart/CartPage'

function App() {
  const [cart, setCart] = useState([])

  // Função para adicionar produto
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  // Aumenta quantidade de um produto específico
  const increaseQty = (id) => {
    setCart((prev) => prev.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
  }

  // Diminui quantidade de um produto, removendo se chegar a 0
  const decreaseQty = (id) => {
    setCart((prev) => prev.map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item).filter((item) => item.quantity > 0))
  }

  // Remove produto completamente do carrinho
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  // Calcula total de itens
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  // Calcula total em dinheiro
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <Routes>
      <Route path="/" element={
        <Homepage
          addToCart={addToCart}
          cartCount={totalItems} />}
      />
      <Route path="/mais" element={<More />} />
      <Route path="/carrinho" element={
        <CartPage
          cart={cart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          removeFromCart={removeFromCart}
          totalPrice={totalPrice}
          cartCount={totalItems} />}
      />
    </Routes>
  );
}

export default App
