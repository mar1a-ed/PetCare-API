import prisma from '../config/prisma.js';

export const agendamentoRepository = {
    create(dados){
        return prisma.agendamento.create({ data: dados, include: { pet: true, servico: true } });
    },

    findById(id){
        return prisma.agendamento.findUnique({ where: { id: Number(id) }, include: { pet:true, servico: true } });
    },

    findMeusAgendamentos(usuarioId){
        return prisma.agendamento.findMany({ where: { usuarioId: Number(usuarioId) }, include: { pet: true, servico: true }, orderBy: { id: 'desc' } });
    },

    findConflitos(data, horario){
        return prisma.agendamento.findFirst({ where: { data, horario, status: { not: 'Cancelado' } } });
    },

    findAll(){
        return prisma.agendamento.findMany({ include: { usuario: {
            select: { id: true, nome: true, email: true, telefone: true }
        }, pet: true, servico: true }, orderBy: { id: 'desc' } });
    },

    update(id, status){
        return prisma.agendamento.update({ where: { id: Number(id) }, data: { status } });
    }
};