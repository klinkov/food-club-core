import { DeleteResult } from "typeorm";
import { BaseDto } from "../dto/BaseDto";
import { BaseRepository } from "../repositories/BaseRepository";
import { SELECT_RELATIONS } from "../constants";
import { BaseService } from "./BaseService";
export declare abstract class CrudService<E, R extends BaseRepository<E>> extends BaseService<E, R> {
    constructor(repository: R);
    create<T extends BaseDto>(data: T): Promise<E>;
    edit<T extends BaseDto>(id: number, data: T): Promise<E>;
    delete(id: number): Promise<DeleteResult>;
    getList(where: any, relations?: string[] | SELECT_RELATIONS): Promise<E[]>;
}
