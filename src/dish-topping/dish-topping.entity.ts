import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, ManyToMany } from 'typeorm';
import { Place } from '../place/place.entity';
import { Brand } from '../brand/brand.entity';
import { Dish } from 'src/dish/dish.entity';
import { Exclude } from 'class-transformer';

@Entity()
export class DishTopping {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
    
    @Column()
    isActive: boolean;

    @Column({ nullable: true })
    rKeeperId: number;

    @Column()
    price: number;

    @ManyToOne(
        () => Place,
        t => t.dishToppings
    )
    place: Place;

    @Column({ nullable: true })
    placeId: number;
    
    @Column({ nullable: true })
    brandId: number;

    @ManyToOne(
        () => Brand,
        d => d.dishToppings
    )
    brand: Brand;

    @ManyToMany(
        () => Dish,
        d => d.toppings
    )
    dishes: Dish;
}

