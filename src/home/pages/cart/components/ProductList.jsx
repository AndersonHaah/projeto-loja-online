import { useState } from 'react'
import { motion, AnimatePresence } from "framer-motion"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'

import ImagesSummary from './images/image-summary/ImagesSummary'
import ImageProduct from './images/image-product/ImageProduct'

import '../components/style/ProductList.css'
const products = [
    { id: 1, name: "Camisa Básica", price: 50, category: "Masculino", discount: true, image: ImageProduct.CamisaM, description: "Camisa básica de algodão, confortável para o dia a dia." },
    { id: 2, name: "Fone Bluetooth", price: 200, category: "Tecnologia", image: ImageProduct.Fonebluetooth, description: "Fone sem fio com alta qualidade de som e bateria duradoura." },
    { id: 3, name: "Boné Preto", price: 30, category: "Masculino", image: ImageProduct.Bone, description: "Boné preto casual, ajuste traseiro e estilo versátil." },
    { id: 4, name: "Calça Jeans Slim", price: 120, category: "Masculino", discount: true, image: ImageProduct.Calcaslim, description: "Calça jeans slim fit, moderna e resistente." },
    { id: 5, name: "Tênis Esportivo", price: 250, category: "Masculino", image: ImageProduct.Tenis, description: "Tênis leve e confortável, ideal para treinos e caminhadas." },
    { id: 6, name: "Relógio Digital", price: 180, category: "Masculino", image: ImageProduct.Relogio, description: "Relógio digital à prova d’água com várias funções." },
    { id: 7, name: "Mochila Casual", price: 90, category: "Unissex", image: ImageProduct.Mochila, description: "Mochila prática com vários compartimentos para uso diário." },
    { id: 8, name: "Notebook", price: 3500, category: "Tecnologia", discount: true, image: ImageProduct.Notebook, description: "Notebook potente, ótimo para trabalho e estudos." },
    { id: 9, name: "Smartphone", price: 2500, category: "Tecnologia", image: ImageProduct.Smartphone, description: "Smartphone moderno com câmera avançada e ótimo desempenho." },
    { id: 10, name: "Blusa Feminina", price: 70, category: "Feminino", image: ImageProduct.CamisaF, description: "Blusa leve e confortável, perfeita para o dia a dia." },
    { id: 11, name: "Sandália Feminina", price: 120, category: "Feminino", discount: true, image: ImageProduct.SandaliaF, description: "Sandália elegante e confortável, ideal para o verão." },
    { id: 12, name: "Jaqueta de Couro", price: 400, category: "Masculino", image: ImageProduct.JaquetaDeCouro, description: "Jaqueta estilosa de couro sintético com acabamento premium." },
    { id: 13, name: "Headset Gamer", price: 350, category: "Tecnologia", image: ImageProduct.HeadsetGamer, description: "Headset gamer com som surround e microfone de alta qualidade." },
    { id: 14, name: "Teclado Mecânico", price: 280, category: "Tecnologia", image: ImageProduct.TecladoMecanico, description: "Teclado mecânico retroiluminado, ideal para gamers." },
    { id: 15, name: "Mouse Gamer", price: 150, category: "Tecnologia", discount: true, image: ImageProduct.MouseGamer, description: "Mouse gamer ergonômico com alta precisão." },
    { id: 16, name: "Sofá 3 Lugares", price: 2200, category: "Casa", image: ImageProduct.Sofa, description: "Sofá espaçoso e confortável, ideal para sala de estar." },
    { id: 17, name: "Cadeira Gamer", price: 1200, category: "Casa", discount: true, image: ImageProduct.CadeiraGamer, description: "Cadeira ergonômica com design gamer e ajuste de altura." },
    { id: 18, name: "Ventilador", price: 200, category: "Casa", image: ImageProduct.Ventilador, description: "Ventilador silencioso e potente, com diferentes velocidades." },
    { id: 19, name: "Copo Térmico", price: 80, category: "Unissex", image: ImageProduct.CopoTermico, description: "Copo térmico em inox que mantém a temperatura por horas." },
    { id: 20, name: "Óculos de Sol", price: 150, category: "Unissex", image: ImageProduct.OculosDeSol, description: "Óculos de sol com proteção UV e design moderno." },
    { id: 21, name: "Bolsa Feminina", price: 220, category: "Feminino", discount: true, image: ImageProduct.BolsaF, description: "Bolsa espaçosa e elegante, ideal para uso diário." },
    { id: 22, name: "Sapato Social", price: 300, category: "Masculino", image: ImageProduct.SapatoSocial, description: "Sapato social de couro legítimo, confortável e elegante." },
    { id: 23, name: "Vestido Floral", price: 180, category: "Feminino", discount: true, image: ImageProduct.Vestido, description: "Vestido leve com estampa floral, ideal para ocasiões especiais." },
    { id: 24, name: "Quadro Decorativo", price: 250, category: "Decoração", discount: true, image: ImageProduct.Quadro, description: "Quadro decorativo moderno para sala ou quarto." },
    { id: 25, name: "Luminária de Mesa", price: 180, category: "Decoração", image: ImageProduct.LamparinaDeMesa, description: "Luminária de mesa com design minimalista e luz ajustável." },
    { id: 26, name: "Tapete Sala", price: 600, category: "Decoração", discount: true, image: ImageProduct.Tapete, description: "Tapete macio e elegante, perfeito para sala de estar." },
    { id: 27, name: "Vaso de Cerâmica", price: 90, category: "Decoração", image: ImageProduct.Vaso, description: "Vaso decorativo em cerâmica, ideal para plantas ou flores." },
    { id: 28, name: "Espelho de Parede", price: 350, category: "Decoraçao", discount: true, image: ImageProduct.Espelho, description: "Espelho grande de parede, design moderno e elegante." },
    { id: 29, name: "Cortina Blackout", price: 220, category: "Casa", image: ImageProduct.CortinaBlackout, description: "Cortina blackout que bloqueia a luz e garante privacidade." },
    { id: 30, name: "Abajur Moderno", price: 270, category: "Decoração", image: ImageProduct.LamparinaModerna, description: "Abajur moderno com iluminação suave para decoração." }
];



