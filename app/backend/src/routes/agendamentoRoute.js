import { Router } from 'express';
import { agendamentoController } from '../controllers/agendamentoController.js';
import { autenticarToken, somenteAdmin } from '../middlewares/autenticarToken.js';

const router = Router();

router.post('/', autenticarToken, agendamentoController.create);
router.get('/meus', autenticarToken, agendamentoController.findMeusAgendamentos);
router.get('/', autenticarToken, somenteAdmin, agendamentoController.findAll);
router.patch('/:id/status', autenticarToken, somenteAdmin, agendamentoController.update);
router.patch('/:id/cancelar', autenticarToken, agendamentoController.delete);

export default router;