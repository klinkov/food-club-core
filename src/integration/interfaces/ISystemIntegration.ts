import { IMenuIntegrationDataResult } from "./IMenuIntegrationDataResult";

export interface ISystemIntegration {
    addOrder: () => void;
    getMenuTree: () => Promise<IMenuIntegrationDataResult>;
}