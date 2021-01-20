"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const place_module_1 = require("./place/place.module");
const placement_module_1 = require("./placement/placement.module");
const brand_module_1 = require("./brand/brand.module");
const admin_module_1 = require("./admin/admin.module");
const manager_module_1 = require("./manager/manager.module");
const place_type_module_1 = require("./place-type/place-type.module");
const stock_module_1 = require("./stock/stock.module");
const dish_module_1 = require("./dish/dish.module");
const dish_type_module_1 = require("./dish-type/dish-type.module");
const menu_category_module_1 = require("./menu-category/menu-category.module");
const dish_topping_module_1 = require("./dish-topping/dish-topping.module");
const dish_sauce_module_1 = require("./dish-sauce/dish-sauce.module");
const dish_tag_module_1 = require("./dish-tag/dish-tag.module");
const client_module_1 = require("./client/client.module");
const device_module_1 = require("./device/device.module");
const configuration_1 = require("./core/configuration");
let AppModule = class AppModule {
};
AppModule = __decorate([
    common_1.Module({
        imports: [
            config_1.ConfigModule.forRoot({
                load: [configuration_1.default],
                isGlobal: true,
            }),
            mongoose_1.MongooseModule.forRootAsync({
                useFactory: (configService) => {
                    return {
                        uri: configService.get('MONGO_URL')
                    };
                },
                inject: [config_1.ConfigService]
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                useFactory: (configService) => configService.get('POSTGRES'),
                inject: [config_1.ConfigService]
            }),
            placement_module_1.PlacementModule,
            brand_module_1.BrandModule,
            admin_module_1.AdminModule,
            manager_module_1.ManagerModule,
            place_module_1.PlaceModule,
            place_type_module_1.PlaceTypeModule,
            stock_module_1.StockModule,
            dish_module_1.DishModule,
            dish_type_module_1.DishTypeModule,
            menu_category_module_1.MenuCategoryModule,
            dish_topping_module_1.DishToppingModule,
            dish_sauce_module_1.DishSauceModule,
            dish_tag_module_1.DishTagModule,
            client_module_1.ClientModule,
            device_module_1.DeviceModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
exports.AppModule = AppModule;
//# sourceMappingURL=app.module.js.map