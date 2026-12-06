import { useState, useEffect } from "react";

function AbaAdminServicos({ avisar, atualizarQtd }){
    const [servicos, setServicos] = useState([]);
    const [formServicos, setFormServicos] = useState({ id: null, nome: '', descricao: '', preco: '', ativo: true });
    const [edit, setEdit] = useState(false);

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };

    const carregarServicos = async() => {
        try{
            const res = await fetch('http://localhost:3000/servicos/todos', { headers: headersAuth });

            if(res.ok){
                const dados = await res.json();
                setServicos(dados);

                if(atualizarQtd){
                    atualizarQtd(dados.length);
                }
            }
        }catch(erro){
            console.error('Erro ao carregar serviços:', erro);
        }
    };

    useEffect(() => {
        carregarServicos();
    }, []);

    const salvarServico = async(e) => {
        e.preventDefault();
        const url = edit ? `http://localhost:3000/servicos/${formServicos.id}` : 'http://localhost:3000/servicos';
        const method = edit ? 'PUT' : 'POST';

        const res = await fetch(url, { method, headers: headersAuth, body: JSON.stringify({ nome: formServicos.nome, descricao: formServicos.descricao, preco: Number(formServicos.preco), ativo: formServicos.ativo }) });
        
        if(res.ok){
            avisar(edit? 'Serviço atualizado com sucesso.' : 'Serviço cadastrado com sucesso.');
            setFormServicos({ id: null, nome: '', descricao: '', preco: '', ativo: true });
            setEdit(false);
            carregarServicos();
        }
    };

    const excluirServico = async(id) => {
        if(!window.confirm('Deseja excluir este serviço?')){
            return;
        }

        const res = await fetch(`http://localhost:3000/servicos/${id}`, { method: 'DELETE', headers: headersAuth });

        if(res.ok){
            avisar('Serviço removido com sucesso!');
            carregarServicos();
        }else{
            alert('Não foi possível remover este serviço. Verifique se não há agendamentos pendentes.');
        }
    };

    return(
        <div className="painel-grid">
            <div className="painel-card">   
                <h3>{edit ? 'Editar Serviço' : 'Novo Serviço'}</h3>
                <form onSubmit={salvarServico} className="painel-form">
                    <div className="inputs">
                        <label htmlFor="nomeServico">Nome do Serviço *</label>
                        <input type="text" id="nomeServico" placeholder="Ex: Banho e Tosa" value={formServicos.nome} onChange={(e) => setFormServicos({ ...formServicos, nome: e.target.value })} required></input>
                    </div>
                    <div className="inputs">
                        <label htmlFor="descricaoServico">Descrição *</label>
                        <textarea id="descricaoServico" rows="3" placeholder="Detalhes do atendimento..." value={formServicos.descricao} onChange={(e) => setFormServicos({ ...formServicos, descricao: e.target.value })} required/>
                    </div>
                    <div className="inputs">
                        <label htmlFor="precoServico">Preço *</label>
                        <input type="number" id="precoServico" placeholder="Ex: 80.00" value={formServicos.preco} onChange={(e) => setFormServicos({ ...formServicos, preco: e.target.value })} step="0.01" min="0" required></input>
                    </div>

                    {edit && (
                        <div className="inputs">
                            <label htmlFor="ativoServico">Status</label>
                            <select id="ativoServico" value={formServicos.ativo ? 'true' : 'false'} onChange={(e) => setFormServicos({ ...formServicos, ativo: e.target.value === 'true' })}>
                                <option value='true'>Ativo</option>
                                <option value='false'>Inativo</option>
                            </select>
                        </div>
                    )}

                    <div className="form-acoes">
                        <button type="submit" className="botaoCadastrar">{edit ? 'Salvar Alterações' : 'Cadastrar Serviço'}</button>
                        {edit && (
                            <button type="button" className="btn-secundario" onClick={() => {setEdit(false); setFormServicos({ id: null, nome: '', descricao: '', preco: '', ativo: true });}}>Cancelar</button>
                        )}
                    </div>
                </form>
            </div>

            <div className="painel-card">
                <h3>Serviços</h3>
                {servicos.length === 0 ? (
                    <p className="texto-vazio">Nenhum serviço cadastrado.</p>
                ) : (
                    <div className="lista-itens">
                        {servicos.map((servico) => (
                            <div key={servico.id} className="item-box">
                                <div>
                                    <strong>{servico.nome}</strong> - R$ {Number(servico.preco).toFixed(2)}
                                    <p>{servico.descricao}</p>
                                    <span className={`badge-status ${servico.ativo ? 'status-confirmado' : 'status-cancelado'}`}>{servico.ativo ? 'Ativo' : 'Inativo'}</span>
                                </div>
                                <div className="item-botoes">
                                    <button type="button" className="btn-editar" onClick={() => { setFormServicos(servico); setEdit(true) }}>Editar</button>
                                    <button type="button" className="btn-excluir" onClick={() => excluirServico(servico.id)}>Excluir</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AbaAdminServicos;