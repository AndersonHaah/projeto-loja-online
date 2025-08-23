import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Link } from "react-router-dom"

import '../components/style/Cart.css'
import Images from '../../../../assets/imgs/Images'

export default function Cart({ cart, increaseQty, decreaseQty, removeFromCart, totalPrice, cartCount }) {
    const [show, setShow] = useState(true)

    return (
        <div className="cart-box">
            <div className="cart-container">
                <div className="cart-header">
                    <Link to="/">
                        <button className='back-cart'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="25" fill="#F4F0E4" class="bi bi-chevron-left" viewBox="0 0 16 16">
                                <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0" />
                            </svg>
                        </button>
                    </Link>
                    <span className="cart-header-text">Carrinho de compras</span>
                </div>
                <AnimatePresence>
                    {cart.length === 0 &&
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: "spring", stiffness: 100 }}
                            className="cart-empty"
                        >
                            <Link to="/"><img src={Images.CarrinhoCompras} alt="Carrinho de compras" /></Link>
                            <div className="cart-empty-info">
                                <h5>Adicione produtos.</h5>
                                <p>Temos uma grande variedade de produtos na nossa loja, confira-os.</p>
                                <Link to="/"><a href="#">Conferir produtos</a></Link>
                            </div>
                        </motion.div>
                    }
                </AnimatePresence>
                <AnimatePresence>

                    {cart.map((item) => (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="cart-item"
                            key={item.id}
                        >
                            <div className="info">
                                <img src={item.image} alt={item.name} className='cart-img' />
                            </div>

                            <div className="controls">

                                <p className='item-name'>{item.name}</p>

                                <p className='category'> Categoria: {item.category} </p>

                                <p className="remove-button" onClick={() => removeFromCart(item.id)}>Remover</p>

                                <span className="quantity">{item.quantity}</span>

                                <div className="buttons">

                                    <button className='increase-button' onClick={() => increaseQty(item.id)}>+</button>
                                    <button className='decrease-button' onClick={() => decreaseQty(item.id)}>-</button>

                                </div>


                                <div className="price">R${(item.price * item.quantity).toFixed(2).replace('.', ',')}<span className='x'>x{item.quantity}</span></div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            <AnimatePresence>
                {
                    cart.length > 0 &&

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        exit={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 120 }}
                        className="total-price-box"
                    >
                        <div className="total-price-container">
                            <div className="total-products">
                                <p>Produtos</p>
                                <p>{cartCount}</p>
                            </div>
                            <div className="text-value-container">
                                <p className='total-text'>Total</p>
                                <p className='total-value'>R${totalPrice.toFixed(2).replace('.', ',')}</p>
                            </div>
                            <button className='finish'>Finalizar a compra</button>
                        </div>
                    </motion.div>
                }
            </AnimatePresence>
        </div >

    )
}