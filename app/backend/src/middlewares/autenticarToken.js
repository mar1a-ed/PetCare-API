import jwt from 'jsonwebtoken';

export function autenticarToken(req, res, next){
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if(!token){
        return res.status(401).json({ message: 'Acesso negado. Bearer Token não fornecido.' });
    }

    const SECRET_JWT = process.env.JWT_SECRET;

    jwt.verify(token, SECRET_JWT, (err, decoded) => {
        if(err){
            return res.status(403).json({ message: 'Token inválido.' });
        }

        req.usuario = decoded;
        next();
    });
}

export function somenteAdmin(req, res, next){
    if(req.usuario?.role !== 'Admin'){
        return res.status(403).json({ message: 'Acesso restrito somente a administradores.' });
    }
    next();
}