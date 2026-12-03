import './Home.css'
import '../../components/layout/Tipografia.css'
import petCapa from '../../assets/Capa-inicio.webp'
import Servicos from './Servicos'
import Agendar from './Agendar'
import Sobre from './Sobre'
import Contato from './Contato'

function Home(){
    return (
        <>
            <div id='inicio'>
                <div className='inicio-sessao'>
                    <div className='inicio-container'>
                        <div className='pets-img'>
                            <img src={petCapa} alt="Pets"/>
                        </div>

                        <div className='inicio-texto'>
                            <h1>Cuide da Saúde e Bem-Estar do seu Bichinho!</h1>
                            <p>Agende seu horário agora mesmo na PetCare.</p>
                            <a href='/sobre' className='saiba-mais'>Saiba +</a>
                        </div>
                    </div>
                </div>
            </div>

            <Servicos />
            <Agendar />
            <Sobre />
            <Contato />
        </>
    )
}

export default Home