import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import './PainelCliente.css'

function PainelCliente(){
    const navegar = useNavigate();

    const [abaAberta, setAbaAberta] = useState('pets');
    const [usuario, setUsuario] = useState(null);
    const [pet, setPet] = useState([]);
    const [formPet, setFormPet] = useState({ id: null, nome: '', especie: '', raca: '', idade: '' });
    const [petEdit, setPetEdit] = useState(false);
    const [servicos, setServicos] = useState([]);
    const [agendamentos, setAgendamentos] = useState([]);
    const [formAgendamento, setFormAgendamento] = useState({ petId: '', servicoId: '', data: '', horario: '', observacoes: '' });
    const [formPerfil, setFormPerfil] = useState({ nome: '', email: '', telefone: '' });
    const [aviso, setAviso] = useState('');

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };
    const avisar = (msg) => {
        setAviso(msg);
        setTimeout(() => setAviso(''), 3500);
    }

    useEffect(() => {
        const userSalvo = JSON.parse(localStorage.getItem('usuarioLogado'));

        if(!userSalvo || userSalvo.role !== 'Cliente'){
            navegar('/login');
            return;
        }

        setUsuario(userSalvo);

        setFormPerfil({ nome: userSalvo.nome || '', email: userSalvo.email || '', telefone: userSalvo.telefone || '' });

        carregarTudo();
    }, [navegar]);

    const carregarTudo = async() => {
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
                setAgendamentos(await resAgendamentos.json());
            }

        }catch(err){
            console.error('Erro ao carregar dados do cliente:', err);
        }
    }

    //area dos pets
    const createPet = async(e) => {
        e.preventDefault();
        const url = petEdit ? `http://localhost:3000/pets/${formPet.id}` : 'http://localhost:3000/pets';

        const method = petEdit ? 'PUT' : 'POST';

        const res = await fetch(url, { method, headers: headersAuth, body: JSON.stringify(formPet) });

        if(res.ok){
            avisar(petEdit ? 'Dados do pet atualizados com sucesso!' : 'Pet cadastrado com sucesso');
            setFormPet({ id: null, nome: '', especie: '', raca: '', idade: '' });
            setPetEdit(false);
            carregarTudo();
        }
    }

    const deletePet = async(id) => {
        if(!window.confirm('Deseja remover este pet?')){
            return;
        }
        
        const res = await fetch(`http://localhost:3000/pets/${id}`, { method: 'DELETE', headers: headersAuth });

        if(res.ok){
            avisar('Pet removido!');
            carregarTudo();
        }
    };

    //area de agendamentos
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
            carregarTudo();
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
            carregarTudo();
        }
    };

    //area do perfil do usuario
    const updatePerfil = async(e) => {
        e.preventDefault();

        const res = await fetch(`http://localhost:3000/usuarios/${usuario.id}`, {
            method: 'PUT',
            headers: headersAuth,
            body: JSON.stringify(formPerfil)
        });

        if(res.ok){
            const dadosAtualizados = await res.json();
            const usuarioAtualizado = { ...usuario, ...dadosAtualizados };
            localStorage.setItem('usuarioLogado', JSON.stringify(usuarioAtualizado));
            setUsuario(usuarioAtualizado);
            avisar('Dados atualizados com sucesso!');
        }
    };

    if(!usuario){
        return null;
    }

    return(
        <div className="painel-container">
            <div className="painel-header">
                <span className='sobre-tag'>Área do Cliente</span>
                <h1>Olá, {usuario.nome}</h1>
                <p>Gerencie seus pets, agende horários e acompanhe seus serviços.</p>
            </div>
            {aviso && <div className='sucesso-alert painel-aviso'>{aviso}</div>}
            <div className="painel-abas">
                <button className={abaAberta === 'pets' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('pets')}>Meus Pets ({pet.length})</button>
                <button className={abaAberta === 'agendamentos' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('agendamentos')}>Meus Agendamentos ({agendamentos.length})</button>
                <button className={abaAberta === 'perfil' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('perfil')}>Meu Perfil</button>
            </div>

            {abaAberta === 'pets' && (
                <div className="painel-grid">
                    <div className="painel-card">
                        <h3>{petEdit ? 'Editar Pet' : 'Cadastrar novo Pet'}</h3>

                        <form onSubmit={createPet} className="painel-form">
                            <div className="inputs">    
                                <label htmlFor="nomePet">Nome do Pet *</label>
                                <input type="text" id="nomePet" placeholder="Ex: Luna" value={formPet.nome} onChange={(e) => setFormPet({ ...formPet, nome: e.target.value })} required></input>
                            </div>
                            <div className="inputs">    
                                <label htmlFor="especiePet">Especie do Pet *</label>
                                <select id="especiePet" value={formPet.especie} onChange={(e) => setFormPet({ ...formPet, especie: e.target.value })} required>
                                    <option value="" disabled>Selecione:</option>
                                    <option value="Cachorro">Cachorro</option>
                                    <option value="Gato">Gato</option>
                                    <option value="Outro">Outro</option>
                                </select>
                            </div>
                            <div className="inputs">    
                                <label htmlFor="racaPet">Raça do Pet *</label>
                                <input type="text" id="racaPet" placeholder="Ex: Pastor Alemão" value={formPet.raca} onChange={(e) => setFormPet({ ...formPet, raca: e.target.value })} required></input>
                            </div>
                            <div className="inputs">    
                                <label htmlFor="idadePet">Idade do Pet *</label>
                                <input type="text" id="idadePet" placeholder="Ex: 1 ano, 2 anos..." value={formPet.idade} onChange={(e) => setFormPet({ ...formPet, idade: e.target.value })} required></input>
                            </div>

                            <div className="form-acoes">
                                <button type="submit" className="botaoCadastrar">{petEdit ? 'Salvar Alterações' : 'Cadastrar Pet'}</button>
                                {petEdit && (
                                    <button type="button" className="btn-secundario" onClick={() => { setPetEdit(false); setFormPet({ id: null, nome: '', especie: '', raca: '', idade: '' });}}>Cancelar</button>
                                )}
                            </div>
                        </form>
                    </div>

                    <div className="painel-card">
                        <h3>Meus Pets Cadastrados</h3>
                        {pet.length === 0 ? (
                            <p className="texto-vazio">Não há pets cadastrados.</p>
                        ) : (
                            <div className="lista-itens">
                                {pet.map((item) => (
                                    <div key={item.id} className="item-box">
                                        <div>
                                            <strong>{item.nome}</strong> ({item.especie})
                                            <p>Raça: {item.raca} . Idade: {item.idade}</p>
                                        </div>
                                        <div className="item-botoes">
                                            <button type="button" className="btn-editar" onClick={() => { setFormPet(item); setPetEdit(true); }}>Editar</button>
                                            <button type="button" className="btn-excluir" onClick={() => deletePet(item.id)}>Excluir</button>
                                        </div>
                                    </div>
                                ))}
                            </div>    
                        )}
                    </div>    
                </div>
            )}

            {abaAberta === 'agendamentos' && (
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
                                <button type="submit" className="botatoCadastrar">Confirmar Agendamento</button>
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
            )}

            {abaAberta === 'perfil' && (
                <div className="painel-card" style={{ maxWidth: '520px', margin: '0 auto' }}>
                    <h3>Meus Dados</h3>
                    <form onSubmit={updatePerfil} className='painel-form'>
                        <div className="inputs">
                            <label htmlFor="perfilNome">Nome *</label>
                            <input type="text" id="perfilNome" value={formPerfil.nome} onChange={(e) => setFormPerfil({ ...formPerfil, nome: e.target.value })} required></input>
                        </div>
                        <div className="inputs">
                            <label htmlFor="perfilEmail">E-mail *</label>
                            <input type="email" id="perfilEmail" value={formPerfil.email} onChange={(e) => setFormPerfil({ ...formPerfil, email: e.target.value })} required></input>
                        </div>
                        <div className="inputs">
                            <label htmlFor="perfilTelefone">Telefone *</label>
                            <input type="tel" id="perfilTelefone" value={formPerfil.telefone} onChange={(e) => setFormPerfil({ ...formPerfil, telefone: e.target.value })} required></input>
                        </div>
                        <button type="submit" className="botaoCadastrar">Salvar Alterações</button>
                    </form>
                </div>
            )}

        </div>
    )

}

export default PainelCliente