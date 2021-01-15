import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlaceModule} from './place/place.module';
import { PlacementModule } from './placement/placement.module';
import { BrandModule } from './brand/brand.module';
import { AdminModule } from './admin/admin.module';
import { ManagerModule } from './manager/manager.module';
import { PlaceTypeModule } from './place-type/place-type.module';
import { MenuModule } from './menu/menu.module';
import { StockModule } from './stock/stock.module';
import { DishModule } from './dish/dish.module';
import { DishTypeModule } from './dish-type/dish-type.module';
import { MenuCategoryModule } from './menu-category/menu-category.module';
import { DishToppingModule } from './dish-topping/dish-topping.module';
import { DishSauceModule } from './dish-sauce/dish-sauce.module';
import { DishTagModule } from './dish-tag/dish-tag.module';
import { ClientModule } from './client/client.module';
import { DeviceModule } from './device/device.module';
import configuration from './core/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      useFactory: (configService: ConfigService) => {
        return {
          uri: configService.get('MONGO_URL')
        }
      },
      inject: [ConfigService]
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => configService.get('POSTGRES'),
      inject: [ConfigService]
    }),
    PlacementModule,
    BrandModule,
    AdminModule,
    ManagerModule,
    PlaceModule,
    PlaceTypeModule,
    // MenuModule,
    StockModule,
    DishModule,
    DishTypeModule,
    MenuCategoryModule,
    DishToppingModule,
    DishSauceModule,
    DishTagModule,
    ClientModule,
    DeviceModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
