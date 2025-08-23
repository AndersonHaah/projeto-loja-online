import React, { useState } from 'react';
import Header from '../../../components/header/Header';
import Footer from '../../../components/footer/Footer';
import ProducList from '../cart/components/ProductList';
import Cart from '../cart/components/Cart';

function Homepage({ addToCart, cartCount }) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <div className='container-principal'>
      <Header />
      <ProducList addToCart={addToCart} />
      <Footer cartCount={cartCount} />
    </div>
  );
}

export default Homepage;