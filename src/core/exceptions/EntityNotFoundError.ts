import { NotFoundException } from "@nestjs/common";

export class EntityNotFoundException extends NotFoundException {
	constructor(id: number, table: string) {
		super(`Entity with id = ${id} in relation ${table} not found`);
	}
}