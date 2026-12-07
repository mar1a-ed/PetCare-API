import './Contato.css'
import { useState } from 'react'

function Contato(){
    const [form, setForm] = useState({nome: '', email: '', assunto: '', mensagem: ''});
    const [enviando, setEnviando] = useState(false);
    const [enviado, setEnviado] = useState(false);

    const handleMudar = (e) => {
        setForm({...form, [e.target.name]: e.target.value });
    }

    const handleEnviar = async(e) => {
        e.preventDefault();
        setEnviando(true);

        try{
            const res = await fetch('http://localhost:3000/contato', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });

            if(res.ok){
                setEnviado(true);
                setForm({ nome: '', email: '', assunto: '', mensagem: ''});
                setTimeout(() => { setEnviado(false); }, 4000);
            }else{
                const erro = await res.json();
                alert(erro.message);
            }

        }catch(erro){
            console.error('Erro ao conectar:', erro);
            alert('Não foi possível conectar ao servidor.');
        }finally{
            setEnviando(false);
        }
    }

    return(
        <div id='contato' className='contato'>
            <div className='contato-container'>
                <div className='contato-info'>
                    <span className='sobre-tag'>Fale Com a Gente</span>
                    <h2>Ficou com alguma dúvida?</h2>
                    <p>
                        Entre em contato conosco para tirar dúvidas sobre serviços, cuidados especiais ou agendamentos.
                    </p>

                    <ul className='contato-lista'>
                        <li>
                            <strong>Endereço:</strong> Rua Dona Florinda Chapolim Colorado, 67 - Centro
                        </li>
                        <li>
                            <strong>Telefone/WhatsApp:</strong> (34) 99988-7766
                        </li>
                        <li>
                            <strong>E-mail:</strong> contato@petcare.com
                        </li>
                        <li>
                            <strong>Horário de Funcionamento:</strong> Segunda a Sexta, das 08h às 18h
                        </li>
                    </ul>
                </div>

                <div className='contato-card'>
                    <h3>Envie uma mensagem</h3>
                    {enviado && <div className='sucesso-msg'>Mensagem enviada com sucesso! Aguarde que em breve, nossa equipe entrará em contato com você.</div>}

                    <form onSubmit={handleEnviar} className='contato-form'>
                        <div className='inputs'>
                            <label htmlFor='contato-nome'>Seu nome</label>
                            <input type='text' id='contato-nome' name='nome' placeholder='Digite seu nome' value={form.nome} onChange={handleMudar} required></input>
                        </div>
                        <div className='inputs'>
                            <label htmlFor='contato-email'>Seu E-mail</label>
                            <input type='email' id='contato-email' name='email' placeholder='seuemail@email.com' value={form.email} onChange={handleMudar} required></input>
                        </div>
                        <div className='inputs'>
                            <label htmlFor='contato-assunto'>Assunto</label>
                            <input type='text' id='contato-assunto' name='assunto' placeholder='Ex: Dúvida sobre vacinação' value={form.assunto} onChange={handleMudar} required></input>
                        </div>
                        <div className='inputs'>
                            <label htmlFor='contato-mensagem'>Mensagem</label>
                            <textarea id='contato-mensagem' name='mensagem' rows='4' value={form.mensagem} onChange={handleMudar} required></textarea>
                        </div>
                        <button type='submit' className='btn-contato' disabled={enviando}>{enviando ? 'Enviando...' : 'Enviar Mensagem'}</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contato