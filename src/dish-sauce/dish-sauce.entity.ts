import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Place } from '../place/place.entity';
import { Brand } from '../brand/brand.entity';

@Entity()
export class DishSauce {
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
        t => t.dishSauces
    )
    place: Place;

    @Column({ nullable: true })
    placeId: number;

    @Column({ nullable: true })
    brandId: number;

    @ManyToOne(
        () => Brand,
        d => d.dishSauces
    )
    brand: Brand;
}

