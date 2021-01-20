import { IQueryPageGet } from "../interfaces/QueryPageGet";
import { IQueryPageResult } from "../interfaces/QueryPageResult";
import { BaseRepository } from "./BaseRepository";
export declare abstract class PaginationRepository<E> extends BaseRepository<E> {
    abstract limit: number;
    getPage(params: IQueryPageGet): Promise<IQueryPageResult<E>>;
}
