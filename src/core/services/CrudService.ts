import { DeleteResult } from "typeorm";
import { BaseDto } from "../dto/BaseDto";
import { BaseRepository } from "../repositories/BaseRepository";
import { SELECT_RELATIONS } from "../constants";
import { BaseService } from "./BaseService";

export abstract class CrudService<E, R extends BaseRepository<E>> extends BaseService<E, R> {

	constructor(repository: R) {
		super(repository);
	}

	create<T extends BaseDto>(data: T): Promise<E> {
		return this.repository.add(data);
	}

	edit<T extends BaseDto>(id: number, data: T): Promise<E> {
		return this.repository.edit(id, data);
	}

	delete(id: number): Promise<DeleteResult> {
		return this.repository.delete(id);
	}

	getList(where: any, relations: string[] | SELECT_RELATIONS = SELECT_RELATIONS.NONE){
		return this.repository.getList(where, relations);
	}
}