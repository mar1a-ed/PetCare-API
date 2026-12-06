import { servicoService } from "../services/servicoService.js";

export const servicoController = {
    async create(req, res){
        try{
            const servico = await servicoService.create(req.body);
            return res.status(201).json(servico);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async findServicosAtivos(req, res){
        try{
            const servicos = await servicoService.findServicosAtivos();
            return res.json(servicos);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async findAll(req, res){
        try{
            const servicos = await servicoService.findAll();
            return res.json(servicos);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async update(req, res){
        try{
            const servico = await servicoService.update(req.params.id, req.body);
            return res.json(servico);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    },

    async delete(req, res){
        try{
            const servico = await servicoService.delete(req.params.id);
            return res.json({ message: 'Serviço removido.' });
        }catch(erro){
            console.error(erro);
            return res.status(erro.status).json({ message: erro.message });
        }
    }
};