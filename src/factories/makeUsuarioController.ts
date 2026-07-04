import { UsuarioService } from "../services/UsuarioService.js";
import { UsuarioController } from "../controllers/UsuarioController.js";
import { usuarioRepository } from "../repositories/index.js";

const repository = usuarioRepository;

const service = new UsuarioService(repository);

const controller = new UsuarioController(service);

export { controller }