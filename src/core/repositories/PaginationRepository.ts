import { isArray } from 'lodash';
import { IQueryPageGet } from "../interfaces/QueryPageGet";
import { IQueryPageResult } from "../interfaces/QueryPageResult";
import { SELECT_RELATIONS } from "../constants";
import { BaseRepository } from "./BaseRepository";

export abstract class PaginationRepository<E> extends BaseRepository<E> {
	abstract limit: number = 50;

	async getPage(params: IQueryPageGet): Promise<IQueryPageResult<E>> {
		const { relations = SELECT_RELATIONS.NONE } = params;
		let page = 1;
		if (params.page) {
			page = Number(params.page);
			delete params.page;
		}

		let limit = this.limit;
		if (params.limit) {
			limit = Number(params.limit);
			delete params.limit;
		}
		

		let leftJoins = [];
		if (isArray(relations)) {
			leftJoins = relations as [];
		}
		else if (relations == SELECT_RELATIONS.ALL) {
			leftJoins = this.joins.map((item) => item.table);
		}

		let skip = 0;
		if (page > 1) {
			skip = limit * (page - 1);
		}

		const query = this.buildGetQuery({
			leftJoins,
			skip,
			limit,
			...params
		});

		

		const count = await query.getCount();

		const pageCount = Math.ceil(Number(count) / limit);
		const list = await query.getMany();

		return {
			list,
			metadata: {
				itemCount: count,
				pageLimit: limit,
				pageCount,
				page,
				isNextPageExist: pageCount ? page !== pageCount : false,
				isPrevPageExist: page !== 1
			}
		}
	}
}