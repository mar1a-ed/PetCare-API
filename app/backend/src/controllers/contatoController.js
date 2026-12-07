import { contatoService } from '../services/contatoService.js';

export const contatoController = {
    async enviar(req, res){
        try{    
            await contatoService.enviar(req.body);
            return res.json({ message: 'Mensagem enviada com sucesso!' });
        }catch(erro){
            console.error(erro);
            return res.status(erro.status || 500).json({ message: erro.message || 'Erro de servidor' });
        }
    }
}