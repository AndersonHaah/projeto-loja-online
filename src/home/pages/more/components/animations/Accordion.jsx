import { useState } from 'react';
import './Accordion.css';

const Accordion = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const items = [
        {
            question: "Sobre nós",
            answer: (<p>
                Nossa História
                A <strong>AHSTORE</strong> nasceu da paixão em transformar lares em refúgios de conforto e estilo. Acreditamos que os objetos que nos cercam têm o poder de contar histórias, inspirar momentos e refletir nossa personalidade. Foi com essa visão que começamos nossa jornada, buscando itens únicos e de alta qualidade que fossem mais do que simples produtos: <strong>seriam peças que fazem parte da sua vida.</strong>
                <br />
                <br />
                <strong>● Nossa Missão</strong>
                <br />
                Nossa missão é simples: oferecer a você uma curadoria de produtos que unem funcionalidade, design e durabilidade. Queremos ser a sua referência para tudo o que torna um espaço mais acolhedor, seja com uma caneca térmica que mantém sua bebida favorita na temperatura ideal, ou com um acessório que adiciona um toque de charme à sua casa.
                <br />
                <br />
                <strong>● Nossos Valores</strong>
                <br />
                <strong>Qualidade:</strong> Selecionamos cada item com rigor, garantindo que ele seja feito para durar e superar suas expectativas.
                <br />
                <br />
                <strong>Design:</strong> Acreditamos que a beleza está nos detalhes. Nossos produtos são escolhidos com atenção ao design, combinando estética e praticidade.
                <br />
                <br />
                <strong>Conexão:</strong> Queremos construir uma comunidade com você. Estamos sempre abertos a ouvir suas histórias e a entender como nossos produtos se encaixam na sua rotina.
                <br />
                <br />
                <strong>Seja bem-vindo(a) à família AHSTORE. Estamos felizes em fazer parte da sua história!</strong>
            </p>
            )
        },
        {
            question: "Fale Conosco",
            answer: (
                <p>
                    <strong>Estamos sempre prontos para te ajudar! Se você tem alguma dúvida, sugestão ou apenas quer conversar, entre em contato. Sua opinião é muito importante para nós.</strong>
                    <br />
                    <br />
                    <strong>● Atendimento ao Cliente</strong>
                    <br />
                    <strong>Email:</strong> atendimento@ahstore.com.br
                    <br />
                    <strong>Telefone:</strong> (85) 99999-9999 <strong>(Horário de Atendimento: Segunda a Sexta, das 9h às 18h)</strong>
                    <br />
                    <br />
                    <strong>● Redes Sociais</strong>
                    <br />
                    Nos siga nas nossas redes sociais para ficar por dentro das novidades, promoções e conteúdos exclusivos!
                    <br />
                    <strong>Instagram:</strong> @AHStore
                    <br />
                    <strong>Facebook:</strong> /@AHStore
                    <br />
                    <br />
                    <strong>● Endereço Físico</strong>
                    <br />
                    Se preferir, você pode nos encontrar no nosso escritório.
                    <br />
                    <strong>Endereço:</strong> Rua Fictícia, 123 - Sala 45 - Centro, Fortaleza - CE


                </p>
            )
        },
        {
            question: "Sobre o projeto",
            answer: (
                <div>
                    <h3>Sobre o Projeto</h3>
                    <p>
                        Este projeto de e-commerce foi desenvolvido com foco em criar uma experiência de compra moderna e fluida. Como desenvolvedor Front-end, o objetivo foi construir uma aplicação robusta e visualmente atraente, utilizando as seguintes tecnologias:
                    </p>
                    <ul>
                        <li><strong>React:</strong> A base da aplicação, estruturada em componentes reutilizáveis para garantir uma arquitetura organizada e de fácil manutenção.</li>
                        <li><strong>React Router DOM:</strong> Utilizado para gerenciar a navegação entre as diferentes telas da loja, como a página inicial e o carrinho de compras.</li>
                        <li><strong>Framer Motion:</strong> A biblioteca responsável por todas as animações e transições do projeto, como as que ocorrem ao adicionar itens ao carrinho, proporcionando uma interface dinâmica e responsiva.</li>
                        <li><strong>Swiper:</strong> Uma ferramenta para criar o carrossel de promoções na página inicial, otimizando a exibição de conteúdo.</li>
                        <li><strong>Gerenciamento de Estado:</strong> A loja utiliza useState e useEffect para gerenciar o carrinho de compras e outras funcionalidades interativas, garantindo que a experiência do usuário seja consistente.</li>
                    </ul>
                    <p>
                        Este projeto representa uma base sólida em desenvolvimento de interfaces, combinando design e funcionalidade para entregar uma experiência de usuário de alta qualidade.
                    </p>

                    <div className="about-links">
                        <h4>Redes e Portfólio</h4>
                        <p>
                            Para saber mais sobre minha trajetória e outros projetos, confira os links abaixo:
                        </p>
                        <ul>
                            <li><strong>Instagram:</strong> <a href="https://instagram.com/anderson.haah" target="_blank" rel="noopener noreferrer">@anderson.haah</a></li>
                            <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/anderson-pereira-83a797215/" target="_blank" rel="noopener noreferrer">linkedin.com/in/anderson-pereira-83a797215</a></li>
                            <li><strong>Portfólio:</strong> <a href="https://andersonhaah.github.io/anderson-haah-portfolio/" target="_blank" rel="noopener noreferrer">andersonhaah.github.io/anderson-haah-portfolio/</a></li>
                        </ul>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="accordion-container">
            {items.map((item, index) => (
                <div key={index} className="accordion-item">
                    <button
                        onClick={() => toggleAccordion(index)}
                        className="accordion-header"
                    >
                        <span>{item.question}</span>
                        <span className={`accordion-icon ${openIndex === index ? 'rotate' : ''}`}>
                            &#9660;
                        </span>
                    </button>

                    <div className={`accordion-content ${openIndex === index ? 'open' : ''}`}>
                        <p>{item.answer}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Accordion;