import { Type } from "class-transformer";
import { IPageMetadata } from "../interfaces/PageMetadata";

export class PageResultDto<E> {
	list: E[];
	metadata: IPageMetadata;

	constructor(list: E[], metadata: IPageMetadata){
		this.list = list;
		this.metadata = metadata;
	}
}