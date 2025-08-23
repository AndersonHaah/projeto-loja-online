
export default function Navbar({ cartCount, totalPrice }) {

    return (
        <nav className="navbar">
            <h1> 🛒 Minha Loja </h1>
            <div className="summary">
                <span>Itens: {cartCount} </span>
                <span>Total: R$ {totalPrice}</span>
            </div>
        </nav>
    )
}