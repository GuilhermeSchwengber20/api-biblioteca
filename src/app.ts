import express, { Request, Response } from "express"
import { errorHandler } from "./middlewares/errorHandler.js"
import livroRoutes from "./routes/livro.routes.js";
import usuarioRoutes from "./routes/usuario.routes.js"
import emprestimoRoutes from "./routes/emprestimo.routes.js" 

const app = express()

app.use(express.json())

app.get("/", (req: Request, res: Response) => {
    console.log("It works")
    res.send('<span>Hello World</span>');
})

app.use(livroRoutes);
app.use(usuarioRoutes);
app.use(emprestimoRoutes)

app.use(errorHandler);
export { app };