import { BaseRepository } from "../repositories/BaseRepository";
export declare abstract class BaseService<E, R extends BaseRepository<E>> {
    repository: R;
    constructor(repository: R);
}
