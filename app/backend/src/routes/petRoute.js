import { Router } from 'express';
import { autenticarToken, somenteAdmin } from '../middlewares/autenticarToken.js';
import { petController} from '../controllers/petController.js';

const router = Router();

router.get('/meus', autenticarToken, petController.findPets);
router.get('/', autenticarToken, somenteAdmin, petController.findAll);
router.post('/', autenticarToken, petController.create);
router.put('/:id', autenticarToken, petController.update);
router.delete('/:id', autenticarToken, petController.delete);

export default router;