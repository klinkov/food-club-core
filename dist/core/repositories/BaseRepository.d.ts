import { Repository, SelectQueryBuilder } from "typeorm";
import { IQueryGet } from "../interfaces/QueryGet";
import { IQueryBetweenParam } from "../interfaces/QueryBetweenParam";
import { IRelationJoin } from "../interfaces/RelationJoin";
import { SELECT_RELATIONS } from "../constants";
export declare abstract class BaseRepository<E> extends Repository<E> {
    abstract joins: IRelationJoin[];
    abstract allowedWhere: string[];
    add<T>(data: T): Promise<E>;
    edit<T>(entity: E | number, data: T): Promise<E>;
    getById(id: number, relations?: string[] | SELECT_RELATIONS): Promise<E>;
    getOne(where: any, relations?: string[] | SELECT_RELATIONS): Promise<E>;
    getList(where?: any, relations?: string[] | SELECT_RELATIONS, optionParams?: IQueryGet): Promise<E[]>;
    protected buildGetQuery({ where, betweens, order, distinct, leftJoins, limit, skip }: IQueryGet): SelectQueryBuilder<E>;
    protected bindLeftJoins(query: SelectQueryBuilder<E>, leftJoins: string[]): SelectQueryBuilder<E>;
    protected bindBetweensProps(query: SelectQueryBuilder<E>, betweens?: IQueryBetweenParam[]): SelectQueryBuilder<E>;
    protected bindWhereProps(query: SelectQueryBuilder<E>, where?: any): SelectQueryBuilder<E>;
    protected getJoinTables(): string[];
}
