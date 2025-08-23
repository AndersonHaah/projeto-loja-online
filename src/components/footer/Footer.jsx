import { Link } from 'react-router-dom';
import './Footer.css'
import CarrinhoDeCompras from '../footer/assets/imgs/carrinho-de-compras.png'
import Home from './assets/imgs/casa.png'
import More from './assets/imgs/mais.png'

export default function Footer({ cartCount }) {

    return (
        <div className="footer-container-principal">
            <div className="carrinho">
                <Link to="/carrinho">
                    <button>
                        <p>{ cartCount }</p>
                        <img src={CarrinhoDeCompras} alt="Carrinho de compras" />
                    </button>
                </Link>
            </div>
            <div className="footer-container">
                <Link to="/">
                    <button className="Home">
                        <img src={Home} alt="Inicio" />
                    </button>
                </Link>
                <Link to="/mais">
                    <button>
                        <img src={More} alt="Mais informações" />
                    </button>
                </Link>
            </div>
        </div>)
}