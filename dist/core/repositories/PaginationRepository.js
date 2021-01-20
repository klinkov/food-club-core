"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaginationRepository = void 0;
const lodash_1 = require("lodash");
const constants_1 = require("../constants");
const BaseRepository_1 = require("./BaseRepository");
class PaginationRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(...arguments);
        this.limit = 50;
    }
    async getPage(params) {
        const { relations = constants_1.SELECT_RELATIONS.NONE } = params;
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
        if (lodash_1.isArray(relations)) {
            leftJoins = relations;
        }
        else if (relations == constants_1.SELECT_RELATIONS.ALL) {
            leftJoins = this.joins.map((item) => item.table);
        }
        let skip = 0;
        if (page > 1) {
            skip = limit * (page - 1);
        }
        const query = this.buildGetQuery(Object.assign({ leftJoins,
            skip,
            limit }, params));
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
        };
    }
}
exports.PaginationRepository = PaginationRepository;
//# sourceMappingURL=PaginationRepository.js.map