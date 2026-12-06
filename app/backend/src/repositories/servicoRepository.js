import prisma from '../config/prisma.js';

export const servicoRepository = {
    create(dados){
        return prisma.servico.create({ data: dados });
    },

    findServicosAtivos(){
        return prisma.servico.findMany({ where: { ativo: true }, orderBy: { id: 'asc' } });
    },

    findAll(){
        return prisma.servico.findMany({ orderBy: { id: 'asc' } });
    },

    findById(id){
        return prisma.servico.findUnique({ where: { id: Number(id) } });
    },

    update(id, dados){
        return prisma.servico.update({ where: { id: Number(id) }, data: dados });
    },

    delete(id){
        return prisma.servico.delete({ where: { id: Number(id) } });
    }
};