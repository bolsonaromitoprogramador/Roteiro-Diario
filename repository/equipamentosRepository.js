import { Router } from 'express';
import controller from '../controllers/equipamentosControllers.js';

const router = Router();

router.get('/', controller.buscarTodos);
router.get('/:id', controller.buscarPorId);
router.post('/', controller.inserir);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.deletar);

export default router;