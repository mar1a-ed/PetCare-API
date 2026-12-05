import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';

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
                fetch('http://localhost:3000/pets/meus', { header: headersAuth }),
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
                <button className={abaAberta === 'pets' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('pets')}>Meus Pets ({pet.lenght})</button>
                <button className={abaAberta === 'agendamentos' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('agendamentos')}>Meus Agendamentos ({agendamentos.lenght})</button>
                <button className={abaAberta === 'perfil' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('perfil')}>Meu Perfil</button>
            </div>
        </div>
    )

}

export default PainelCliente