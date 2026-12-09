import prisma from '../config/prisma.js';

export const usuarioRepository = {
    create(dados){
        return prisma.usuario.create({ data: dados, select: { id: true, nome: true, email: true, telefone: true, role: true } });
    },

    findById(id){
        return prisma.usuario.findUnique({ where: { id: Number(id) } });
    },

    findByEmail(email){
        return prisma.usuario.findUnique({ where: { email } });
    },

    findAll(){
        return prisma.usuario.findMany({ select: { id: true, nome: true, email: true, telefone: true, role: true, criadoEm: true, _count: { select: { pets: true, agendamentos: true } } }, orderBy: { id: 'desc' } });
    },

    update(id, dados){
        return prisma.usuario.update({ where: { id: Number(id) }, data: dados, select: { id: true, nome: true, email: true, telefone: true, role: true } });
    },

    updateRole(id, role){
        return prisma.usuario.update({ where: { id: Number(id) }, data: { role }, select: { id: true, nome: true, email: true, telefone: true, role: true } });
    },

    delete(id){
        return prisma.usuario.delete({ where: { id: Number(id) } });
    }
};