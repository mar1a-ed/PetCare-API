import { useState, useEffect } from "react";

export function AbaAgendamento({ avisar, atualizarQtd }){
    const [pet, setPet] = useState([]);
    const [servicos, setServicos] = useState([]);
    const [agendamentos, setAgendamentos] = useState([]);
    const [formAgendamento, setFormAgendamento] = useState({ petId: '', servicoId: '', data: '', horario: '', observacoes: '' });

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };

    const carregarDados = async() => {
        try{
            const [resPets, resServicos, resAgendamentos] = await Promise.all([
                fetch('http://localhost:3000/pets/meus', { headers: headersAuth }),
                fetch('http://localhost:3000/servicos'),
                fetch('http://localhost:3000/agendamentos/meus', { headers: headersAuth })
            ]);

            if(resPets.ok){
                setPet(await resPets.json());
            }

            if(resServicos.ok){
                setServicos(await resServicos.json());
            }

            if(resAgendamentos.ok){
                const dadosAgendamento = await resAgendamentos.json();
                setAgendamentos(dadosAgendamento);

                if(atualizarQtd){
                    atualizarQtd(dadosAgendamento.length);
                }
            }

        }catch(err){
            console.error('Erro ao carregar agendamentos:', err);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const createAgendamento = async(e) => {
        e.preventDefault();

        if(!formAgendamento.horario){
            alert('É necessário selecionar um horário para agendar o atendimento.');
            return;
        }

        const res = await fetch('http://localhost:3000/agendamentos', {
            method: 'POST',
            headers: headersAuth,
            body: JSON.stringify({ petId: Number(formAgendamento.petId), servicoId: Number(formAgendamento.servicoId), data: formAgendamento.data, horario: formAgendamento.horario, observacoes: formAgendamento.observacoes })
        });

        if(res.ok){
            avisar('Agendamento realizado com sucesso!');
            setFormAgendamento({ petId: '', servicoId: '', data: '', horario: '', observacoes: '' });
            carregarDados();
        }else{
            const erro = await res.json();
            alert(erro.message || 'Erro ao realizar agendamento.')
        }
    };

    const cancelarAgendamento = async(id) => {
        if(!window.confirm('Deseja cancelar este agendamento?')){
            return;
        }

        const res = await fetch(`http://localhost:3000/agendamentos/${id}/cancelar`, {
            method: 'PATCH',
            headers: headersAuth
        });

        if(res.ok){
            avisar('Agendamento cancelado!');
            carregarDados();
        }
    };

    return(
        <div className="painel-grid">
            <div className="painel-card">
                <h3>Novo Agendamento</h3>
                {pet.length === 0 ? (
                    <p className="texto-vazio">Cadastre um pet na aba <strong>Meus Pets</strong> para agendar.</p>
                ) : (
                    <form onSubmit={createAgendamento} className="painel-form">
                        <div className="inputs">
                            <label htmlFor="agendamentoPet">Pet *</label>
                            <select id="agendamentoPet" value={formAgendamento.petId} onChange={(e) => setFormAgendamento({ ...formAgendamento, petId: e.target.value })} required>
                                <option value='' disabled>Selecione o pet:</option>
                                {pet.map((item) => (
                                    <option key={item.id} value={item.id}>{item.nome} ({item.especie})</option>
                                ))}
                            </select>
                        </div>
                        <div className="inputs">
                            <label htmlFor="agendamentoServico">Serviço *</label>
                            <select id="agendamentoServico" value={formAgendamento.servicoId} onChange={(e) => setFormAgendamento({ ...formAgendamento, servicoId: e.target.value })} required>
                                <option value='' disabled>Selecione o serviço:</option>
                                {servicos.map((serv) => (
                                    <option key={serv.id} value={serv.id}>{serv.nome} - R$ {Number(serv.preco).toFixed(2)}</option>
                                ))}
                            </select>
                        </div>
                        <div className="inputs">
                            <label>Data *</label>
                            <input type="date" id="agendamentoData" min={new Date().toISOString().split('T')[0]} value={formAgendamento.data} onChange={(e) => setFormAgendamento({ ...formAgendamento, data: e.target.value })} required></input>
                        </div>
                        <div className="inputs">
                            <label>Horário *</label>
                            <div className="horarios-grid">{['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map((hora) => (
                                <button type="button" key={hora} className={formAgendamento.horario === hora ? 'hora-btn selecionada' : 'hora-btn'} onClick={() => setFormAgendamento({ ...formAgendamento, horario: hora })}>{hora}</button>
                                ))}
                            </div>
                        </div>
                        <div className="inputs">
                            <label htmlFor="agendamentoObs">Observações</label>
                            <textarea id="agendamentoObs" rows='3' placeholder="Ex: Alergia a algo..." value={formAgendamento.observacoes} onChange={(e) => setFormAgendamento({ ...formAgendamento, observacoes: e.target.value })}/>
                        </div>
                        <button type="submit" className="botaoCadastrar">Confirmar Agendamento</button>
                    </form>
                )}
            </div>

            <div  className="painel-card">
                <h3>Meus Agendamentos</h3>
                {agendamentos.length === 0 ? (
                    <p className="texto-vazio">Não há agendamentos cadastrados.</p>
                ) : (
                    <div className="lista-itens">
                        {agendamentos.map((ag) => (
                            <div key={ag.id} className="item-box">
                                <div>
                                    <strong>{ag.servico?.nome}</strong> - Pet: {ag.pet?.nome}
                                    <p>Data: {ag.data} às {ag.horario}</p>
                                    {ag.observacoes && <p>Obs: {ag.observacoes}</p>}
                                    <span className={`badge-status status-${ag.status.toLowerCase()}`}>{ag.status}</span>
                                </div>
                                {ag.status !== 'Cancelado' && ag.status !== 'Concluído' && (
                                    <button type="button" className="btn-excluir" onClick={() => cancelarAgendamento(ag.id)}>Cancelar</button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}