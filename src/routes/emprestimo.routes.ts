import { Router } from "express"
import { validate } from "../middlewares/validateHandler.js";
import { controller } from "../factories/makeEmprestimoController.js";
import { devolucaoEmprestimoSchema, createEmprestimoSchema, findByIdEmprestimoSchema } from './../schemas/emprestimo.schema.js';

const router = Router();

router.post("/emprestimos", validate(createEmprestimoSchema), controller.create.bind(controller))
router.patch("/emprestimos/:id/devolucao", validate(devolucaoEmprestimoSchema), controller.devolver.bind(controller))
router.get("/emprestimos", controller.findAll.bind(controller))
router.get("/emprestimos/:id", validate(findByIdEmprestimoSchema), controller.findById.bind(controller));


export default router;
// POST   /emprestimos
// PATCH  /emprestimos/:id/devolucao
// GET    /emprestimos
// GET    /emprestimos/:id