export default function ProducList({ addToCart }) {
    const [filteredProducts, setFilteredProducts] = useState(products)

    const forCategory = (category) => {
        if (category === "Todos") {
            setFilteredProducts(products)
        } else {
            setFilteredProducts(products.filter((p) => p.category === category))
        }
    }

    const forCategoryAndDiscount = (category) => {
        setFilteredProducts(products.filter((p) => p.category === category && p.discount === true))
    }

    return (
        <div className="product-list-box">
            <div className="summary">
                <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
                    modules={[Autoplay]}
                    autoplay={{
                        delay: 5500,
                        disableOnInteraction: false
                    }}
                    className='carousel-box'
                >
                    <SwiperSlide className='carousel'>
                        <img src={ImagesSummary.SemanaGamer} alt="Promoção Tecnologia" onClick={() => forCategoryAndDiscount("Tecnologia")} />
                    </SwiperSlide>
                    <SwiperSlide className='carousel'>
                        <img src={ImagesSummary.PromoClothesM} alt="Promoção Roupas" onClick={() => forCategoryAndDiscount("Masculino")} />
                    </SwiperSlide>
                    <SwiperSlide className='carousel'>
                        <img src={ImagesSummary.PromoClothesF} alt="Promoção decoração de casa" onClick={() => forCategoryAndDiscount("Feminino")} />
                    </SwiperSlide>
                    <SwiperSlide className='carousel'>
                        <img src={ImagesSummary.PromoDecoration} alt="Promoção decoração de casa" onClick={() => forCategoryAndDiscount("Casa")} />
                    </SwiperSlide>
                </Swiper>

                <div className="category-list">
                    <button className="products" onClick={() => forCategory("Todos")}>
                        <img src={ImagesSummary.Todos} alt="Todos" />
                        <p>Todos os produtos</p>
                    </button>
                    <button className="products" onClick={() => forCategory("Tecnologia")}>
                        <img src={ImagesSummary.Technology} alt="Tecnologia" />
                        <p>Tecnologia</p>
                    </button>
                    <button className="products" onClick={() => forCategory("Masculino")}>
                        <img src={ImagesSummary.ClothesM} alt="Roupas Masculinas" />
                        <p>Roupas Masculinas</p>
                    </button>
                    <button className="products" onClick={() => forCategory("Feminino")}>
                        <img src={ImagesSummary.ClothesF} alt="Roupas Femininas" />
                        <p>Roupas Femininas</p>
                    </button>
                    <button className="products" onClick={() => forCategory("Unissex")}>
                        <img src={ImagesSummary.AccesoriesM} alt="Unissex" />
                        <p>Unissex</p>
                    </button>
                    <button className="products" onClick={() => forCategory("Decoração")}>
                        <img src={ImagesSummary.Decoration} alt="Decoração" />
                        <p>Decoração</p>
                    </button>
                    <button className="products" onClick={() => forCategory("Casa")}>
                        <img src={ImagesSummary.Home} alt="Casa" />
                        <p>Casa</p>
                    </button>
                </div>
            </div>
            <div className='cart-summary'>
                <img src={ImagesSummary.SemanaGamer} alt="Promoção Tecnologia" onClick={() => forCategoryAndDiscount("Tecnologia")} />

            </div>
            <div className="products-list-container">
                <div className="products-list-items">
                    {filteredProducts.map((product) => (

                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 120 }}
                            key={product.id}
                            className="item">
                            <div className='product-list'>
                                <img src={product.image} alt={product.name} className='productlist-img' />
                                <div className="product-name">{product.name}</div>
                                <div className="product-description">{product.description}</div>
                                <div className="price-product">
                                    {product.discount ? (
                                        <div>
                                            <span style={{ fontSize: "0.7em", textDecoration: "line-through", color: "gray", marginLeft: "5px" }}>
                                                R$ {product.price.toFixed(2).replace('.', ',')}
                                            </span>
                                            <span className="value">
                                                <span className="currency">R$</span>
                                                <span style={{ color: "#00b900" }}>{Math.floor(product.price * 0.5)}</span>
                                                <span className="cents" style={{ color: "#00b900" }} >,{String((product.price * 0.8).toFixed(2).split('.')[1])}</span>
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="value">
                                            <span className="currency">R$</span>
                                            <span > {Math.floor(product.price)} </span>
                                            <span className="cents">,{String(product.price.toFixed(2).split('.')[1])}</span>
                                        </span>
                                    )}

                                    <button className='button-acc' onClick={() => {
                                        if (product.discount) {
                                            addToCart({ ...product, price: product.price * 0.5 });
                                        } else {
                                            addToCart(product);
                                        }
                                    }}>
                                        <img src={ImageProduct.ButtonAcc} alt="Adicionar ao carrinho" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                    ))}
                </div>
            </div>


        </div>
    )
}