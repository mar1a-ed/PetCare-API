import prisma from '../config/prisma.js';

export const petRepository = {
    create(dados){
        return prisma.pet.create({ data: dados });
    },

    findByUser(usuarioId){
        return prisma.pet.findMany({ where: { usuarioId: Number(usuarioId) }, orderBy: { id: 'desc' } });
    },

    findAll(){
        return prisma.pet.findMany({ include: { usuario: { select: { id: true, nome: true, email: true } }, orderBy: { id: 'desc' } }});
    },

    findById(id){
        return prisma.pet.findUnique({ where: { id: Number(id) } });
    },

    update(id, dados){
        return prisma.pet.update({ where: { id: Number(id) }, data: dados });
    },

    delete(id){
        return prisma.pet.delete({ where: { id: Number(id) } });
    }
};