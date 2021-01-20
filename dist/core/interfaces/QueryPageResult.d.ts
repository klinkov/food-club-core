import { IPageMetadata } from "./PageMetadata";
export interface IQueryPageResult<E> {
    list: E[];
    metadata: IPageMetadata;
}
