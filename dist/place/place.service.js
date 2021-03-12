"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaceService = void 0;
const common_1 = require("@nestjs/common");
const place_repository_1 = require("./place.repository");
const QueryPageGet_1 = require("../core/interfaces/QueryPageGet");
const QueryPageResult_1 = require("../core/interfaces/QueryPageResult");
let PlaceService = class PlaceService {
    constructor(placeRepository) {
        this.placeRepository = placeRepository;
    }
    create(_a) {
        var { coordinates } = _a, data = __rest(_a, ["coordinates"]);
        console.log(data, coordinates);
        return this.placeRepository.add(Object.assign({ location: {
                type: 'Point',
                coordinates
            } }, data));
    }
    async edit(_a) {
        var { id, coordinates } = _a, data = __rest(_a, ["id", "coordinates"]);
        let params = {};
        if (coordinates) {
            params = {
                location: {
                    type: 'Point',
                    coordinates
                }
            };
        }
        return this.placeRepository.edit(id, Object.assign(Object.assign({}, params), data));
    }
    getList(where) {
        return this.placeRepository.getList(where, [], {
            order: {
                column: 'name',
                type: 'ASC'
            }
        });
    }
    getOne(where) {
        return this.placeRepository.findOne(where);
    }
    getPage(data) {
        return this.placeRepository.getPage(data);
    }
    remove(id) {
        return this.placeRepository.delete({ id });
    }
    async getNearest(coords, distanceInMeters) {
        return this.placeRepository.query(`SELECT *
            FROM place
            WHERE ST_DWithin(place.location, ST_MakePoint(${coords[0]},${coords[1]})::geography, ${distanceInMeters})
            ORDER BY place.location <-> ST_MakePoint(${coords[0]},${coords[1]})::geography;`);
    }
};
PlaceService = __decorate([
    common_1.Injectable(),
    __metadata("design:paramtypes", [place_repository_1.PlaceRepository])
], PlaceService);
exports.PlaceService = PlaceService;
//# sourceMappingURL=place.service.js.map