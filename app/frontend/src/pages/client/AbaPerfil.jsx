import { useState } from "react"

export function AbaPerfil({ usuario, setUsuario, avisar }){
    const [formPerfil, setFormPerfil] = useState({ nome: usuario.nome || '', email: usuario.email || '', telefone: usuario.telefone || '' });

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };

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
    
    return(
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
    )
}