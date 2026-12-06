import { useEffect, useState } from "react"

function AbaAdminUsuarios({ atualizarQtd }){
    const [usuarios, setUsuarios] = useState([]);

    const jwtToken = localStorage.getItem('token');

    useEffect(() => {
        const carregarUsuarios = async() => {
            try{
                const res = await fetch('http://localhost:3000/usuarios', { headers: { 'Authorization': `Bearer ${jwtToken}` } });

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

        carregarUsuarios();
    }, []);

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
                                <p>Pets: {usuario._count?.pets ?? 0} . Agendamentos: {usuarios._count?.agendamentos ?? 0}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default AbaAdminUsuarios;