import { petRepository } from '../repositories/petRepository.js';

export const petService = {
    async create(usuarioId, { nome, especie, raca, idade }){
        if(!nome || !especie || !raca || !idade){
            throw { status: 400, message: 'Por favor, preencha todos os campos para cadastrar seu Pet.'};
        }

        return await petRepository.create({ nome, especie, raca, idade: String(idade), usuarioId: Number(usuarioId) });
    },

    async findByUser(usuarioId){
        return await petRepository.findByUser(usuarioId);
    },

    async findAll(){
        return await petRepository.findAll();
    },

    async update(id, usuarioLogado, { nome, especie, raca, idade }){
        const pet = await petRepository.findById(id);

        if(!pet){
            throw { status: 404, message: 'Pet não encontrado.'};
        }

        if(pet.usuarioId !== Number(usuarioLogado.id) && usuarioLogado.role !== 'Admin'){
            throw { status: 403, message: 'Você não tem permissão para editar este pet.'};
        }

        return await petRepository.update(id, { nome, especie, raca, idade: String(idade) });
    },

    async delete(id, usuarioLogado){
        const pet = await petRepository.findById(id);

        if(!pet){
            throw { status: 404, message: 'Pet não encontrado.'};
        }

        if(pet.usuarioId !== Number(usuarioLogado.id) && usuarioLogado.role !== 'Admin'){
            throw { status: 403, message: 'Você não tem permissão para remover este Pet.'};
        }

        await petRepository.delete(id);
    }
};
