import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { usuarioRepository } from '../repositories/usuarioRepository.js';

export const usuarioService = {
    async cadastro({ nome, email, telefone, senha }){
        if(!nome || !email || !telefone || !senha){
            throw { status: 400, message: 'Por favor, preencha os campos obrigatórios para prosseguir com seu cadastro.' };
        }

        const usuario = await usuarioRepository.findByEmail(email);

        if(usuario){
            throw { status: 409, message: 'Usuário já existe com este email.' };
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        return await usuarioRepository.create({ nome, email, telefone, senha: senhaHash, role: 'Cliente' });
    },

    async login({ email, senha }){
        if(!email || !senha){
            throw { status: 400, message: 'Preencha os campos obrigatórios.' };
        }

        const usuario = await usuarioRepository.findByEmail(email);

        if(!usuario){
            throw { status: 401, message: 'Informe e-mail válido.' };
        }

        const senhaValidada = await bcrypt.compare(senha, usuario.senha);

        if(!senhaValidada){
            throw { status: 401, message: 'Senha inválida.' };
        }

        const jwtToken = jwt.sign( { id: usuario.id, role: usuario.role }, process.env.JWT_SECRET, { expiresIn: '2d' });
        
        return {token: jwtToken, jwtToken, usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email, telefone: usuario.telefone, role: usuario.role } };
    },

    async findById(id, usuarioLogado){
        if(Number(id) !== Number(usuarioLogado.id) && usuarioLogado.role !== 'Admin'){
            throw { status: 403, message: 'Você não têm permissão para acessar este recurso.' };
        }

        const usuario = await usuarioRepository.findById(id);

        if(!usuario){
            throw { status: 404, message: 'Usuário não encontrado.' };
        }

        const { senha, ...dadosSemSenha } = usuario;
        return dadosSemSenha;
    },

    async findAll(){
        return await usuarioRepository.findAll();
    },

    async update(id, usuarioLogado, { nome, email, telefone }){
        if(Number(id) !== Number(usuarioLogado.id) && usuarioLogado.role !== 'Admin'){
            throw { status: 403, message: 'Você não tem permissão para acessar este recurso.' };
        }

        if(!nome || !email || !telefone){
            throw { status: 400, message: 'Preencha os campos obrigatórios para prosseguir.' };
        }

        const usuario = await usuarioRepository.findById(id);
        if(!usuario){
            throw { status: 404, message: 'Usuário não encontrado.' };
        }

        if(email !== usuario.email){
            const emailEmUso = await usuarioRepository.findByEmail(email);

            if(emailEmUso){
                throw { status: 409, message: 'E-mail já está em uso.' };
            }

        }

        return await usuarioRepository.update(id, { nome, email, telefone });
    },

    async updateRole(id, usuarioLogado, role){
        if(!['Admin', 'Cliente'].includes(role)){
            throw { status: 400, message: 'Role inválido.' };
        }

        if(Number(id) === Number(usuarioLogado.id)){
            throw { status: 403, message: 'Você não tem permissão para acessar este recurso.' };
        }

        const usuario = await usuarioRepository.findById(id);
        if(!usuario){
            throw { status: 404, message: 'Usuário não encontrado.' };
        }

        return await usuarioRepository.updateRole(id, role);
    },

    async delete(id, usuarioLogado){
        if(Number(id) === Number(usuarioLogado.id)){
            throw { status: 403, message: 'Você não tem permissão para acessar este recurso.' };
        }

        const usuario = await usuarioRepository.findById(id);
        if(!usuario){
            throw { status: 404, message: 'Usuário não encontrado.' };
        }

        await usuarioRepository.delete(id);

    }

};