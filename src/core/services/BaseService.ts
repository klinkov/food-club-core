import { BaseRepository } from "../repositories/BaseRepository";

export abstract class BaseService<E, R extends BaseRepository<E>> {
	
	constructor(public repository: R){}
}