import { UsuarioRepositoryMemory } from "../repositories/UsuarioRepositoryMemory.js";
import { UsuarioService } from "../services/UsuarioService.js";
import { UsuarioController } from "../controllers/UsuarioController.js";

const repository = new UsuarioRepositoryMemory();

const service = new UsuarioService(repository);

const controller = new UsuarioController(service);

export { controller }