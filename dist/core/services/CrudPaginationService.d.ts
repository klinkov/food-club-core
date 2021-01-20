import { IPageOptions } from "../interfaces/PageOptions";
import { IQueryPageResult } from "../interfaces/QueryPageResult";
import { PaginationRepository } from "../repositories/PaginationRepository";
import { CrudService } from "./CrudService";
export declare abstract class CrudPaginationService<E, R extends PaginationRepository<E>> extends CrudService<E, R> {
    constructor(repository: R);
    getPage(where: any, { page, limit, relations }: IPageOptions): Promise<IQueryPageResult<E>>;
}
