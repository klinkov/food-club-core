import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Point } from 'geojson';
import { City } from '../placement/entities/city.entity';
import { PlaceType } from '../place-type/place-type.entity';
import { Brand } from '../brand/brand.entity';
import { Country } from 'src/placement/entities/country.entity';
import { Region } from 'src/placement/entities/region.entity';
import { MenuCategory } from 'src/menu-category/menu-category.entity';
import { Dish } from 'src/dish/dish.entity';
import { Stock } from 'src/stock/stock.entity';
import { DishTopping } from 'src/dish-topping/dish-topping.entity';
import { DishSauce } from 'src/dish-sauce/dish-sauce.entity';
import { INTEGRATION_SYSTEM_TYPE, INTEGRATION_SCHEDULE_TYPE } from 'src/core/constants';

@Entity()
export class Place {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ default: false })
    isActive: boolean;

    @Column({ default: false })
    isOrderAllowed: boolean;

    @Column({ nullable: true })
    email: string;

    @Column()
    description: string;

    @Column()
    homePage: string;

    @Column({ nullable: true })
    minimumOrderValue: number;

    @Column({ default: false })
    isDelivery: boolean;

    @Column()
    address: string;

    @Column({ default: INTEGRATION_SYSTEM_TYPE.NONE })
    integrationType: INTEGRATION_SYSTEM_TYPE;

    @Column({ default: INTEGRATION_SCHEDULE_TYPE.NONE })
    integrationScheduleType: INTEGRATION_SCHEDULE_TYPE;

    @Column()
    typeId: number;

    @ManyToOne(
        () => PlaceType,
        c => c.places
    )
    type: PlaceType;

    @Column()
    brandId: number;

    @ManyToOne(
        () => Brand,
        c => c.places
    )
    brand: Brand;

    @Column()
    cityId: number;

    @ManyToOne(
        () => City,
        c => c.places
    )
    city: City[];

    @OneToMany(
        () => MenuCategory,
        c => c.place
    )
    menuCategories: MenuCategory[];

    @OneToMany(
        () => Stock,
        c => c.place
    )
    stocks: Stock[];

    @Column()
    countryId: number;

    @ManyToOne(
        () => Country,
        c => c.places
    )
    country: Country[];

    @Column()
    regionId: number;

    @ManyToOne(
        () => Region,
        c => c.places
    )
    region: Region;

    @OneToMany(
        () => Dish,
        c => c.place,
    )
    dishes: Dish[];

    @OneToMany(
        () => DishTopping,
        c => c.place,
    )
    dishToppings: DishTopping[];

    @OneToMany(
        () => DishSauce,
        c => c.place,
    )
    dishSauces: DishSauce[];

    @Column('geometry')
    location: Point;

    @Column("text", { array: true, default: {} })
    images: string[];

    @Column({ default: '', nullable: true})
    mainImage: string;
}

