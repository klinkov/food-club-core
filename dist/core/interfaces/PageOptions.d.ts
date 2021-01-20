import { SELECT_RELATIONS } from "../constants";
export interface IPageOptions {
    page: number;
    limit?: number;
    relations?: string[] | SELECT_RELATIONS;
}
