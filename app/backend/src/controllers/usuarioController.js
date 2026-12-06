import { usuarioService } from '../services/usuarioService.js';

export const usuarioController = { 
    async cadastro(req, res){
        try{
            const usuario = await usuarioService.cadastro(req.body);
            return res.status(201).json({ message: 'Conta criada com sucesso!', usuario });
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async login(req, res){
        try{
            const dados = await usuarioService.login(req.body);
            return res.json(dados);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async findById(req, res){
        try{
            const usuario = await usuarioService.findById(req.params.id);
            return res.json(usuario);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async findAll(req, res){
        try{
            const usuarios = await usuarioService.findAll();
            return res.json(usuarios);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async update(req, res){
        try{
            const usuario = await usuarioService.update(req.params.id, req.usuario, req.body);
            return res.json(usuario);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    }
};