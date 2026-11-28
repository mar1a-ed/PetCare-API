import { Link } from 'react-router-dom'
import './Navbar.css'
import './Tipografia.css'

function Navbar(){
    return (
        <header>
            <nav className="navbar">
                <div className="logo"></div>

                <ul className="esquerda">
                    <li><Link to='/'>Início</Link></li>
                    <li><Link to='/servicos'>Serviços</Link></li>
                    <li><Link to='/agendar'>Agendar</Link></li>
                    <li><a href='/sobre'>Sobre Nós</a></li>
                    <li><a href='#contato'>Contato</a></li>
                    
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