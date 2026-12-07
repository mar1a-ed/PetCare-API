import { useEffect, useState } from "react"

function AbaAdminUsuarios({ avisar, atualizarQtd }){
    const [usuarios, setUsuarios] = useState([]);

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };

    const carregarUsuarios = async() => {
        try{
            const res = await fetch('http://localhost:3000/usuarios', { headers: headersAuth });

            if(res.ok){
                const dados = await res.json();
                setUsuarios(dados);

                if(atualizarQtd){
                    atualizarQtd(dados.length);
                    }
            }
        }catch(erro){
            console.error('Erro ao carregar usuários:', erro);
        }
    };

    useEffect(() => {
        carregarUsuarios();
    }, []);

    const alterarRole = async(id, novaRole) => {
        const res = await fetch(`http://localhost:3000/usuarios/${id}/role`, {
            method: 'PATCH',
            headers: headersAuth,
            body: JSON.stringify({ role: novaRole })
        });

        if(res.ok){
            avisar(`Perfil atualizado para ${novaRole}`);
            carregarUsuarios();
        }else{
            const erro = await res.json();
            alert(erro.message || 'Erro ao alterar perfil.');
        }
    };

    const excluirUsuario = async(id) => {
        if(!window.confirm('Deseja realmente remover este usuário?')){
            return;
        }

        const res = await fetch(`http://localhost:3000/usuarios/${id}`, {
            method: 'DELETE',
            headers: headersAuth
        });

        if(res.ok){
            avisar('Usuário excluído com sucesso.');
            carregarUsuarios();
        }else{
            const erro = await res.json();
            alert(erro.message || 'Erro ao excluir usuário.');
        }
    };

    return(
        <div className="painel-card">
            <h3>Usuários</h3>
            {usuarios.length === 0 ? (
                <p className="texto-vazio">Nenhum usuário encontrado.</p>
            ) : (
                <div className="lista-itens">
                    {usuarios.map((usuario) => (
                        <div key={usuario.id} className="item-box">
                            <div>
                                <strong>{usuario.nome}</strong> ({usuario.role})
                                <p>E-mail: {usuario.email} . Telefone: {usuario.telefone}</p>
                                <p>Pets: {usuario._count?.pets ?? 0} . Agendamentos: {usuario._count?.agendamentos ?? 0}</p>
                            </div>
                            <div className="item-botoes">
                                <select value={usuario.role} onChange={(e) => alterarRole(usuario.id, e.target.value)} className="select-status">
                                    <option value='Cliente'>Cliente</option>
                                    <option value='Admin'>Admin</option>
                                </select>
                                <button type="button" className="btn-excluir" onClick={() => excluirUsuario(usuario.id)}>Excluir</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AbaAdminUsuarios;