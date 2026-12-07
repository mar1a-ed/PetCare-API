import { Router } from 'express';
import { contatoController } from '../controllers/contatoController.js';

const router = Router();

router.post('/', contatoController.enviar);

export default router;