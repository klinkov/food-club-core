"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const typeorm_1 = require("typeorm");
const lodash_1 = require("lodash");
const EntityNotFoundError_1 = require("../exceptions/EntityNotFoundError");
const constants_1 = require("../constants");
class BaseRepository extends typeorm_1.Repository {
    async add(data) {
        const newEntity = this.create();
        Object.assign(newEntity, data);
        return this.save(newEntity);
    }
    async edit(entity, data) {
        let toSave = null;
        if (typeof entity === "number") {
            toSave = await this.findOne(entity);
            if (!toSave) {
                throw new EntityNotFoundError_1.EntityNotFoundException(entity, this.metadata.tableName);
            }
        }
        else {
            toSave = entity;
        }
        Object.assign(toSave, data);
        return this.save(toSave);
    }
    getById(id, relations = constants_1.SELECT_RELATIONS.NONE) {
        let leftJoins = [];
        if (relations == constants_1.SELECT_RELATIONS.ALL) {
            leftJoins = this.joins.map((item) => item.table);
        }
        else if (relations != constants_1.SELECT_RELATIONS.NONE) {
            leftJoins = relations;
        }
        const query = this.buildGetQuery({
            where: {
                id
            },
            leftJoins
        });
        return query.getOne();
    }
    getOne(where, relations = constants_1.SELECT_RELATIONS.NONE) {
        let leftJoins = [];
        if (relations == constants_1.SELECT_RELATIONS.ALL) {
            leftJoins = this.joins.map((item) => item.table);
        }
        else if (relations != constants_1.SELECT_RELATIONS.NONE) {
            leftJoins = relations;
        }
        return this.buildGetQuery({
            where,
            leftJoins
        }).getOne();
    }
    getList(where = {}, relations = constants_1.SELECT_RELATIONS.NONE, optionParams = {}) {
        let leftJoins = [];
        if (relations == constants_1.SELECT_RELATIONS.ALL) {
            leftJoins = this.joins.map((item) => item.table);
        }
        return this.buildGetQuery(Object.assign({ where,
            leftJoins }, optionParams)).getMany();
    }
    buildGetQuery({ where, betweens, order, distinct, leftJoins, limit, skip }) {
        let query = this.createQueryBuilder(this.metadata.tableName);
        query = this.bindWhereProps(query, where);
        query = this.bindBetweensProps(query, betweens);
        query = this.bindLeftJoins(query, leftJoins);
        if (order) {
            query.orderBy(`${this.metadata.tableName}.${order.column}`, order.type);
        }
        if (distinct && distinct.length) {
            query.distinctOn(distinct.map((d) => `${this.metadata.tableName}.${d}`));
        }
        if (limit) {
            query.take(limit);
        }
        if (skip) {
            query.skip(skip);
        }
        return query;
    }
    bindLeftJoins(query, leftJoins) {
        this.joins.forEach((join) => {
            if (leftJoins.includes(join.table)) {
                query.leftJoinAndSelect(`${this.metadata.tableName}.${join.column}`, join.table);
            }
        });
        return query;
    }
    bindBetweensProps(query, betweens = []) {
        for (const item of betweens) {
            query.andWhere(`${this.metadata.tableName}.${item.column} BETWEEN :begin AND :end`, { begin: item.from, end: item.to });
        }
        return query;
    }
    bindWhereProps(query, where = {}) {
        delete where.limit;
        delete where.page;
        for (const item in where) {
            if (this.allowedWhere.includes(item) || item == 'id') {
                if (lodash_1.isArray(where[item])) {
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
    getJoinTables() {
        return this.joins.map((item) => item.table);
    }
}
exports.BaseRepository = BaseRepository;
//# sourceMappingURL=BaseRepository.js.map