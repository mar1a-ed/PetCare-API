import { servicoService } from "../services/servicoService.js";

export const servicoController = {
    async create(req, res){
        try{
            const servico = await servicoService.create(req.body);
            return res.status(201).json(servico);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async findServicosAtivos(req, res){
        try{
            const servicos = await servicoService.findServicosAtivos();
            return res.json(servicos);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async findAll(req, res){
        try{
            const servicos = await servicoService.findAll();
            return res.json(servicos);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async update(req, res){
        try{
            const servico = await servicoService.update(req.params.id, req.body);
            return res.json(servico);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async delete(req, res){
        try{
            const servico = await servicoService.delete(req.params.id);
            return res.json({ message: 'Serviço removido.' });
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    }
};