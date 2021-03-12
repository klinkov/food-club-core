import { Injectable } from '@nestjs/common';
import { DeleteResult } from 'typeorm';
import { Place } from './place.entity';
import { CreatePlaceDto } from './dto/CreatePlaceDto';
import { EditPlaceDto } from './dto/EditPlaceDto';
import { PlaceRepository } from './place.repository';
import { IQueryPageGet } from 'src/core/interfaces/QueryPageGet';
import { IQueryPageResult } from 'src/core/interfaces/QueryPageResult';

@Injectable()
export class PlaceService {
    constructor(
        private placeRepository: PlaceRepository
    ) { }

    create({ coordinates, ...data }: CreatePlaceDto): Promise<Place> {
        console.log(data, coordinates);
        return this.placeRepository.add({
            location: {
                type: 'Point',
                coordinates
            },
            ...data
        });
    }

    async edit({ id, coordinates, ...data }: EditPlaceDto): Promise<Place> {
        let params = {}
        if (coordinates) {
            params = {
                location: {
                    type: 'Point',
                    coordinates
                }
            }
        }

        return this.placeRepository.edit(id, {
            ...params,
            ...data
        });
    }

    getList(where: any): Promise<Place[]> {
        return this.placeRepository.getList(where, [], {
            order: {
                column: 'name',
                type: 'ASC'
            }
        });
    }

    getOne(where: any): Promise<Place> {
        return this.placeRepository.findOne(where);
    }

    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Place>> {
        return this.placeRepository.getPage(data);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.placeRepository.delete({ id });
    }

    async getNearest(coords: number[], distanceInMeters: number): Promise<Place[]> {
        return this.placeRepository.query(`SELECT *
            FROM place
            WHERE ST_DWithin(place.location, ST_MakePoint(${coords[0]},${coords[1]})::geography, ${distanceInMeters})
            ORDER BY place.location <-> ST_MakePoint(${coords[0]},${coords[1]})::geography;`);
    }
}
