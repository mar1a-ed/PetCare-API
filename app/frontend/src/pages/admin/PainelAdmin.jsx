import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import AbaAdminAgendamentos from './AbaAdminAgendamentos';
import { AbaAdminPets } from './AbaAdminPets';
import AbaAdminUsuarios from './AbaAdminUsuarios';
import AbaAdminServicos from './AbaAdminServicos'
import '../client/PainelCliente.css';

function PainelAdmin(){
    const navegar = useNavigate();

    const [abaAberta, setAbaAberta] = useState('agendamentos');
    const [admin, setAdmin] = useState(null);
    const [aviso, setAviso] = useState('');
    const [qtdPets, setQtdPets] = useState(0);
    const [qtdAgendamentos, setQtdAgendamentos] = useState(0);
    const [qtdUsuarios, setQtdUsuarios] = useState(0);
    const [qtdServicos, setQtdServicos] = useState(0);

    const avisar = (msg) => {
        setAviso(msg);
        setTimeout(() => setAviso(''), 3500);
    }

    const carregarQuantidadeTotais = async(token) => {
        const headers = { 'Authorization': `Bearer ${token}` };

        try{
            const [resPets, resAgendamentos, resServicos, resUsuarios] = await Promise.all([
                fetch('http://localhost:3000/pets', { headers }),
                fetch('http://localhost:3000/agendamentos', { headers }),
                fetch('http://localhost:3000/servicos/todos', { headers }),
                fetch('http://localhost:3000/usuarios', { headers })
            ]);

            if(resPets.ok){
                setQtdPets((await resPets.json()).length);
            }

            if(resAgendamentos.ok){
                setQtdAgendamentos((await resAgendamentos.json()).length);
            }

            if(resServicos.ok){
                setQtdServicos((await resServicos.json()).length);
            }

            if(resUsuarios.ok){
                setQtdUsuarios((await resUsuarios.json()).length);
            }
        }catch(erro){
            console.error('Erro ao carregar quantidades de dados do painel:', erro);
        }
    };

    useEffect(() => {
        const userSalvo = JSON.parse(localStorage.getItem('usuarioLogado'));
        const token = localStorage.getItem('token');

        if(!userSalvo || userSalvo.role !== 'Admin' || !token){
            navegar('/login');
            return;
        }

        setAdmin(userSalvo);
        carregarQuantidadeTotais(token);
    }, [navegar]);

    if(!admin){
        return null;
    }

    return(
        <div className="painel-container">
            <div className="painel-header">
                <span className='sobre-tag'>Área Administrativa</span>
                <h1>Olá, {admin.nome}</h1>
                <p>Gerencie agendamentos, serviços oferecidos, pets e clientes cadastrados.</p>
                    </div>
                    {aviso && <div className='sucesso-alert painel-aviso'>{aviso}</div>}
                    <div className="painel-abas">
                        <button className={abaAberta === 'pets' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('pets')}>Pets ({qtdPets})</button>
                        <button className={abaAberta === 'agendamentos' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('agendamentos')}>Agendamentos ({qtdAgendamentos})</button>
                        <button className={abaAberta === 'servicos' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('servicos')}>Serviços ({qtdServicos})</button>
                        <button className={abaAberta === 'usuarios' ? 'aba-btn ativa' : 'aba-btn'} onClick={() => setAbaAberta('usuarios')}>Usuarios ({qtdUsuarios})</button>
                    </div>
        
                    {abaAberta === 'pets' && (
                        <AbaAdminPets avisar={avisar} atualizarQtd={setQtdPets} />
                    )}
        
                    {abaAberta === 'agendamentos' && (                       
                        <AbaAdminAgendamentos avisar={avisar} atualizarQtd={setQtdAgendamentos} />
                    )}
        
                    {abaAberta === 'servicos' && (
                        <AbaAdminServicos avisar={avisar} atualizarQtd={setQtdServicos} />
                    )}

                    {abaAberta === 'usuarios' && (
                        <AbaAdminUsuarios avisar={avisar} atualizarQtd={setQtdUsuarios} />
                    )}
        
                </div>
        )
};

export default PainelAdmin;