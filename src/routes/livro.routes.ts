import { Router } from "express";
import { validate } from "../middlewares/validateHandler.js";
import { createLivroSchema, deleteLivroSchema, findByIdLivroSchema, updateLivroSchema } from "../schemas/livro.schema.js";
import { controller } from "../factories/makeLivroController.js";

const router = Router()

router.post("/livros", validate(createLivroSchema), controller.create.bind(controller));
router.put("/livros/:id", validate(updateLivroSchema), controller.update.bind(controller));
router.delete("/livros/:id", validate(deleteLivroSchema), controller.remove.bind(controller));
router.get("/livros/:id", validate(findByIdLivroSchema), controller.findById.bind(controller));
router.get("/livros", controller.findAll.bind(controller));

export default router;

// POST   /livros
// GET    /livros
// GET    /livros/:id
// PUT    /livros/:id
// DELETE /livros/:id