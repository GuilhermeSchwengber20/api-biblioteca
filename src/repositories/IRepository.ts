export interface IRepository<T> {
    findAll(): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    remove(id: string): Promise<boolean | void>; // mudar aqui
    create(entity: T): Promise<T>;
    update(entity: T): Promise<T>;
}