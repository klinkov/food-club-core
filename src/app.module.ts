import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { PlacementModule } from './placement/placement.module';
import { BrandModule } from './brand/brand.module';
import { AdminModule } from './admin/admin.module';
import { ManagerModule } from './manager/manager.module';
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
    RestaurantsModule,
    PlacementModule,
    BrandModule,
    AdminModule,
    ManagerModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
