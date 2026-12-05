import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Navbar.css'
import './Tipografia.css'

function Navbar(){
    const navegar = useNavigate();
    const local = useLocation();
    const usuarioSalvo = localStorage.getItem('usuarioLogado');
    const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;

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

    const handleSair = () => {
            localStorage.removeItem('token');
            localStorage.removeItem('usuarioLogado');
            navegar('/');
    };

    return (
        <header>
            <nav className="navbar">
                <div className="logo" onClick={(e) => secao(e, 'inicio')} style={{cursor: 'pointer'}}></div>

                <ul className="esquerda">
                    <li><a href='#inicio' onClick={(e) => secao(e, 'inicio')}>Início</a></li>
                    <li><a href='#servicos' onClick={(e) => secao(e, 'servicos')}>Serviços</a></li>
                    <li><a href='#agendar' onClick={(e) => secao(e, 'agendar')}>Agendar</a></li>
                    <li><a href='#sobre' onClick={(e) => secao(e, 'sobre')}>Sobre Nós</a></li>
                    <li><a href='#contato' onClick={(e) => secao(e, 'contato')}>Contato</a></li>
                    
                </ul>

                <ul className="direita">
                    {!usuario ?  (
                        <>
                            <li><Link className="criar-conta" to='/cadastro'>Criar Conta</Link></li>
                            <li><Link className='entrar' to='/login'>Entrar</Link></li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link className='criar-conta' to={usuario.role === 'Admin' ? '/admin' : '/cliente'}>
                                {usuario.role === 'Admin' ? 'Painel Admin' : `Olá, ${usuario.nome.split(' ')[0]}`}
                                </Link>
                            </li>
                            <li>
                                <button onClick={handleSair} className='entrar' style={{background: 'none', border: 'none', cursor: 'pointer'}}>Sair</button>
                            </li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    )
}

export default Navbar