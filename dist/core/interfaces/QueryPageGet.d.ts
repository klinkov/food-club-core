import { SELECT_RELATIONS } from "../constants";
import { IQueryGet } from "./QueryGet";
export interface IQueryPageGet extends IQueryGet {
    relations: string[] | SELECT_RELATIONS;
    page: number;
}
