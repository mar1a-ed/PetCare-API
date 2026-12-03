import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'
import './Tipografia.css'

function Navbar(){
    const navegar = useNavigate();
    const local = useLocation();

    const secao = (e, idSecao) => {
        e.preventDefault();

        if(local.pathname === '/'){
            const elemento = document.getElementById(idSecao);
            
            if(elemento){
                elemento.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }else{
            navegar('/');

            setTimeout(() => {
                const elemento = document.getElementById(idSecao);

                if(elemento){
                    elemento.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }, 100);
        }
    };

    return (
        <header>
            <nav className="navbar">
                <div className="logo"></div>

                <ul className="esquerda">
                    <li><a href='#inicio' onClick={(e) => secao(e, 'inicio')}>Início</a></li>
                    <li><a href='#servicos' onClick={(e) => secao(e, 'servicos')}>Serviços</a></li>
                    <li><a href='#agendar' onClick={(e) => secao(e, 'agendar')}>Agendar</a></li>
                    <li><a href='#sobre' onClick={(e) => secao(e, 'sobre')}>Sobre Nós</a></li>
                    <li><a href='#contato' onClick={(e) => secao(e, 'contato')}>Contato</a></li>
                    
                </ul>

                <ul className="direita">
                    <li><Link className="criar-conta" to='/cadastro'>Criar Conta</Link></li>
                    <div className="user-icon"></div>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar