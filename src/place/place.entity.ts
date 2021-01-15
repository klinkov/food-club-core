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

@Entity()
export class Place {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    isActive: boolean;

    @Column()
    isOrderAllowed: boolean;

    @Column()
    email: string;

    @Column()
    description: string;

    @Column()
    homePage: string;

    @Column()
    minimumOrderValue: number;

    @Column()
    isDelivery: boolean;

    @Column()
    address: string;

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
    countries: Country[];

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

    @Column({ default: ''})
    mainImage: string;
}

