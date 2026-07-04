import { LivroRepositoryMemory } from "../repositories/LivroRepositoryMemory.js";
import { LivroService } from "../services/LivroService.js";
import { LivroController } from "../controllers/LivroController.js";

const repository = new LivroRepositoryMemory();

const service = new LivroService(repository);

const controller = new LivroController(service);

export { controller };