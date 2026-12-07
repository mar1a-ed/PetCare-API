import { servicoRepository } from "../repositories/servicoRepository.js";

export const servicoService = {
    async create({ nome, descricao, preco }){
        if(!nome || !descricao || preco === undefined || preco === ''){
            throw { status: 400, message: 'Preencha os campos para criar um serviço.' };
        }

        const precoNumber = Number(preco);

        if(isNaN(precoNumber) || precoNumber < 0){
            throw { status: 400, message: 'Por favor, informe um preço válido (maior que 0).' };
        }

        return await servicoRepository.create({ nome, descricao, preco: precoNumber, ativo: true });
    },

    async findServicosAtivos(){
        return await servicoRepository.findServicosAtivos();
    },

    async findAll(){
        return await servicoRepository.findAll();
    },

    async update(id, { nome, descricao, preco, ativo }){
        const servico = await servicoRepository.findById(id);

        if(!servico){
            throw { status: 404, message: 'Serviço não encontrado.' };
        }

        return await servicoRepository.update(id, { nome: nome ?? servico.nome, descricao: descricao ?? servico.descricao, preco: preco !==undefined ? Number(preco) : servico.preco, ativo: ativo ?? servico.ativo });
    },

    async delete(id){
        const servico = await servicoRepository.findById(id);

        if(!servico){
            throw { status: 404, message: 'Serviço não encontrado.' };
        }

        await servicoRepository.delete(id);
    } 
};