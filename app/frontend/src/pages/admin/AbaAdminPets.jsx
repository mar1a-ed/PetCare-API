import { useState, useEffect } from 'react';

export function AbaAdminPets({ atualizarQtd }){
    const [pets, setPets] = useState([]);

    const jwtToken = localStorage.getItem('token');

    useEffect(() => {
        const carregarPets = async() => {
            try{
                const res = await fetch('http://localhost:3000/pets', { headers: { 'Authorization': `Bearer ${jwtToken}` } });

                if(res.ok){
                    const dados = await res.json();
                    setPets(dados);

                    if(atualizarQtd){
                        atualizarQtd(dados.length);
                    }
                }
            }catch(erro){
                console.error('Erro ao carregar pets:', erro);
            }
        };

        carregarPets();
    }, []);

    return(
        <div className='painel-card'>
            <h3>Pets</h3>
            {pets.length === 0 ? (
                <p>Nenhum pet cadastrado no sisteam.</p>
            ): (
                <div className='lista-itens'>
                    {pets.map((pet) => (
                        <div key={pet.id} className='item-box'>
                            <div>
                                <strong>{pet.nome}</strong> ({pet.especie} . {pet.raca})
                                <p>Idade: {pet.idade}</p>
                                <p>Tutor: {pet.usuario?.nome} ({pet.usuario?.email})</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
};