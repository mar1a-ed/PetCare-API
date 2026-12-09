import { usuarioService } from '../services/usuarioService.js';

export const usuarioController = { 
    async cadastro(req, res){
        try{
            const usuario = await usuarioService.cadastro(req.body);
            return res.status(201).json({ message: 'Conta criada com sucesso!', usuario });
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async login(req, res){
        try{
            const dados = await usuarioService.login(req.body);
            return res.json(dados);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async findById(req, res){
        try{
            const usuario = await usuarioService.findById(req.params.id, req.usuario);
            return res.json(usuario);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async findAll(req, res){
        try{
            const usuarios = await usuarioService.findAll();
            return res.json(usuarios);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async update(req, res){
        try{
            const usuario = await usuarioService.update(req.params.id, req.usuario, req.body);
            return res.json(usuario);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async updateRole(req, res){
        try{
            const usuario = await usuarioService.updateRole(req.params.id, req.usuario, req.body.role);
            return res.json(usuario);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async delete(req, res){
        try{
            await usuarioService.delete(req.params.id, req.usuario);
            return res.json({ message: 'Usuario removido com sucesso.' });
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    }
};