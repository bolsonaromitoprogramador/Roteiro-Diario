import {  Router } from "express"
import controller from "../controllers/registroController.js"

const router = Router()

router.get('/', controller.listar),
router.get('/:codReg', controller.listarPorID),
router.post('/', controller.cadastrar),
router.put('/:codReg', controller.alterar),
router.delete('/:codReg', controller.excluir)

export default router