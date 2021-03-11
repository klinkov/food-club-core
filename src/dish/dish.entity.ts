import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { DishType } from '../dish-type/dish-type.entity';
import { Place } from '../place/place.entity';
import { MenuCategory } from '../menu-category/menu-category.entity';
import { DishTopping } from 'src/dish-topping/dish-topping.entity';
import { DishSauce } from 'src/dish-sauce/dish-sauce.entity';
import { DishTag } from 'src/dish-tag/dish-tag.entity';
import { HashEntity } from 'src/core/entites/HashEntity';

@Entity()
export class Dish extends HashEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column({ nullable: true })
    externalId: string;

    @Column()
    isActive: boolean;

    @Column({ type: 'float4' })
    weight: number;

    @Column()
    price: number;

    @ManyToOne(
        () => DishType,
        t => t.dishes
    )
    type: DishType;

    @Column({ nullable: true })
    typeId: number;

    @ManyToOne(
        () => MenuCategory,
        c => c.dishes
    )
    category: DishType;

    @Column({ nullable: true })
    categoryId: number;

    @Column()
    mainImage: string;

    @Column("text", { array: true, default: {} })
    images: string[];

    @ManyToOne(
        () => Place,
        t => t.dishes
    )
    place: Place;

    @Column()
    placeId: number;

    @ManyToMany(
        () => Dish
    )
    @JoinTable()
    suggestions: Dish[];

    // @RelationId((dish: Dish) => dish.toppings)
    // toppingsIds: number[];

    @ManyToMany(
        () => DishTopping
    )
    @JoinTable()
    toppings: DishTopping[];

    @ManyToMany(
        () => DishSauce
    )
    @JoinTable()
    sauces: DishSauce[];

    @ManyToMany(
        () => DishTag
    )
    @JoinTable()
    tags: DishTag[];

    @Column({ default: true })
    isEditEnabled: boolean;

    // @RelationId((dish: Dish) => dish.sauces)
    // saucesIds: number[]

    getDataToHash(): Object {
        return {
            name: this.name,
            description: this.description,
            price: this.price,
            isActive: this.isActive
        }
    }
}

