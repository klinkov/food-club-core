import { Admin } from "../admin.entity";

export interface IValidationAdminResult {
    isValid: boolean;
    entity?: Object;
}