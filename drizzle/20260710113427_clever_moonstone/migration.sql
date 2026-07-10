CREATE TABLE "emprestimos" (
	"id" uuid PRIMARY KEY,
	"usuarioId" uuid NOT NULL,
	"livroId" uuid NOT NULL,
	"dataEmprestimo" timestamp NOT NULL,
	"dataDevolucao" timestamp,
	"status" varchar(20) NOT NULL
);
--> statement-breakpoint
ALTER TABLE "emprestimos" ADD CONSTRAINT "emprestimos_usuarioId_usuarios_id_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id");--> statement-breakpoint
ALTER TABLE "emprestimos" ADD CONSTRAINT "emprestimos_livroId_livros_id_fkey" FOREIGN KEY ("livroId") REFERENCES "livros"("id");