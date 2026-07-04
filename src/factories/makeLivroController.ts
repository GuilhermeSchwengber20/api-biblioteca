import { livroRepository } from './../repositories/index.js';
import { LivroService } from "../services/LivroService.js";
import { LivroController } from "../controllers/LivroController.js";

const repository = livroRepository;

const service = new LivroService(repository);

const controller = new LivroController(service);

export { controller };