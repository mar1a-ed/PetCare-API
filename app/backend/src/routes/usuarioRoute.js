import { Router } from 'express';
import { usuarioController } from '../controllers/usuarioController.js';
import { autenticarToken, somenteAdmin } from '../middlewares/autenticarToken.js';

const router = Router();

router.post('/cadastro', usuarioController.cadastro);
router.post('/login', usuarioController.login);
router.get('/', autenticarToken, somenteAdmin, usuarioController.findAll);
router.get('/:id', autenticarToken, usuarioController.findById);
router.put('/:id', autenticarToken, usuarioController.update);
router.patch('/:id/role', autenticarToken, somenteAdmin, usuarioController.updateRole);
router.delete('/:id', autenticarToken, somenteAdmin, usuarioController.delete);

export default router;