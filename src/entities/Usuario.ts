
export class Usuario {
    private _id: string;
    private _nome: string;
    private _email: string;

    private _limiteEmprestimo: number;
    private _quantidadeEmprestimo: number;

    constructor(id: string, nome: string, email: string, limiteEmprestimo: number = 5, quantidadeEmprestimo: number = 0) {
        this._id = id;
        this._nome = nome;
        this._email = email;
        this._limiteEmprestimo = limiteEmprestimo;
        this._quantidadeEmprestimo = quantidadeEmprestimo;
    }

    public alterarEmail(novoEmail: string): void {
        if(!this._email.includes("@")) {
            throw new Error("Email inválido.");
        }
        this._email = novoEmail;
    }

    public alterarNome(novoNome: string): void {
        this._nome = novoNome;
    }

    public possuiLimiteEmprestimo() {
        return this._quantidadeEmprestimo < this._limiteEmprestimo;
    }

    public atualizarDados(nome: string, email: string) {
        this._nome = nome;
        this._email = email;
    }

    // precisamos melhborar isso aqui ao implementar o banco de daos
    public realizouEmprestimo() {
        this._quantidadeEmprestimo++;
    }

    public liberarEmprestimo() {
        this._quantidadeEmprestimo--;
    }

    public toJSON() {
        return {
            id: this._id,
            nome: this._nome,
            email: this._email,
            limiteEmprestimo: this._limiteEmprestimo,
            quantidadeEmprestimo: this._quantidadeEmprestimo
        }
    }

    get id(): string {
        return this._id;
    }

    get nome(): string {
        return this._nome;
    }

    get email(): string {
        return this._email;
    }

    get limiteEmprestimo(): number {
        return this._limiteEmprestimo;
    }

    get quantidadeEmprestimo(): number {
        return this._quantidadeEmprestimo;
    }
}