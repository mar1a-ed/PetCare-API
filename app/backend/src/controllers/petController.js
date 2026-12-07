import { petService } from '../services/petService.js';

export const petController = {
    async create(req, res){
        try{
            const pet = await petService.create(req.usuario.id, req.body);
            return res.status(201).json(pet);
        }catch(error){
            return res.status(error.status || 500).json({ message: error.message || 'Erro de servidor' });
        }
    },

    async findPets(req, res){
        try{
            const pets = await petService.findByUser(req.usuario.id);
            return res.json(pets);
        }catch(error){
            return res.status(error.status || 500).json({ message: error.message || 'Erro de servidor' });
        }
    },

    async findAll(req, res){
        try{
            const pets = await petService.findAll();
            return res.json(pets);
        }catch(error){
            return res.status(error.status || 500).json({ message: error.message || 'Erro de servidor' });
        }
    },

    async update(req, res){
        try{
            const pet = await petService.update(req.params.id, req.usuario, req.body);
            return res.json(pet);
        }catch(error){
            return res.status(error.status || 500).json({ message: error.message || 'Erro de servidor' });
        }
    },

    async delete(req, res){
        try{
            await petService.delete(req.params.id, req.usuario);
            return res.json({ message: 'Pet removido!' });
        }catch(error){
            return res.status(error.status || 500).json({ message: error.message || 'Erro de servidor' });
        }
    }
};