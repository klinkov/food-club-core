import { IPageMetadata } from "../interfaces/PageMetadata";
export declare class PageResultDto<E> {
    list: E[];
    metadata: IPageMetadata;
    constructor(list: E[], metadata: IPageMetadata);
}
