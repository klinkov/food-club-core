import { MenuCategory } from "src/menu-category/menu-category.entity";
import { Dish } from "src/dish/dish.entity";
export interface IMenuIntegrationDataResult {
    categories?: MenuCategory[];
    dishes?: Dish[];
}
