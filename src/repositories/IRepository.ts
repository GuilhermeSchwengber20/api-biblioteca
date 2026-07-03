export interface IRepository<T> {
    findAll(): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    save(entity: T): Promise<T>;
    remove(id: string): Promise<boolean>;
    findAllByUserId(userId: string): Promise<T[] | null>;
}