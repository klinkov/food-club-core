import { IPageOptions } from "../interfaces/PageOptions";
import { IQueryPageResult } from "../interfaces/QueryPageResult";
import { PaginationRepository } from "../repositories/PaginationRepository";
import { SELECT_RELATIONS } from "../constants";
import { CrudService } from "./CrudService";

export abstract class CrudPaginationService<E, R extends PaginationRepository<E>> extends CrudService<E, R> {

	constructor(repository: R) {
		super(repository);
	}

	getPage(where: any, { page, limit, relations = SELECT_RELATIONS.NONE }: IPageOptions): Promise<IQueryPageResult<E>> {
		return this.repository.getPage({
			where,
			page,
			limit,
			relations
		});
	}
}