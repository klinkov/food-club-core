import { Injectable } from '@nestjs/common';
import { DeleteResult, getConnection, Transaction } from 'typeorm';
import { DishRepository } from './dish.repository';
import { CreateDishDto } from './dto/CreateDishDto';
import { Dish } from './dish.entity';
import { EditDishDto } from './dto/EditDishDto';
import { IWhereDishParams } from './interfaces/IWhereDishParams';
import { IQueryPageGet } from '../core/interfaces/QueryPageGet';
import { IQueryPageResult } from '../core/interfaces/QueryPageResult';



@Injectable()
export class DishService {
    constructor(
        private dishRepository: DishRepository,
    ) { }


    async create({ toppings, sauces, suggestions, tags, ...data }: CreateDishDto): Promise<Dish> {
        /* 
            In the current version of typeorm adding to many to many relation doesn't work fine.
            TODO: In production replace, using new version of typeorm (with fixed issue, if it exist) or with sql.
        */
        const queryRunner = getConnection().createQueryRunner();
        await queryRunner.startTransaction();
        const repo = queryRunner.manager.getRepository(Dish)

        try {
            const newDish = new Dish();
            Object.assign(newDish, data);
            await repo.save(newDish);

            if (toppings.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "toppings")
                    .of(newDish.id)
                    .add(toppings);
            }

            if (sauces.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "sauses")
                    .of(newDish.id)
                    .add(sauces);
            }

            if (tags.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "tags")
                    .of(newDish.id)
                    .add(tags);
            }

            if (suggestions.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "suggestions")
                    .of(newDish.id)
                    .add(suggestions);
            }

            await queryRunner.commitTransaction();
            await queryRunner.release();
            return newDish;

        } catch (err) {
            console.log(err);
            await queryRunner.rollbackTransaction();
            await queryRunner.release();
        }
    }

    async edit({ id, ...rest }: EditDishDto): Promise<Dish> {
        /* 
          In the current version of typeorm adding to many to many relation doesn't work fine.
          TODO: In production replace, using new version of typeorm (with fixed issue, if it exist) or with sql.
        */

        const { toppings, suggestions, sauces, tags, ...data } = rest;

        const queryRunner = getConnection().createQueryRunner();
        await queryRunner.startTransaction();
        const repo = queryRunner.manager.getRepository(Dish)
        try {

            const toUpdate = await repo.findOne(id);
            Object.assign(toUpdate, data);
            toUpdate.toppings = [];
            toUpdate.sauces = [];
            toUpdate.tags = [];
            toUpdate.suggestions = [];

            const updated = await repo.save(toUpdate);

            if (toppings.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "toppings")
                    .of(id)
                    .add(toppings);
            }

            if (sauces.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "sauces")
                    .of(id)
                    .add(sauces);
            }
            if (tags.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "tags")
                    .of(id)
                    .add(tags);
            }

            if (suggestions.length) {
                await repo
                    .createQueryBuilder()
                    .relation(Dish, "suggestions")
                    .of(id)
                    .add(suggestions);
            }

            await queryRunner.commitTransaction();
            await queryRunner.release();
            return updated;

        } catch (err) {
            console.log(err);
            await queryRunner.rollbackTransaction();
            await queryRunner.release();

        }
    }

    getList(where: IWhereDishParams): Promise<Dish[]> {
        return this.dishRepository.getList(where);
    }

    async getOne(id: number): Promise<Dish> {
        return this.dishRepository.findOne(id, {
            relations: ['toppings', 'sauces', 'tags', 'suggestions']
        });
    }

    getPage(data: IQueryPageGet): Promise<IQueryPageResult<Dish>> {
        return this.dishRepository.getPage(data);
    }

    remove(id: number): Promise<DeleteResult> {
        return this.dishRepository.delete({ id });
    }
}
