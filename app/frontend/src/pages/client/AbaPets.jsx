import { useState, useEffect } from "react";   

export function AbaPets({ avisar, atualizarQtd }){
    const [pet, setPet] = useState([]);
    const [formPet, setFormPet] = useState({ id: null, nome: '', especie: '', raca: '', idade: '' });
    const [petEdit, setPetEdit] = useState(false);

    const jwtToken = localStorage.getItem('token');
    const headersAuth = { 'Content-Type': 'application/json', 'Authorization': `Bearer ${jwtToken}` };

    const carregarPets = async() => {
        try{
            const res = await fetch('http://localhost:3000/pets/meus', { headers: headersAuth });

            if(res.ok){
                const dados = await res.json();
                setPet(dados);

                if(atualizarQtd){
                    atualizarQtd(dados.length);
                }
            }
        }catch(err){
            console.error('Erro ao carregar seus pets:', err);
        }
    };

    useEffect(() => {
        carregarPets();
    }, []);
    
    const createPet = async(e) => {
        e.preventDefault();
        const url = petEdit ? `http://localhost:3000/pets/${formPet.id}` : 'http://localhost:3000/pets';

        const method = petEdit ? 'PUT' : 'POST';

        const res = await fetch(url, { method, headers: headersAuth, body: JSON.stringify(formPet) });

        if(res.ok){
            avisar(petEdit ? 'Dados do pet atualizados com sucesso!' : 'Pet cadastrado com sucesso');
            setFormPet({ id: null, nome: '', especie: '', raca: '', idade: '' });
            setPetEdit(false);
            carregarPets();
        }
    }

    const deletePet = async(id) => {
        if(!window.confirm('Deseja remover este pet?')){
            return;
        }
        
        const res = await fetch(`http://localhost:3000/pets/${id}`, { method: 'DELETE', headers: headersAuth });

        if(res.ok){
            avisar('Pet removido!');
            carregarPets();
        }
    };

    return(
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
    )
}
