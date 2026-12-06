import { agendamentoRepository } from '../repositories/agendamentoRepository.js';
import { petRepository } from '../repositories/petRepository.js';
import { servicoRepository } from '../repositories/servicoRepository.js';

export const agendamentoService = {
    async create(usuarioId, { petId, servicoId, data, horario, observacoes }){
        if(!petId || !servicoId || !data || !horario){
            throw { status: 400, message: 'Por favor, preencha os campos obrigatórios para prosseguir com o agendamento.' };
        }

        const pet = await petRepository.findById(petId);
        if(!petId){
            throw { status: 404, message: 'Pet não encontrado.' };
        }

        const servico = await servicoRepository.findById(servicoId);
        if(!servico || !servico.ativo){
            throw { status: 404, message: 'Serviço não encontrado.' };
        }

        if(pet.usuarioId !== Number(usuarioId)){
            throw { status: 403, message: 'Você não tem permissão para agendar serviços para outros pets.' };
        }

        const conflitagem = await agendamentoRepository.findConflitos(data, horario);
        if(conflitagem){
            throw { status: 409, message: 'Data e Horário indisponíveis. Tente outra data e horário.' };
        }

        return await agendamentoRepository.create({ usuarioId: Number(usuarioId), petId: Number(petId), servicoId: Number(servicoId), data, horario, observacoes: observacoes || null, status: 'Pendente' });

    },

    async findMeusAgendamentos(usuarioId){
        return await agendamentoRepository.findMeusAgendamentos(usuarioId);
    },

    async findAll(){
        return await agendamentoRepository.findAll();
    },

    async update(id, status){  
        const statusDisponiveis = ['Pendente', 'Confirmado', 'Concluído', 'Cancelado'];

        if(!statusDisponiveis.includes(status)){
            throw { status: 409, message: 'Status inválido.' };
        }

        const agendamento = await agendamentoRepository.findById(id);

        if(!agendamento){
            throw { status: 404, message: 'Agendamento não encontrado.' };
        }

        return await agendamentoRepository.update(id, status);
    },

    async cancelar(id, usuarioLogado){
        const agendamento = await agendamentoRepository.findById(id);

        if(!agendamento){
            throw { status: 404, message: 'Agendamento não encontrado.' };
        }

        if(agendamento.usuarioId !== Number(usuarioLogado.id) && usuarioLogado.role !== 'Admin'){
            throw { status: 403, message: 'Você não tem permissão para cancelar este agendamento.' };
        }

        if(agendamento.status === 'Concluído'){
            throw { status: 400, message: 'Agendamento já concluído.' };
        }

        return await agendamentoRepository.update(id, 'Cancelado');
    }
}