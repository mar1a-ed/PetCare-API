import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Cadastro.css';
import './Tipografia.css';

function Login(){
    const navegar = useNavigate();

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    const handleEnviar = async(e) => {
        e.preventDefault();
        setErro('');
        setCarregando(true);

        try{
            const response = await fetch('http://localhost:3000/usuarios/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, senha }) });

            const dadosJson = await response.json();

            if(!response.ok){
                throw new Error(dadosJson.message);
            }

            const usuarioLogado = dadosJson.usuario || dadosJson.user;
            const token = dadosJson.token || dadosJson.jwtToken;

            localStorage.setItem('token', token);
            localStorage.setItem('usuarioLogado', JSON.stringify(usuarioLogado));

            if(usuarioLogado?.role === 'Admin'){
                navegar('/admin');
            }else{
                navegar('/cliente');
            }

        }catch(err){
            setErro(err.message);
        }finally{
            setCarregando(false);
        }
    };

    return(
        <div className='autenticacao-container'>
            <div className='autenticacao-card'>
                <h2 className='autenticacao-titulo'>Faça Login</h2>
                <p className='autenticacao-subtitulo'>
                    Acesse sua conta para agendar serviços e cuidar de seu animalzinho.
                </p>
                {erro && <div className='alert-erro'>{erro}</div>}
                <form onSubmit={handleEnviar} className='form-login'>
                    <div className='inputs'>
                        <label htmlFor='email'>E-mail:</label>
                        <input type='email' id='email' placeholder='seuemail@email.com' value={email} onChange={(e) => setEmail(e.target.value)} required></input>
                    </div>
                    <div className='inputs'>
                        <label htmlFor='senha'>Senha:</label>
                        <input type='password' id='senha' placeholder='Sua senha' value={senha} onChange={(e) => setSenha(e.target.value)} required></input>
                    </div>
                    <button type='submit' className='botaoCadastrar' disabled={carregando}>{carregando ? 'Entrando...' : 'Entrar'}</button>
                </form>
                
                <p className='auth-footer'>
                    Não tem cadastro? <Link to='/cadastro'>Criar Conta</Link>
                </p>
            </div>
        </div>
    )
}

export default Login