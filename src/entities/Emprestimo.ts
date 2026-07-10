import { Livro } from "../entities/Livro.js";
import { Usuario } from "../entities/Usuario.js";

export type Status = "ativo" | "devolvido" | "atrasado";

export class Emprestimo {
    private _id: string;
    private _usuario: Usuario;
    private _dataEmprestimo: Date;
    private _dataDevolucao: Date;
    private _status: Status;
    private _livro: Livro;


    constructor(id: string, usuario: Usuario, dataEmprestimo: Date, dataDevolucao: Date, status: Status = "ativo", livro: Livro) {
        this._id = id;
        this._usuario = usuario;
        this._dataEmprestimo = dataEmprestimo;
        this._dataDevolucao = dataDevolucao;
        this._status = status;
        this._livro = livro;
    }


    public marcarComoDevolvido(): void {
        if(this._status === "devolvido") {
            throw new Error("O empréstimo já foi marcado como devolvido.");
        }
        this._status = "devolvido";
    }

    public toJSON() {
        return {
            id: this._id,
            usuario: this._usuario,
            dataEmprestimo: this._dataEmprestimo,
            dataDevolucao: this._dataDevolucao,
            status: this._status,
            livro: this._livro
        }
    }

    // Getters
    get id(): string {
        return this._id;
    }

    get usuario(): Usuario {
        return this._usuario;
    }

    get status(): Status {
        return this._status;
    }

    get livro(): Livro {
        return this._livro;
    }

    get dataEmprestimo(): Date {
        return this._dataEmprestimo;
    }

    get dataDevolucao(): Date {
        return this._dataDevolucao;
    }
}