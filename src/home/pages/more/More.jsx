import { Link } from 'react-router-dom';
import './More.css'

import Accordion from './components/animations/Accordion';
import Perfil from './components/imgs/copotermico.png'
import Home from './components/imgs/casa.png'

const More = () => {
    return (
        <div className="more-container">
            <div className="more-header">
                <div className="more-img">
                    <img src={Perfil} alt="Foto de Perfil" />
                    <p>ADM AH Store</p>
                </div>
                <div>
                    <Link to="/" className='link-promo'>
                        <button className="promo">
                            APROVEITE NOSSOS ITENS EM PROMOÇÃO
                        </button>
                    </Link>
                </div>
                <div className="more-header-section">
                    <p style={{ textAlign: "Center" }}>Wallet</p>
                    <hr />
                    <p>Saldo: <span className="cedula">R$</span>00,<span className="cents">00</span></p>
                    <hr />
                    <p>Creditos: <span className="cedula">Crd.</span>00,<span className="cents">00</span></p>
                    <hr />
                    <a href="#">Saiba mais sobre como usar seus creditos.</a>
                </div>
            </div>
            <div className="more-options">
                <Link to="/">

                    <button style={{ justifyContent: "center" }}><img src={Home} alt="Icon inicio" /></button>
                </Link>
                <Accordion />
            </div>
        </div>
    )
}

export default More;