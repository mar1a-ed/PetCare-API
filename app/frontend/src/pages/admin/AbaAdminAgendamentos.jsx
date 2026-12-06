import { useState, useEffect } from "react";

function AbaAdminAgendamentos({ avisar, atualizarQtd }){
    const [agendamentos, setAgendamentos] = useState([]);

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };

    const carregarAgendamentos = async() => {
        try{
            const res = await fetch('http://localhost:3000/agendamentos', { headers: headersAuth });

            if(res.ok){
                const dados = await res.json();
                setAgendamentos(dados);

                if(atualizarQtd){
                    atualizarQtd(dados.length);
                }
            }
        }catch(erro){
            console.error('Erro ao carregar agendamentos:', erro);
        }
    };

    useEffect(() => {
        carregarAgendamentos();
    }, []);

    const updateStatus = async(id, status) => {
        const res = await fetch(`http://localhost:3000/agendamentos/${id}/status`, { method: 'PATCH', headers: headersAuth, body: JSON.stringify({ status: status }) });
        
        if(res.ok){
            avisar(`Status atualizado para ${status}.`);
            carregarAgendamentos();
        }
    };

    return(
        <div className="painel-card">
            <h3>Agendamentos</h3>
            {agendamentos.length === 0 ? (
                <p className="texto-vazio">Nenhum atendimento registrado no sistema.</p>
            ) : (
                <div className="lista-itens">
                    {agendamentos.map((agendamentos) => (
                        <div key={agendamentos.id} className="item-box">
                            <div>
                                <strong>{agendamentos.servico?.nome}</strong> - Pet: {agendamentos.pet?.nome} ({agendamentos.pet?.especie})
                                <p>Tutor: {agendamentos.usuario?.nome} . Telefone: {agendamentos.usuario?.telefone}</p>
                                <p>Data: {agendamentos.data} às {agendamentos.horarios}</p>
                                {agendamentos.observacoes && <p>Obs: {agendamentos.observacoes}</p>}
                            </div>
                            <div className="item-botoes">
                                <select value={agendamentos.status} onChange={(e) => updateStatus(agendamentos.id, e.target.value)} className="select-status">
                                    <option value="Pendente">Pendente</option>
                                    <option value="Confirmado">Confirmado</option>
                                    <option value="Concluído">Concluído</option>
                                    <option value="Cancelado">Cancelado</option>
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}   

export default AbaAdminAgendamentos;