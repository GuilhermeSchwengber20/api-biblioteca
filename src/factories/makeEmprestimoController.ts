import { EmprestimoService } from "../services/EmprestimoService.js";
import { EmprestimoController } from "../controllers/EmprestimoController.js";
import { livroRepository, emprestimoRepository, usuarioRepository } from "../repositories/index.js";

const service = new EmprestimoService(livroRepository, emprestimoRepository, usuarioRepository)

const controller = new EmprestimoController(service);

export { controller }