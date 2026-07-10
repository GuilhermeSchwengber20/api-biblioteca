CREATE TABLE IF NOT EXISTS "usuarios" (
	"id" uuid PRIMARY KEY,
	"nome" varchar(255) NOT NULL,
	"email" varchar(255) NOT NULL
);
