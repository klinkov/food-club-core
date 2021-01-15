import { Repository, SelectQueryBuilder } from "typeorm";
import { isArray } from 'lodash';
import { EntityNotFoundException } from "../exceptions/EntityNotFoundError";
import { IQueryGet } from "../interfaces/QueryGet";
import { IQueryBetweenParam } from "../interfaces/QueryBetweenParam";
import { IRelationJoin } from "../interfaces/RelationJoin";
import { SELECT_RELATIONS } from "../constants";

export abstract class BaseRepository<E> extends Repository<E>{
	abstract joins: IRelationJoin[];
	abstract allowedWhere: string[];

	async add<T>(data: T): Promise<E> {
		const newEntity = this.create();
		Object.assign(newEntity, data);
		return this.save(newEntity);
	}

	async edit<T>(entity: E | number, data: T): Promise<E> {
		let toSave: E = null;
		if (typeof entity === "number") {
			toSave = await this.findOne(entity);

			if (!toSave) {
				throw new EntityNotFoundException(entity, this.metadata.tableName);
			}
		}
		else {
			toSave = entity;
		}

		Object.assign(toSave, data);
		return this.save(toSave);
	}

	getById(id: number, relations: string[] | SELECT_RELATIONS = SELECT_RELATIONS.NONE): Promise<E> {
		let leftJoins = [];
		if (relations == SELECT_RELATIONS.ALL) {
			leftJoins = this.joins.map((item) => item.table);
		}
		else if (relations != SELECT_RELATIONS.NONE) {
			leftJoins = relations;
		}
		const query=  this.buildGetQuery({
			where: {
				id
			},
			leftJoins
		});
		return query.getOne();
	}

	getOne(where: any, relations: string[] | SELECT_RELATIONS = SELECT_RELATIONS.NONE): Promise<E> {
		let leftJoins = [];
		if (relations == SELECT_RELATIONS.ALL) {
			leftJoins = this.joins.map((item) => item.table);
		}
		else if (relations != SELECT_RELATIONS.NONE) {
			leftJoins = relations;
		}
		return this.buildGetQuery({
			where,
			leftJoins
		}).getOne();
	}

	getList(where: any = {}, relations: string[] | SELECT_RELATIONS = SELECT_RELATIONS.NONE, optionParams: IQueryGet = {}): Promise<E[]> {
		let leftJoins = [];
		if (relations == SELECT_RELATIONS.ALL) {
			leftJoins = this.joins.map((item) => item.table);
		}
		return this.buildGetQuery({
			where,
			leftJoins,
			...optionParams
		}).getMany();
	}

	protected buildGetQuery({ where, betweens, order, distinct, leftJoins, limit, skip }: IQueryGet): SelectQueryBuilder<E> {
		let query = this.createQueryBuilder(this.metadata.tableName);

		query = this.bindWhereProps(query, where);
		query = this.bindBetweensProps(query, betweens);
		query = this.bindLeftJoins(query, leftJoins);

		if (order) {
			query.orderBy(`${this.metadata.tableName}.${order.column}`, order.type);
		}

		if (distinct && distinct.length) {
			query.distinctOn(distinct.map((d: string) => `${this.metadata.tableName}.${d}`));
		}

		if (limit) {
			query.take(limit);
		}
		if (skip) {
			query.skip(skip);
		}

		return query;
	}

	protected bindLeftJoins(query: SelectQueryBuilder<E>, leftJoins: string[]): SelectQueryBuilder<E> {
		this.joins.forEach((join: IRelationJoin) => {
			if (leftJoins.includes(join.table)) {
				query.leftJoinAndSelect(
					`${this.metadata.tableName}.${join.column}`,
					join.table,
				);
			}
		});
		return query;
	}

	protected bindBetweensProps(query: SelectQueryBuilder<E>, betweens: IQueryBetweenParam[] = []): SelectQueryBuilder<E> {
		for (const item of betweens) {
			query.andWhere(`${this.metadata.tableName}.${item.column} BETWEEN :begin AND :end`
				, { begin: item.from, end: item.to });
		}
		return query;
	}

	protected bindWhereProps(query: SelectQueryBuilder<E>, where: any = {}): SelectQueryBuilder<E> {
		delete where.limit;
		delete where.page;

		for (const item in where) {
			if (this.allowedWhere.includes(item) || item == 'id') {
				if (isArray(where[item])) {
					query.andWhere(`${this.metadata.tableName}.${item} IN (:...${item})`, {
						[item]: where[item],
					});
				}
				else {
					query.andWhere(`${this.metadata.tableName}.${item} = :${item}`, {
						[item]: where[item],
					});
				}
			}
		}
		return query;
	}

	protected getJoinTables(): string[] {
		return this.joins.map((item) => item.table);
	}
}