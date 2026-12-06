import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import 'dotenv/config';
import petRoute from './routes/petRoute.js';

const app = express();

const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

app.post('/usuarios', async(req, res) => {
    try{
        const { nome, email, telefone, senha } = req.body;

        const userExist = await prisma.usuario.findUnique({ where: { email } });

        if(userExist){
            return res.status(400).json({ message: 'Existe algum usuário cadastrado com esse e-mail' });
        }

        const senhaHashBcrypt = await bcrypt.hash(senha, 10);

        const novoUser = await prisma.usuario.create({ data: {nome, email, telefone, senha: senhaHashBcrypt, role: 'Cliente' }});
        
        return res.status(201).json({ id: novoUser.id, nome: novoUser.nome, email: novoUser.email, role: novoUser.role });
    }catch(error){
        return res.status(500).json({ message: 'Erro ao cadastrar usuário.' });
    }
});

app.post('/login', async(req, res) => {
    try{
        const { email, senha } = req.body;

        const user = await prisma.usuario.findUnique({ where: { email } });

        if(!user){
            return res.status(401).json({ message: 'Erro. Credenciais inválidas.' });
        }

        const senhaValidada = await bcrypt.compare(senha, user.senha);

        if(!senhaValidada){
            return res.status(401).json({ message: 'Erro. Credenciais inválidas.' });
        }

        const jwtToken = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2d' });

        return res.json({ jwtToken, user: { id: user.id, nome: user.nome, email: user.email, telefone: user.telefone, role: user.role } });

    }catch(error){
        return res.status(500).json({ message: 'Erro ao fazer login.' });
    }
});

app.use('/pets', petRoute);

app.listen(3000, () => {
    console.log('Executando na porta 3000');
});