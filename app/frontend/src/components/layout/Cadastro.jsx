import { useState } from "react";
import { useNavigate, Link } from 'react-router-dom'
import './Cadastro.css'
import './Tipografia.css'

function Cadastro(){
    const navegar = useNavigate();

    const [dadosForm, setDadosForm] = useState({
        nome: '', email: '', telefone: '', senha: '', confirmarSenha: ''
    });

    const [erro, setErro] = useState('');

    const [carregando, setCarregando] = useState(false);

    const mudarHandle = (e) => {
        setDadosForm({...dadosForm, [e.target.name]: e.target.value});
    };

    const submitHandle = async (e) => {
        e.preventDefault();
        setErro('');
    

        if(dadosForm.senha != dadosForm.confirmarSenha){
            setErro('As senhas devem ser iguais!');
            return;
        }

        setCarregando(true);

        try{
            const response = await fetch('http://localhost:3000/usuarios/cadastro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: dadosForm.nome,
                    email: dadosForm.email,
                    senha: dadosForm.senha,
                    telefone: dadosForm.telefone
                })
            });

            const dadosJson = await response.json();

            if(!response.ok){
                throw new Error(dadosJson.message || 'Erro.');
            }

            alert('Você registrou-se com sucesso! Para continuar, faça login.');
            navegar('/login');
        }catch(err){
            setErro(err.message);
        }finally{
            setCarregando(false);
        }
    }

    return(
        <div className="autenticacao-container">
            <div className="autenticacao-card">
                <h2 className="autenticacao-titulo">Faça seu cadastro:</h2>
                <p className="autenticacao-subtitulo">Cadastre-se para agendar serviços e cuidados essenciais para seu animalzinho.</p>
                {erro && <div className="alert-erro">{erro}</div>}
                <form onSubmit={submitHandle} className="autenticacao-form">
                    <div className="inputs">
                        <label htmlFor="nome">Nome</label>
                        <input type="text" id="nome" name="nome" value={dadosForm.nome} onChange={mudarHandle} required></input>
                    </div>
                    <div className="inputs">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" placeholder="seuemail@email.com" value={dadosForm.email} onChange={mudarHandle} required></input>
                    </div>
                    <div className="inputs">
                        <label htmlFor="telefone">Telefone</label>
                        <input type="tel" id="telefone" name="telefone" placeholder="(34) 12345-7890" value={dadosForm.telefone} onChange={mudarHandle} required></input>
                    </div>
                    <div className="inputs">
                        <label htmlFor="senha">Senha</label>
                        <input type="password" id="senha" name="senha" value={dadosForm.senha} onChange={mudarHandle} required></input>
                    </div>
                    <div className="inputs">
                        <label htmlFor="confirmarSenha">Confirmar Senha</label>
                        <input type="password" id="confirmarSenha" name="confirmarSenha" value={dadosForm.confirmarSenha} onChange={mudarHandle} required></input>
                    </div>
                    <button type="submit" className="botaoCadastrar" disabled={carregando}>
                        {carregando ? 'Cadastrando...' : 'Criar Conta'}
                    </button>
                </form>
                
                <p className="autenticacao-footer">
                    Já é cadastrado? <Link to='/login'>Entre já</Link>
                </p>
            </div>
        </div>
    )

}

export default Cadastro