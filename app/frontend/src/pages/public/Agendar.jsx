import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Agendar.css'

function Agendar() {
    const navegar = useNavigate();
    const [horarioSelecionado, setHorarioSelecionado] = useState('');

    const horarios = [
        '08:00', '09:00', '10:00', '11:00',
        '13:00', '14:00', '15:00', '16:00', '17:00'
    ]

    function enviarFormulario(event) {
        event.preventDefault()

        if (!horarioSelecionado) {
            alert('Selecione um horário para continuar.')
            return
        }

        const usuario = JSON.parse(localStorage.getItem('usuarioLogado'));

        if(usuario?.role === 'Cliente'){
            navegar('/cliente');
        }else if(usuario?.role === 'Admin'){
            navegar('/admin');
        }else{
            alert('Cadastre-se agora ou entre em sua conta para prosseguir com o agendamento.');
            navegar('/login');
        }

        alert('Formulário preenchido! Para confirmar seu agendamento, é necessário conectar o formulário ao sistema de atendimento.')
    }

    return (
        <div id='agendar' className="pagina-agendar">

            <div className="cabecalho-agendar">
                <span>🐾 AGENDAMENTO</span>
                <h1>Agende um horário</h1>
                <p>Escolha o melhor horário para seu pet receber todo o cuidado e carinho que merece!</p>
            </div>

            <form className="form-agendar" onSubmit={enviarFormulario}>

                <div className="campo">
                    <label>Seu nome *</label>
                    <input type="text" placeholder="Digite seu nome" required />
                </div>

                <div className="campo">
                    <label>WhatsApp *</label>
                    <input type="tel" placeholder="(34) 99999-9999" required />
                </div>

                <div className="campo">
                    <label>Nome do pet *</label>
                    <input type="text" placeholder="Digite o nome do seu pet" required />
                </div>

                <div className="campo">
                    <label>Serviço *</label>
                    <select required defaultValue="">
                        <option value="" disabled>Escolha...</option>
                        <option>Banho</option>
                        <option>Tosa</option>
                        <option>Consulta Veterinária</option>
                        <option>Banho e Tosa</option>
                        <option>Vacinação</option>
                    </select>
                </div>

                <div className="campo">
                    <label>Data *</label>
                    <input type="date" required min={new Date().toISOString().split('T')[0]} />
                </div>

                <div className="campo">
                    <label>Horário *</label>
                    <div className="lista-horarios">
                        {horarios.map((horario) => (
                            <button type="button" key={horario}
                                className={horarioSelecionado === horario ? 'horario selecionado' : 'horario'}
                                onClick={() => setHorarioSelecionado(horario)}
                            >
                                {horario}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="campo">
                    <label>Observações</label>
                    <textarea placeholder="Alergia, medo de secador..." rows="4" />
                </div>

                <button type="submit" className="botao-agendar">Solicitar agendamento → </button>
                <p className="aviso-agendar">* Campos obrigatórios</p>

            </form>
        </div>
    )
}

export default Agendar
