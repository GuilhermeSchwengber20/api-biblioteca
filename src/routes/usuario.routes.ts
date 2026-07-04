import { Router } from "express";
import { validate } from "../middlewares/validateHandler.js";
import { createUsuarioSchema, deleteUsuarioSchema, findByIdUsuarioSchema, updateUsuarioSchema } from "../schemas/usuario.schema.js";
import { controller } from "../factories/makeUsuarioController.js";
import { controller as emprestimoContoller } from "../factories/makeEmprestimoController.js";
import { findAllByUserIdEmprestimoSchema } from "../schemas/emprestimo.schema.js";

const router = Router()

router.post("/usuarios", validate(createUsuarioSchema), controller.create.bind(controller));
router.put("/usuarios/:id", validate(updateUsuarioSchema), controller.update.bind(controller));
router.delete("/usuarios/:id", validate(deleteUsuarioSchema), controller.remove.bind(controller));
router.get("/usuarios/:id", validate(findByIdUsuarioSchema), controller.findById.bind(controller));
router.get("/usuarios", controller.findAll.bind(controller));

router.get("/usuarios/:id/emprestimos", validate(findAllByUserIdEmprestimoSchema), emprestimoContoller.findAllByUser.bind(emprestimoContoller))

// GET    /usuarios/:id/emprestimos


export default router;
// POST   /usuarios
// GET    /usuarios
// GET    /usuarios/:id
// PUT    /usuarios/:id
// DELETE /usuarios/:id