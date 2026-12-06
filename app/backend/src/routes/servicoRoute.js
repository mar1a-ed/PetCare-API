import { Router } from 'express';
import { servicoController } from '../controllers/servicoController.js';
import { autenticarToken, somenteAdmin } from '../middlewares/autenticarToken.js';

const router = Router();

router.get('/', servicoController.findServicosAtivos);
router.get('/todos', autenticarToken, somenteAdmin, servicoController.findAll);
router.post('/', autenticarToken, somenteAdmin, servicoController.create);
router.put('/:id', autenticarToken, somenteAdmin, servicoController.update);
router.delete('/:id', autenticarToken, somenteAdmin, servicoController.delete);

export default router;