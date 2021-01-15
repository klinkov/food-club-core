import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Place } from '../place/place.entity';
import { Brand } from '../brand/brand.entity';

@Entity()
export class DishTag {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;
   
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
}

