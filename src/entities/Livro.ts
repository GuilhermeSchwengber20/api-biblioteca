export class Livro {

    private _id: string;
    private _titulo: string;
    private _autor: string;
    private _ISBN: string;
    private _quantidadeDisponivel: number;

    constructor(id: string, titulo: string, autor: string, ISBN: string, quantidadeDisponivel: number) {
        this._id = id;
        this._titulo = titulo;
        this._autor = autor;
        this._ISBN = ISBN;
        this._quantidadeDisponivel = quantidadeDisponivel;
    }

    public emprestar(): void {
        if (!this.temQuantidadeDisponivel()) {
            throw new Error("Não há cópias disponíveis para empréstimo.");
        }
        this._quantidadeDisponivel--;
    }

    public devolver(): void {
        this._quantidadeDisponivel++;
    }

    public temQuantidadeDisponivel(): boolean {
        return this._quantidadeDisponivel > 0;
    }

    public atualizarDados({autor, titulo, ISBN}: { autor: string, titulo: string, ISBN: string}) {
        this._autor = autor;
        this._titulo = titulo;
        this._ISBN = ISBN;
    }

    public toJSON(){
        return {
            id: this._id,
            titulo: this._titulo,
            autor: this._autor,
            ISBN: this._ISBN,
            quantidadeDisponivel: this._quantidadeDisponivel
        }
    }

    // Getters
    get id(): string {
        return this._id;
    }

    get titulo(): string {
        return this._titulo;
    }

    get autor(): string {
        return this._autor;
    }

    get ISBN(): string {
        return this._ISBN;
    }

    get quantidadeDisponivel(): number {
        return this._quantidadeDisponivel;
    }
}