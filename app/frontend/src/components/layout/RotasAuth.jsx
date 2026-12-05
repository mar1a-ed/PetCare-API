import { Navigate } from 'react-router-dom';

function RotaAuth({ children, role }){
    const jwtToken = localStorage.getItem('token');
    const usuarioSalvo = localStorage.getItem('usuarioLogado');
    
    const usuario = usuarioSalvo ? JSON.parse(usuarioSalvo) : null;

    if(!jwtToken || !usuario){
        return <Navigate to='/login' replace />;
    }

    if(role && usuario.role !== role){
        return <Navigate to='/' replace />;
    }

    return children;
}

export default RotaAuth