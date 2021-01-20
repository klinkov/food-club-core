import { IQueryBetweenParam } from "./QueryBetweenParam";
export interface IQueryGet {
    where?: any;
    leftJoins?: string[];
    limit?: number;
    skip?: number;
    order?: any;
    distinct?: string[];
    betweens?: IQueryBetweenParam[];
}
