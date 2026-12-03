
import { Link } from 'react-router-dom'
import './Servicos.css'

import banho from '../../assets/banho.jpg'
import tosa from '../../assets/tosa.jpg'
import consulta from '../../assets/consulta.jpg'
import banhoTosa from '../../assets/banho-tosa.jpg'
import vacina from '../../assets/vacina.jpg'

const servicos = [
    {
        nome: 'Banho',
        etiqueta: 'HIGIENE E BEM-ESTAR',
        imagem: banho,
        preco: 'R$ 55,00',
        descricao: 'Mais do que um banho, um momento de cuidado e carinho. Utilizamos produtos adequados para cada tipo de pelagem, garantindo uma limpeza delicada e confortável.',
        itens: ['Produtos específicos para cada pelagem', 'Higienização das patas e orelhas', 'Secagem e escovação cuidadosa', 'Finalização com perfume para pets']
    },
    {
        nome: 'Tosa',
        etiqueta: 'BELEZA E CUIDADO',
        imagem: tosa,
        preco: 'R$ 65,00',
        descricao: 'Cada pet tem seu próprio estilo! Realizamos tosas personalizadas, respeitando as características da pelagem e priorizando sempre o conforto do animal.',
        itens: ['Tosa higiênica', 'Tosa na máquina ou tesoura', 'Cortes personalizados', 'Acabamento e cuidado com a pelagem']
    },
    {
        nome: 'Consulta Veterinária',
        etiqueta: 'SAÚDE E PREVENÇÃO',
        imagem: consulta,
        preco: 'R$ 90,00',
        descricao: 'A saúde do seu melhor amigo merece atenção especial. Oferecemos atendimento veterinário para acompanhar seu desenvolvimento e cuidar do seu bem-estar.',
        itens: ['Avaliação geral de saúde', 'Verificação de peso e temperatura', 'Orientações sobre alimentação', 'Encaminhamento para exames, se necessário']
    },
    {
        nome: 'Banho e Tosa',
        etiqueta: 'CUIDADO COMPLETO',
        imagem: banhoTosa,
        preco: 'R$ 100,00',
        descricao: 'Um atendimento completo para deixar seu pet limpinho, cheiroso e ainda mais bonito. Combinamos higiene e beleza em uma experiência cheia de carinho.',
        itens: ['Banho completo', 'Secagem e escovação', 'Tosa conforme a preferência do tutor', 'Higienização e acabamento']
    },
    {
        nome: 'Vacinação',
        etiqueta: 'PROTEÇÃO E SAÚDE',
        imagem: vacina,
        preco: 'A partir de R$ 80,00',
        descricao: 'Amar também é proteger! A vacinação é essencial para prevenir doenças e proporcionar uma vida mais saudável e segura ao seu companheiro.',
        itens: ['Avaliação antes da vacinação', 'Aplicação de vacinas indicadas', 'Orientação sobre o calendário vacinal', 'Acompanhamento das doses necessárias']
    }
]

function Servicos() {
    return (
        <div id='servicos' className="pagina-servicos">
            <header className="cabecalho-servicos">
                <span>🐾 CONHEÇA NOSSOS SERVIÇOS</span>
                <h1>Um cuidado especial <br /> para quem você ama.</h1>
                <p>Cada pet é único e merece atenção, carinho e cuidados especiais em todos os momentos.</p>

                <div className="botao-agendar-container">
                    <Link to="/agendar" className="botao-agendar-servicos"> Agendar agora → </Link>
                </div>
            </header>

            <main className="lista-servicos">
                {servicos.map((servico, index) => (
                    <section className={`servico ${index % 2 !== 0 ? 'invertido' : ''}`} key={servico.nome}>
                        <div className="foto-servico">
                            <img src={servico.imagem} alt={servico.nome} />
                        </div>

                        <div className="conteudo-servico">
                            <span className="etiqueta-servico">{servico.etiqueta}</span>
                            <h2>{servico.nome}</h2>
                            <p className="descricao-servico">{servico.descricao}</p>

                            <h3>O que oferecemos</h3>
                            <ul>
                                {servico.itens.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>

                            <span className="preco-servico">{servico.preco}</span>
                        </div>
                    </section>
                ))}
            </main>
        </div>
    )
}

export default Servicos

