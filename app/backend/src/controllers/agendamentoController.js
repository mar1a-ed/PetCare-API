import { agendamentoService } from '../services/agendamentoService.js';

export const agendamentoController = {
    async create(req, res){
        try{
            const agendamento = await agendamentoService.create(req.usuario.id, req.body);
            return res.status(201).json(agendamento);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async findMeusAgendamentos(req, res){
        try{
            const agendamentos = await agendamentoService.findMeusAgendamentos(req.usuario.id);
            return res.json(agendamentos);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async findAll(req, res){
        try{
            const agendamentos = await agendamentoService.findAll();
            return res.json(agendamentos);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async update(req, res){
        try{
            const agendamento = await agendamentoService.update(req.params.id, req.body.status);
            return res.json(agendamento);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    },

    async delete(req, res){
        try{
            const agendamento = await agendamentoService.cancelar(req.params.id, req.usuario);
            return res.json(agendamento);
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    }
};