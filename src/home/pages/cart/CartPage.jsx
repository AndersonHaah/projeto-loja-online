
import Cart from './components/Cart'
import './CartPage.css'

function CartPage({ cart, increaseQty, decreaseQty, removeFromCart, totalItems, totalPrice }) {

    return (
        
        <div>
                <Cart
                    cart={cart}
                    increaseQty={increaseQty}
                    decreaseQty={decreaseQty}
                    removeFromCart={removeFromCart}
                    totalPrice={totalPrice}
                    cartCount={totalItems}
                    
                />
        </div>
    )
}

export default CartPage