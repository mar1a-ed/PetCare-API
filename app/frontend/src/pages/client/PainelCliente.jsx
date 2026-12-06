import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { AbaAgendamento } from './AbaAgendamento';
import { AbaPets } from './AbaPets';
import { AbaPerfil } from './AbaPerfil';
import './PainelCliente.css'

function PainelCliente(){
    const navegar = useNavigate();

    const [abaAberta, setAbaAberta] = useState('pets');
    const [usuario, setUsuario] = useState(null);
    const [aviso, setAviso] = useState('');
    const [qtdPets, setQtdPets] = useState(0);
    const [qtdAgendamentos, setQtdAgendamentos] = useState(0);

    const avisar = (msg) => {
        setAviso(msg);
        setTimeout(() => setAviso(''), 3500);
    }

    const carregarQuantidadeTotais = async(token) => {
        const headers = { 'Authorization': `Bearer ${token}` };
        
        try{
            const [resPets, resAgendamentos] = await Promise.all([
                fetch('http://localhost:3000/pets/meus', { headers }),
                fetch('http://localhost:3000/agendamentos/meus', { headers })
            ]);

            if(resPets.ok){
                setQtdPets((await resPets.json()).length);
            }

            if(resAgendamentos.ok){
                setQtdAgendamentos((await resAgendamentos.json()).length);
            }

        }catch(erro){
            console.error('Erro ao carregar quantidades totais de dados do painel:', erro);
        }
    }

    useEffect(() => {
        const userSalvo = JSON.parse(localStorage.getItem('usuarioLogado'));
        const token = localStorage.getItem('token');

        if(!userSalvo || userSalvo.role !== 'Cliente'){
            navegar('/login');
            return;
        }

        setUsuario(userSalvo);
        carregarQuantidadeTotais(token);
    }, [navegar]);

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
                <button className={abaAberta === 'pets' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('pets')}>Meus Pets ({qtdPets})</button>
                <button className={abaAberta === 'agendamentos' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('agendamentos')}>Meus Agendamentos ({qtdAgendamentos})</button>
                <button className={abaAberta === 'perfil' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('perfil')}>Meu Perfil</button>
            </div>

            {abaAberta === 'pets' && (
                <AbaPets avisar={avisar} atualizarQtd={setQtdPets} />
            )}

            {abaAberta === 'agendamentos' && (                       
                <AbaAgendamento avisar={avisar} atualizarQtd={setQtdAgendamentos} />
            )}

            {abaAberta === 'perfil' && (
                <AbaPerfil usuario={usuario} setUsuario={setUsuario} avisar={avisar} />
            )}

        </div>
    )
}

export default PainelCliente