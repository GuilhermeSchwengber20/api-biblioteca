CREATE TABLE "livros" (
	"id" uuid PRIMARY KEY,
	"titulo" varchar(255) NOT NULL,
	"autor" varchar(255) NOT NULL,
	"ISBN" varchar(255) NOT NULL,
	"quantidadeDisponivel" integer DEFAULT 0
);
